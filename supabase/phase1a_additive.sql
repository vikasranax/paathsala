-- Phase 1A: SAFE TO RUN NOW. Only adds things; the old code keeps working.
create table if not exists public.arena_answer_keys (
  match_id uuid primary key references public.arena_matches(id) on delete cascade,
  correct_indexes jsonb not null,
  created_at timestamptz not null default now()
);
alter table public.arena_answer_keys enable row level security;
-- No policies on purpose: clients are denied; the server (service role) bypasses RLS.

-- Answer keys for matches that already exist, kept in question order.
insert into public.arena_answer_keys (match_id, correct_indexes)
select m.id,
  coalesce((
    select jsonb_agg(t.q -> 'correctIndex' order by t.ord)
    from jsonb_array_elements(m.questions) with ordinality as t(q, ord)
  ), '[]'::jsonb)
from public.arena_matches m
where m.questions is not null
on conflict (match_id) do nothing;

alter table public.arena_matches
  add column if not exists p1_answered jsonb not null default '[]',
  add column if not exists p2_answered jsonb not null default '[]';

-- Records one answer atomically. Only the server can call it.
create or replace function public.arena_record_answer(
  p_match_id uuid,
  p_user_id uuid,
  p_question_index int,
  p_correct boolean
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  m public.arena_matches%rowtype;
  is_p1 boolean;
  answered jsonb;
  new_progress int;
  total int;
begin
  select * into m from public.arena_matches where id = p_match_id for update;
  if not found then
    return jsonb_build_object('error', 'not_found');
  end if;
  if m.status <> 'in_progress' then
    return jsonb_build_object('error', 'not_active');
  end if;

  if m.player1_id = p_user_id then
    is_p1 := true;
  elsif m.player2_id = p_user_id then
    is_p1 := false;
  else
    return jsonb_build_object('error', 'not_player');
  end if;

  answered := case when is_p1 then m.p1_answered else m.p2_answered end;
  if answered @> jsonb_build_array(p_question_index) then
    return jsonb_build_object('error', 'already_answered');
  end if;

  total := jsonb_array_length(m.questions);

  if is_p1 then
    new_progress := coalesce(m.player1_progress, 0) + (case when p_correct then 1 else 0 end);
    update public.arena_matches
      set player1_progress = new_progress,
          p1_answered = p1_answered || jsonb_build_array(p_question_index)
      where id = p_match_id;
  else
    new_progress := coalesce(m.player2_progress, 0) + (case when p_correct then 1 else 0 end);
    update public.arena_matches
      set player2_progress = new_progress,
          p2_answered = p2_answered || jsonb_build_array(p_question_index)
      where id = p_match_id;
  end if;

  if new_progress >= total then
    update public.arena_matches set status = 'finished', winner_id = p_user_id where id = p_match_id;
  end if;

  return jsonb_build_object('progress', new_progress, 'finished', new_progress >= total, 'total', total);
end;
$$;

revoke all on function public.arena_record_answer(uuid, uuid, int, boolean) from public, anon, authenticated;
grant execute on function public.arena_record_answer(uuid, uuid, int, boolean) to service_role;

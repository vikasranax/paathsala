-- Phase 1B: run ONLY after the new code is deployed and working.

-- Keys for any match created by the old code since 1A, before answers are removed.
insert into public.arena_answer_keys (match_id, correct_indexes)
select m.id,
  coalesce((
    select jsonb_agg(t.q -> 'correctIndex' order by t.ord)
    from jsonb_array_elements(m.questions) with ordinality as t(q, ord)
  ), '[]'::jsonb)
from public.arena_matches m
where m.questions is not null
  and m.questions::text like '%correctIndex%'
on conflict (match_id) do nothing;

-- Remove the correct answers from the questions clients can read.
update public.arena_matches
set questions = coalesce((
  select jsonb_agg(t.q - 'correctIndex' order by t.ord)
  from jsonb_array_elements(questions) with ordinality as t(q, ord)
), '[]'::jsonb)
where questions is not null
  and questions::text like '%correctIndex%';

-- Clients no longer write matches directly.
revoke insert, update, delete on public.arena_matches from anon, authenticated;

-- Profiles: clients may only edit their own display fields (not streaks, stats or is_admin).
revoke update on public.profiles from anon, authenticated;
grant update (display_name, bio, city, contact_email, avatar_url, banner_id,
              show_city, show_email, show_on_leaderboard, chosen_exams, locale)
  on public.profiles to authenticated;

revoke insert on public.profiles from anon, authenticated;
grant insert (id, display_name) on public.profiles to authenticated;

-- To undo only the profile part if saving a profile breaks:
--   grant update on public.profiles to authenticated;

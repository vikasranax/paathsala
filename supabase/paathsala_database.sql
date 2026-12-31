-- ============================================================================
-- PAATHSALA DATABASE: complete setup. Safe to run again and again.
--
--  * It never drops a table and never deletes a row.
--  * An existing database is upgraded in place; an empty one is built from scratch.
--  * Run the WHOLE file in the Supabase SQL Editor. If anything fails, nothing is applied.
--  * LOCKDOWN (near the bottom): leave `do_lockdown` as false until the new version of
--    the site is live. Then change it to true and run the file once more. After that the
--    lockdown stays on by itself, even if the file is run again with false.
-- ============================================================================

-- ---------- 1. Tables ----------
create table if not exists public.profiles (
  id uuid references auth.users(id) primary key,
  display_name text not null,
  streak_count int not null default 0,
  last_completed date,
  chosen_exams text[] not null default '{}',
  created_at timestamp with time zone default now()
);
alter table public.profiles
  add column if not exists locale text not null default 'en',
  add column if not exists is_admin boolean not null default false,
  add column if not exists show_on_leaderboard boolean not null default false,
  add column if not exists completed_dates text[] not null default '{}',
  add column if not exists avatar_url text,
  add column if not exists bio text,
  add column if not exists city text,
  add column if not exists contact_email text,
  add column if not exists banner_id text not null default 'marigold',
  add column if not exists show_city boolean not null default false,
  add column if not exists show_email boolean not null default false,
  add column if not exists total_quizzes_completed int not null default 0,
  add column if not exists total_mocks_completed int not null default 0,
  add column if not exists forum_post_count int not null default 0,
  add column if not exists resources_shared_count int not null default 0;

alter table public.profiles add column if not exists selected_character text not null default 'yellow';
alter table public.profiles add column if not exists gender text check (gender in ('male', 'female'));

create table if not exists public.forum_posts (
  id uuid default gen_random_uuid() primary key,
  exam_id text not null,
  author_id uuid references auth.users(id) not null,
  body text not null,
  upvotes int not null default 0,
  created_at timestamp with time zone default now()
);

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'forum_posts_author_profile_fkey') then
    alter table public.forum_posts
      add constraint forum_posts_author_profile_fkey
      foreign key (author_id) references public.profiles(id);
  end if;
end $$;

create table if not exists public.forum_upvotes (
  post_id uuid references public.forum_posts(id) not null,
  user_id uuid references auth.users(id) not null,
  primary key (post_id, user_id)
);

create table if not exists public.resources (
  id uuid default gen_random_uuid() primary key,
  exam_id text not null,
  uploaded_by uuid references auth.users(id) not null,
  title text not null,
  link_url text not null,
  link_type text not null default 'other',
  status text not null default 'pending',
  created_at timestamp with time zone default now()
);

create table if not exists public.forum_reports (
  id uuid default gen_random_uuid() primary key,
  post_id uuid references public.forum_posts(id) not null,
  reported_by uuid references auth.users(id) not null,
  reason text not null,
  created_at timestamp with time zone default now()
);

create table if not exists public.arena_matches (
  id uuid default gen_random_uuid() primary key,
  topic text not null,
  status text not null default 'waiting',
  questions jsonb not null,
  player1_id uuid references auth.users(id) not null,
  player1_name text not null,
  player1_progress int not null default 0,
  player2_id uuid references auth.users(id),
  player2_name text,
  player2_progress int not null default 0,
  winner_id uuid,
  created_at timestamp with time zone default now()
);
alter table public.arena_matches
  add column if not exists room_code text,
  add column if not exists started_at timestamp with time zone,
  add column if not exists time_limit_seconds int not null default 300,
  add column if not exists p1_answered jsonb not null default '[]',
  add column if not exists p2_answered jsonb not null default '[]';
create unique index if not exists arena_matches_room_code_key on public.arena_matches (room_code);

create table if not exists public.arena_answer_keys (
  match_id uuid primary key references public.arena_matches(id) on delete cascade,
  correct_indexes jsonb not null,
  created_at timestamptz not null default now()
);

-- ---------- 2. Row level security ----------
alter table public.profiles enable row level security;
alter table public.forum_posts enable row level security;
alter table public.forum_upvotes enable row level security;
alter table public.resources enable row level security;
alter table public.forum_reports enable row level security;
alter table public.arena_matches enable row level security;
alter table public.arena_answer_keys enable row level security;  -- no policies on purpose: only the server reads it

-- ---------- 3. Rules (each one is dropped and recreated, so re-running never conflicts) ----------
drop policy if exists "Profiles are viewable by everyone" on public.profiles;
create policy "Profiles are viewable by everyone" on public.profiles for select using (true);
drop policy if exists "Users can insert their own profile" on public.profiles;
create policy "Users can insert their own profile" on public.profiles for insert with check (auth.uid() = id);
drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "Anyone can view forum posts" on public.forum_posts;
create policy "Anyone can view forum posts" on public.forum_posts for select using (true);
drop policy if exists "Logged in users can create posts" on public.forum_posts;
create policy "Logged in users can create posts" on public.forum_posts for insert with check (auth.uid() = author_id and upvotes = 0);

drop policy if exists "Anyone can view upvotes" on public.forum_upvotes;
create policy "Anyone can view upvotes" on public.forum_upvotes for select using (true);
drop policy if exists "Logged in users can upvote" on public.forum_upvotes;
create policy "Logged in users can upvote" on public.forum_upvotes for insert with check (auth.uid() = user_id);

drop policy if exists "Anyone can view published resources" on public.resources;
create policy "Anyone can view published resources" on public.resources for select using (status = 'published' or auth.uid() = uploaded_by);
drop policy if exists "Admins can view all resources" on public.resources;
create policy "Admins can view all resources" on public.resources for select
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));
drop policy if exists "Logged in users can upload" on public.resources;
create policy "Logged in users can upload" on public.resources for insert with check (auth.uid() = uploaded_by and status = 'pending');
drop policy if exists "Admins can update any resource" on public.resources;
create policy "Admins can update any resource" on public.resources for update
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

drop policy if exists "Logged in users can report" on public.forum_reports;
create policy "Logged in users can report" on public.forum_reports for insert with check (auth.uid() = reported_by);
drop policy if exists "Admins can view reports" on public.forum_reports;
create policy "Admins can view reports" on public.forum_reports for select
  using (exists (select 1 from public.profiles where id = auth.uid() and is_admin = true));

drop policy if exists "Anyone with the link can view a match" on public.arena_matches;
create policy "Anyone with the link can view a match" on public.arena_matches for select using (true);

-- ---------- 4. Live updates for the Arena ----------
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (select 1 from pg_publication_tables
                     where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'arena_matches') then
    alter publication supabase_realtime add table public.arena_matches;
  end if;
end $$;

-- ---------- 5. Profile pictures ----------
insert into storage.buckets (id, name, public) values ('avatars', 'avatars', true) on conflict (id) do nothing;

drop policy if exists "Users can upload their own avatar" on storage.objects;
create policy "Users can upload their own avatar" on storage.objects for insert
  with check (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);
drop policy if exists "Anyone can view avatars" on storage.objects;
create policy "Anyone can view avatars" on storage.objects for select using (bucket_id = 'avatars');
drop policy if exists "Users can update their own avatar" on storage.objects;
create policy "Users can update their own avatar" on storage.objects for update
  using (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);

-- ---------- 6. Nobody can make themselves an admin from the browser ----------
create or replace function public.protect_profile_columns()
returns trigger
language plpgsql
as $$
begin
  -- A signed-in visitor has a user id; the SQL editor and the server do not.
  if auth.uid() is not null then
    if tg_op = 'INSERT' then
      new.is_admin := false;
    else
      new.is_admin := old.is_admin;
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists protect_profile_columns on public.profiles;
create trigger protect_profile_columns
  before insert or update on public.profiles
  for each row execute function public.protect_profile_columns();

-- ---------- 7. Arena answers are checked on the server ----------
-- Keys for matches that still carry their answers (matches already stripped are left alone).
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

-- ---------- Delete your own forum post within one hour ----------
create or replace function public.delete_own_forum_post(p_post_id uuid)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  perform 1 from public.forum_posts
    where id = p_post_id and author_id = auth.uid()
      and created_at between now() - interval '1 hour' and now()
    for update;
  if not found then return false; end if;
  delete from public.forum_upvotes where post_id = p_post_id;
  delete from public.forum_reports where post_id = p_post_id;
  delete from public.forum_posts where id = p_post_id;
  return true;
end $$;
revoke all on function public.delete_own_forum_post(uuid) from public, anon;
grant execute on function public.delete_own_forum_post(uuid) to authenticated;

-- ---------- Setting a gender equips the matching free robot ----------
create or replace function public.equip_gender_robot()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.gender is not null and new.gender is distinct from old.gender
     and (new.selected_character in ('robot', 'red')
          or not exists (select 1 from public.user_characters where user_id = new.id and character_id = new.selected_character)) then
    new.selected_character := case when new.gender = 'female' then 'red' else 'robot' end;
  end if;
  return new;
end $$;
drop trigger if exists equip_gender_robot on public.profiles;
create trigger equip_gender_robot before update of gender on public.profiles
  for each row execute function public.equip_gender_robot();

-- ---------- 8. LOCKDOWN ----------
-- Before: the old site still writes to these tables from the browser, so its rules stay.
-- After:  only the server writes; answers are hidden; streaks and counters cannot be edited from the browser.
do $$
declare
  do_lockdown boolean := false;   -- <== change to true once the new site version is live, then run the file again
  locked boolean;
begin
  locked := do_lockdown or not has_table_privilege('authenticated', 'public.arena_matches', 'UPDATE');

  if not locked then
    drop policy if exists "Logged in users can create a match" on public.arena_matches;
    create policy "Logged in users can create a match" on public.arena_matches for insert with check (auth.uid() = player1_id);
    drop policy if exists "Players can update their own match" on public.arena_matches;
    create policy "Players can update their own match" on public.arena_matches for update
      using (auth.uid() = player1_id or auth.uid() = player2_id);
    drop policy if exists "Anyone logged in can join a waiting match" on public.arena_matches;
    create policy "Anyone logged in can join a waiting match" on public.arena_matches for update
      using (status = 'waiting') with check (auth.uid() = player2_id);
    return;
  end if;

  -- Remove the correct answers that clients can read (the keys were saved above).
  update public.arena_matches
  set questions = coalesce((
    select jsonb_agg(t.q - 'correctIndex' order by t.ord)
    from jsonb_array_elements(public.arena_matches.questions) with ordinality as t(q, ord)
  ), '[]'::jsonb)
  where questions::text like '%correctIndex%';

  drop policy if exists "Logged in users can create a match" on public.arena_matches;
  drop policy if exists "Players can update their own match" on public.arena_matches;
  drop policy if exists "Anyone logged in can join a waiting match" on public.arena_matches;
  revoke insert, update, delete on public.arena_matches from anon, authenticated;
  revoke all on public.arena_answer_keys from anon, authenticated;

  -- Profiles: the browser may edit only display fields.
  revoke update on public.profiles from anon, authenticated;
  grant update (display_name, bio, city, contact_email, avatar_url, banner_id,
                show_city, show_email, show_on_leaderboard, chosen_exams, locale, gender)
    on public.profiles to authenticated;
  revoke insert on public.profiles from anon, authenticated;
  grant insert (id, display_name) on public.profiles to authenticated;

  -- Profiles: city and contact_email can no longer be read through the public API.
  -- The site gets them from the server (/api/profile/...), which respects the show_city / show_email switches.
  -- Every other column stays readable. A column added to profiles later must be added to this grant too.
  revoke select on public.profiles from anon, authenticated;
  execute format(
    'grant select (%s) on public.profiles to anon, authenticated',
    (select string_agg(quote_ident(column_name), ', ' order by ordinal_position)
       from information_schema.columns
      where table_schema = 'public' and table_name = 'profiles'
        and column_name not in ('city', 'contact_email', 'gender'))
  );
end $$;

notify pgrst, 'reload schema';


-- ============================================================
--  Character shop: who owns which Arena character.
--  The catalogue (names, art, prices) lives in the site code. This table only records ownership,
--  and only the server writes to it (after a verified payment, a gift or a free grant).
-- ============================================================
create table if not exists public.user_characters (
  user_id uuid not null references auth.users(id) on delete cascade,
  character_id text not null,
  source text not null check (source in ('purchase', 'gift', 'admin')),
  payment_ref text,                    -- the payment gateway's payment id for purchases
  age_confirmed_at timestamptz,        -- when the buyer confirmed being 18 or older
  created_at timestamptz not null default now(),
  primary key (user_id, character_id)
);
create unique index if not exists user_characters_payment_idx
  on public.user_characters (payment_ref, character_id) where payment_ref is not null;  -- one grant per payment

alter table public.user_characters enable row level security;
drop policy if exists "Users can see their own characters" on public.user_characters;
create policy "Users can see their own characters" on public.user_characters for select using (auth.uid() = user_id);
revoke all on public.user_characters from anon;
revoke insert, update, delete on public.user_characters from authenticated;

-- ---------- 9. Result: this is the table you should see at the bottom ----------
select
  (select count(*) from information_schema.tables
   where table_schema = 'public'
     and table_name in ('profiles', 'forum_posts', 'forum_upvotes', 'resources',
                        'forum_reports', 'arena_matches', 'arena_answer_keys', 'user_characters')) as tables_expected_8,
  exists (select 1 from pg_proc where proname = 'arena_record_answer') as arena_function_expected_true,
  exists (select 1 from pg_trigger where tgname = 'protect_profile_columns') as admin_guard_expected_true,
  not has_table_privilege('authenticated', 'public.arena_matches', 'UPDATE') as lockdown_is_on,
  not (has_column_privilege('anon', 'public.profiles', 'city', 'SELECT')
       or has_column_privilege('anon', 'public.profiles', 'contact_email', 'SELECT')) as city_email_private;

-- First time on a brand-new database only: make yourself the admin (use your own user id):
-- update public.profiles set is_admin = true where id = 'PASTE-YOUR-USER-ID-HERE';

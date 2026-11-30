-- Phase 1 (trust & correctness) migration for Paathsala.
-- Run ONCE in Supabase Dashboard -> SQL Editor. Safe to re-run (idempotent).
--
-- WHAT THIS DOES
-- 1. Creates arena_answer_keys: correct answers move to a table no client can read.
-- 2. Backfills answer keys for existing matches, then strips correctIndex
--    from the stored arena questions (clients can no longer read answers).
-- 3. Adds per-player "already answered" tracking (blocks brute-forcing options).
-- 4. Removes all direct client writes on arena_matches (server API only now).
-- 5. Blocks clients from editing the profile columns the leaderboard trusts.

create table if not exists public.arena_answer_keys (
  match_id uuid primary key references public.arena_matches(id) on delete cascade,
  correct_indexes jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.arena_answer_keys enable row level security;
-- No policies on purpose: anon/authenticated are denied; the server
-- (service role key) bypasses RLS and can read/write it.

-- Backfill answer keys for matches created before this migration.
insert into public.arena_answer_keys (match_id, correct_indexes)
select m.id,
  coalesce((
    select jsonb_agg(q -> 'correctIndex')
    from jsonb_array_elements(m.questions) as q
  ), '[]'::jsonb)
from public.arena_matches m
where m.questions is not null
on conflict (match_id) do nothing;

-- Strip correct answers from the questions the client can read.
update public.arena_matches
set questions = coalesce((
  select jsonb_agg(q - 'correctIndex' order by t.ord)
  from jsonb_array_elements(questions) with ordinality as t(q, ord)
), '[]'::jsonb)
where questions is not null
  and questions::text like '%correctIndex%';

-- Per-player attempted-question tracking, written only by the server.
alter table public.arena_matches
  add column if not exists p1_answered jsonb not null default '[]',
  add column if not exists p2_answered jsonb not null default '[]';

-- Clients never write matches directly anymore (create/join/answer/
-- forfeit/timeout all go through /api/arena/*).
revoke insert, update, delete on public.arena_matches from anon, authenticated;

-- Clients keep updating their own display profile fields, but can no longer
-- tamper with streaks or stat counters (the server writes those instead).
revoke update (streak_count, last_completed, completed_dates,
               total_quizzes_completed, total_mocks_completed,
               forum_post_count, resources_shared_count)
  on public.profiles from anon, authenticated;

import { supabase } from './supabase';

// Every profile column the browser may read. city and contact_email are left out on purpose:
// they come from the server (see profileContact.ts), which respects the show_city / show_email switches.
const PROFILE_COLUMNS =
  'id, display_name, streak_count, last_completed, chosen_exams, created_at, locale, is_admin, show_on_leaderboard, completed_dates, avatar_url, bio, banner_id, show_city, show_email, total_quizzes_completed, total_mocks_completed, forum_post_count, resources_shared_count';

export async function getProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select(PROFILE_COLUMNS)
    .eq('id', userId)
    .single();
  if (error) {
    console.error('getProfile error:', {
      message: error.message,
      code: error.code,
      details: error.details,
      hint: error.hint,
    });
    return null;
  }
  return data;
}

/**
 * Streak math runs on the server now (POST /api/streak/complete), so clients
 * can no longer write streak_count / completed_dates directly.
 * The userId argument is kept for call-site compatibility; the server derives
 * the identity from the auth token.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function completeToday(_userId: string) {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    const token = session?.access_token;
    if (!token) return null;

    const res = await fetch('/api/streak/complete', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({}),
    });

    const json = await res.json().catch(() => null);
    if (!res.ok) {
      console.error('completeToday error:', json && json.error ? json.error : res.status);
      return null;
    }
    return json && json.profile ? json.profile : null;
  } catch (e) {
    console.error('completeToday error:', e);
    return null;
  }
}

export function getBadges(streakCount: number): string[] {
  const badges: string[] = [];
  if (streakCount >= 3) badges.push('3-Day Starter');
  if (streakCount >= 7) badges.push('7-Day Habit');
  if (streakCount >= 30) badges.push('30-Day Scholar');
  if (streakCount >= 100) badges.push('100-Day Legend');
  return badges;
}

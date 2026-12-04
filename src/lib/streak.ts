import { supabase } from './supabase';

export async function getProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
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

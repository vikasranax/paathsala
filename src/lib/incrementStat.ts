import { supabase } from './supabase';

type StatColumn =
  | 'total_quizzes_completed'
  | 'total_mocks_completed'
  | 'forum_post_count'
  | 'resources_shared_count';

/**
 * Stat counters are incremented on the server now (POST /api/stats/increment),
 * so clients can no longer edit these profile columns directly.
 */
export async function incrementStat(_userId: string, column: StatColumn) {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    const token = session?.access_token;
    if (!token) return;

    await fetch('/api/stats/increment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ column }),
    });
  } catch (e) {
    console.error('incrementStat error:', e);
  }
}

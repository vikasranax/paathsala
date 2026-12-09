import { getSupabaseAdmin } from '@/lib/supabaseAdmin';
import { getAuthenticatedUser, jsonError, safeRoute } from '@/lib/serverAuth';
import { nextStreak, todayIST } from '@/lib/streakMath';

async function handler(req: Request) {
  const user = await getAuthenticatedUser(req);
  if (!user) return jsonError('You must be logged in.', 401);

  const admin = getSupabaseAdmin();

  let { data: profile } = await admin.from('profiles').select('*').eq('id', user.id).single();

  if (!profile) {
    const fallbackName = user.email?.split('@')[0] || 'Student';
    const { data: created } = await admin.from('profiles').insert({ id: user.id, display_name: fallbackName }).select().single();
    profile = created;
  }

  if (!profile) return jsonError('Profile not found.', 404);

  const today = todayIST();
  const completedDates: string[] = profile.completed_dates ?? [];
  const alreadyRecordedToday = completedDates.includes(today);

  if (profile.last_completed === today && alreadyRecordedToday) {
    return Response.json({ profile, alreadyDone: true });
  }

  const newCount = nextStreak(profile.last_completed ?? null, profile.streak_count ?? 0, today);
  const updatedDates = alreadyRecordedToday ? completedDates : [...completedDates, today];

  const { data: updated, error } = await admin
    .from('profiles')
    .update({ streak_count: newCount, last_completed: today, completed_dates: updatedDates })
    .eq('id', user.id)
    .select()
    .single();

  if (error || !updated) {
    console.error('streak/complete update error:', error);
    return jsonError("Could not record today's activity.", 500);
  }

  return Response.json({ profile: updated });
}

export const POST = safeRoute(handler);

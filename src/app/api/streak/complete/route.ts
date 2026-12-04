import { getSupabaseAdmin } from '@/lib/supabaseAdmin';
import { getAuthenticatedUser, jsonError } from '@/lib/serverAuth';

// Study days follow Indian time, so a student working at 1 am IST gets the right day.
function todayStr(): string {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }); // YYYY-MM-DD
}

function daysBetween(a: string, b: string): number {
  const d1 = new Date(a).getTime();
  const d2 = new Date(b).getTime();
  return Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
}

export async function POST(req: Request) {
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

  const today = todayStr();
  const completedDates: string[] = profile.completed_dates ?? [];
  const alreadyRecordedToday = completedDates.includes(today);

  if (profile.last_completed === today && alreadyRecordedToday) {
    return Response.json({ profile, alreadyDone: true });
  }

  let newCount: number = profile.streak_count ?? 0;
  if (profile.last_completed !== today) {
    if (!profile.last_completed) {
      newCount = 1;
    } else {
      const gap = daysBetween(profile.last_completed, today);
      newCount = gap === 1 ? (profile.streak_count ?? 0) + 1 : 1;
    }
  }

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

import { getSupabaseAdmin } from '@/lib/supabaseAdmin';
import { getAuthenticatedUser, jsonError } from '@/lib/serverAuth';

const CLOCK_GRACE_SECONDS = 3;

export async function POST(req: Request) {
  const user = await getAuthenticatedUser(req);
  if (!user) return jsonError('You must be logged in.', 401);

  let body: { matchId?: unknown };
  try {
    body = await req.json();
  } catch {
    return jsonError('Invalid request body.', 400);
  }

  const matchId = typeof body.matchId === 'string' ? body.matchId : null;
  if (!matchId) return jsonError('Missing matchId.', 400);

  const admin = getSupabaseAdmin();
  const { data: match } = await admin.from('arena_matches').select('*').eq('id', matchId).single();

  if (!match) return jsonError('Match not found.', 404);
  if (match.player1_id !== user.id) {
    return jsonError('Only the match creator can trigger the timeout.', 403);
  }
  if (match.status !== 'in_progress') return jsonError('This match is not active.', 409);
  if (!match.started_at) return jsonError('This match never started.', 409);

  // The server checks the clock itself — clients cannot fake a timeout.
  const elapsedSeconds = (Date.now() - new Date(match.started_at).getTime()) / 1000;
  const timeLimit = typeof match.time_limit_seconds === 'number' ? match.time_limit_seconds : 300;
  if (elapsedSeconds < timeLimit + CLOCK_GRACE_SECONDS) {
    return jsonError('Time has not run out yet.', 403);
  }

  const p1 = match.player1_progress ?? 0;
  const p2 = match.player2_progress ?? 0;
  const winnerId = p1 === p2 ? null : p1 > p2 ? match.player1_id : (match.player2_id ?? null);

  const { data: updated, error } = await admin
    .from('arena_matches')
    .update({ status: 'finished', winner_id: winnerId })
    .eq('id', match.id)
    .select()
    .single();

  if (error || !updated) {
    console.error('arena/timeout error:', error);
    return jsonError('Could not finish the match.', 500);
  }

  return Response.json({ match: updated });
}

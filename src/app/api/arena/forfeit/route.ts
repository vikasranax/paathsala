import { getSupabaseAdmin } from '@/lib/supabaseAdmin';
import { getAuthenticatedUser, jsonError, safeRoute } from '@/lib/serverAuth';

async function handler(req: Request) {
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

  const isPlayer1 = match.player1_id === user.id;
  const isPlayer2 = match.player2_id === user.id;
  if (!isPlayer1 && !isPlayer2) return jsonError('You are not a player in this match.', 403);
  if (match.status === 'finished') return jsonError('This match is already finished.', 409);

  const opponentId: string | null = isPlayer1 ? (match.player2_id ?? null) : (match.player1_id ?? null);

  const { data: updated, error } = await admin
    .from('arena_matches')
    .update({ status: 'finished', winner_id: opponentId })
    .eq('id', match.id)
    .neq('status', 'finished')
    .select()
    .maybeSingle();

  if (error) {
    console.error('arena/forfeit error:', error);
    return jsonError('Could not forfeit the match.', 500);
  }
  if (!updated) return jsonError('This match is already finished.', 409);

  return Response.json({ match: updated });
}

export const POST = safeRoute(handler);

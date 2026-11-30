import { getSupabaseAdmin } from '@/lib/supabaseAdmin';
import { getAuthenticatedUser, jsonError } from '@/lib/serverAuth';

export async function POST(req: Request) {
  const user = await getAuthenticatedUser(req);
  if (!user) return jsonError('You must be logged in to join a match.', 401);

  let body: { matchId?: unknown; userName?: unknown };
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
  if (match.status !== 'waiting') return jsonError('This match has already started.', 409);
  if (match.player1_id === user.id) {
    return jsonError('You created this match — waiting for an opponent.', 409);
  }
  if (match.player2_id && match.player2_id !== user.id) {
    return jsonError('Someone has already joined this match.', 409);
  }

  const displayName =
    typeof body.userName === 'string' && body.userName.trim()
      ? body.userName.trim().slice(0, 40)
      : 'Student';

  const { data: updated, error } = await admin
    .from('arena_matches')
    .update({
      player2_id: user.id,
      player2_name: displayName,
      status: 'in_progress',
      started_at: new Date().toISOString(),
    })
    .eq('id', matchId)
    .eq('status', 'waiting')
    .is('player2_id', null)
    .select()
    .single();

  if (error || !updated) {
    console.error('arena/join error:', error);
    return jsonError('Someone has already joined this match.', 409);
  }

  return Response.json({ match: updated });
}

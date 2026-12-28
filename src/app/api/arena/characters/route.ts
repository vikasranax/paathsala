import { getSupabaseAdmin } from '@/lib/supabaseAdmin';
import { getAuthenticatedUser, jsonError, safeRoute } from '@/lib/serverAuth';
import { selectedCharacterFor } from '@/lib/shopServer';
import { DEFAULT_CHARACTER } from '@/data/characters';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// The characters of the two players in a match. The server checks that each one is owned.
async function handler(req: Request) {
  const user = await getAuthenticatedUser(req);
  if (!user) return jsonError('You must be logged in.', 401);

  const matchId = new URL(req.url).searchParams.get('matchId') ?? '';
  if (!UUID.test(matchId)) return jsonError('Unknown match.', 400);

  const { data: match } = await getSupabaseAdmin()
    .from('arena_matches')
    .select('player1_id, player2_id')
    .eq('id', matchId)
    .maybeSingle();
  if (!match) return jsonError('Match not found.', 404);

  const [p1, p2] = await Promise.all([
    selectedCharacterFor(match.player1_id),
    match.player2_id ? selectedCharacterFor(match.player2_id) : Promise.resolve(DEFAULT_CHARACTER),
  ]);
  return Response.json({ p1, p2 }, { headers: { 'Cache-Control': 'no-store' } });
}

export const GET = safeRoute(handler);

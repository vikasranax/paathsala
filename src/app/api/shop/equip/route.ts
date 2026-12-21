import { getSupabaseAdmin } from '@/lib/supabaseAdmin';
import { getAuthenticatedUser, jsonError, safeRoute } from '@/lib/serverAuth';
import { characterById } from '@/data/characters';
import { ownedCharacterIds } from '@/lib/shopServer';

// Choose the character to play with. The student must own it, which is checked here on the server.
async function handler(req: Request) {
  const user = await getAuthenticatedUser(req);
  if (!user) return jsonError('You must be logged in.', 401);

  let body: { characterId?: unknown };
  try {
    body = await req.json();
  } catch {
    return jsonError('Invalid request body.', 400);
  }
  const id = typeof body.characterId === 'string' ? body.characterId : '';
  const character = characterById(id);
  if (!character) return jsonError('Unknown character.', 400);
  if (!character.posesReady) return jsonError('This character cannot be used in games yet.', 400);

  const owned = await ownedCharacterIds(user.id);
  if (!owned.includes(character.id)) return jsonError('You do not own this character.', 403);

  const { error } = await getSupabaseAdmin().from('profiles').update({ selected_character: character.id }).eq('id', user.id);
  if (error) {
    console.error('shop/equip error:', error);
    return jsonError('Could not save your choice. Please try again.', 500);
  }
  return Response.json({ selected: character.id });
}

export const POST = safeRoute(handler);

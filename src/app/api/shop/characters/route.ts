import { getAuthenticatedUser, safeRoute } from '@/lib/serverAuth';
import { characters, freeCharacterIds, DEFAULT_CHARACTER } from '@/data/characters';
import { ownedCharacterIds, selectedCharacterFor } from '@/lib/shopServer';

// The shop list. Anyone can look; ownership is shown only to the signed-in student.
async function handler(req: Request) {
  const user = await getAuthenticatedUser(req);
  let owned: string[] = [...freeCharacterIds];
  let selected: string = DEFAULT_CHARACTER;
  if (user) {
    const ids = await ownedCharacterIds(user.id);
    owned = ids;
    selected = await selectedCharacterFor(user.id, ids);
  }
  return Response.json(
    { signedIn: Boolean(user), owned, selected, characters },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}

export const GET = safeRoute(handler);

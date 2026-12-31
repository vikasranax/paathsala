import { getSupabaseAdmin } from '@/lib/supabaseAdmin';
import { DEFAULT_CHARACTER, characterById, freeCharacterIds, type CharacterId } from '@/data/characters';

// Server only. Ownership is decided here and nowhere else: the browser can never grant a character.

/** The free characters plus everything this student has bought or been given. */
export async function ownedCharacterIds(userId: string): Promise<CharacterId[]> {
  const { data, error } = await getSupabaseAdmin().from('user_characters').select('character_id').eq('user_id', userId);
  if (error) {
    // Before the database update is run, only the free characters exist.
    console.error('ownedCharacterIds error:', error.message);
    return [...freeCharacterIds];
  }
  const bought = (data ?? []).map((r) => r.character_id as string).filter((id) => characterById(id));
  return Array.from(new Set([...freeCharacterIds, ...(bought as CharacterId[])]));
}

/** The character this student plays with. It must be owned and ready to play, or the default is used. */
export async function selectedCharacterFor(userId: string, owned?: CharacterId[]): Promise<CharacterId> {
  const ids = owned ?? (await ownedCharacterIds(userId));
  const { data } = await getSupabaseAdmin().from('profiles').select('*').eq('id', userId).maybeSingle();
  const wanted = data?.selected_character as string | undefined;
  const found = wanted ? characterById(wanted) : undefined;
  if (found && found.posesReady && ids.includes(found.id)) return found.id;
  return data?.gender === 'female' ? 'red' : DEFAULT_CHARACTER;
}

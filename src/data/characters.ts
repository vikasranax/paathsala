// The Arena characters (AI-generated illustrations, original designs, not real people).
// The catalogue lives in code. The database only records who owns what (table user_characters).

export type CharacterId = 'yellow' | 'white' | 'robot' | 'fan' | 'red';

export type ShopCharacter = {
  id: CharacterId;
  name: string;
  tagline: string;
  portrait: string;
  /** Placeholder prices in rupees. The real price is set when payments go live. */
  priceInr: number;
  /** Free characters belong to every student. Nova Bot and Ruby Bot are free. */
  free: boolean;
  /** Turn this on only when payments work. */
  onSale: boolean;
  /** True when all the pose pictures exist, so the character can be used in games. */
  posesReady: boolean;
};

export const characters: ShopCharacter[] = [
  { id: 'yellow', name: 'K Kaur', tagline: 'Sunny, quick and a little cheeky.', portrait: '/arena/cast/yellow/idle.webp', priceInr: 299, free: false, onSale: false, posesReady: true },
  { id: 'white', name: 'Aunt A', tagline: 'Calm, strong and never gives up.', portrait: '/arena/cast/white/idle.webp', priceInr: 299, free: false, onSale: false, posesReady: true },
  { id: 'robot', name: 'Nova Bot', tagline: 'A friendly fighter made of metal.', portrait: '/arena/cast/robot/idle.webp', priceInr: 0, free: true, onSale: false, posesReady: true },
  { id: 'red', name: 'Ruby Bot', tagline: 'Fiery, fast and fearless.', portrait: '/arena/cast/red/idle.webp', priceInr: 0, free: true, onSale: false, posesReady: true },
  { id: 'fan', name: 'Dragon Fan', tagline: 'Fast hands and a dragon fan.', portrait: '/arena/cast/fan/idle.webp', priceInr: 349, free: false, onSale: false, posesReady: true },
];

/** What a match shows when a student has not chosen or does not own a character. */
export const DEFAULT_CHARACTER: CharacterId = 'robot';
export const freeCharacterIds: CharacterId[] = characters.filter((c) => c.free).map((c) => c.id);

export function characterById(id: string): ShopCharacter | undefined {
  return characters.find((c) => c.id === id);
}

/** When both players picked the same character, each player sees the opponent as the other robot. */
export function matchFighters(
  picked: { p1: CharacterId; p2: CharacterId } | null,
  viewer: 'p1' | 'p2' | null,
): { left: CharacterId; right: CharacterId; note: string } {
  if (!picked) return { left: 'robot', right: 'red', note: '' };
  if (picked.p1 !== picked.p2) return { left: picked.p1, right: picked.p2, note: '' };
  const standIn: CharacterId = picked.p1 === 'robot' ? 'red' : 'robot';
  const name = characterById(standIn)!.name;
  const note = viewer ? `Same fighter picked, so your opponent appears as ${name}.` : `Same fighter picked, so ${name} stands in on one side.`;
  return viewer === 'p2' ? { left: standIn, right: picked.p2, note } : { left: picked.p1, right: standIn, note };
}

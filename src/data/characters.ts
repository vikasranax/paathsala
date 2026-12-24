// The Arena characters (AI-generated illustrations, original designs, not real people).
// The catalogue lives in code. The database only records who owns what (table user_characters).

export type CharacterId = 'yellow' | 'white' | 'robot' | 'fan';

export type ShopCharacter = {
  id: CharacterId;
  name: string;
  tagline: string;
  portrait: string;
  /** Placeholder prices in rupees. The real price is set when payments go live. */
  priceInr: number;
  /** Free characters belong to every student. None are free for now. */
  free: boolean;
  /** Turn this on only when payments work. */
  onSale: boolean;
  /** True when all the pose pictures exist, so the character can be used in games. */
  posesReady: boolean;
};

export const characters: ShopCharacter[] = [
  { id: 'yellow', name: 'Yellow Salwar', tagline: 'Sunny, quick and a little cheeky.', portrait: '/arena/cast/yellow/idle.webp', priceInr: 29, free: false, onSale: false, posesReady: true },
  { id: 'white', name: 'White Saree', tagline: 'Calm, strong and never gives up.', portrait: '/arena/cast/white/win.webp', priceInr: 29, free: false, onSale: false, posesReady: true },
  { id: 'robot', name: 'Nova Bot', tagline: 'A friendly fighter made of metal.', portrait: '/arena/cast/robot/idle.webp', priceInr: 49, free: false, onSale: false, posesReady: true },
  { id: 'fan', name: 'Dragon Fan', tagline: 'Fast hands and a dragon fan.', portrait: '/arena/cast/fan/idle.webp', priceInr: 49, free: false, onSale: false, posesReady: true },
];

/** What a match shows when a student has not chosen or does not own a character. */
export const DEFAULT_CHARACTER: CharacterId = 'yellow';
export const freeCharacterIds: CharacterId[] = characters.filter((c) => c.free).map((c) => c.id);

export function characterById(id: string): ShopCharacter | undefined {
  return characters.find((c) => c.id === id);
}

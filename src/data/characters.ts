// The Arena characters (AI-generated illustrations, original designs, not real people).
// The catalogue lives in code. The database only records who owns what (table user_characters).

export type CharacterId = 'yellow' | 'pink' | 'robot' | 'fan';

export type ShopCharacter = {
  id: CharacterId;
  name: string;
  tagline: string;
  portrait: string;
  /** Placeholder prices in rupees. The real price is set when payments go live. */
  priceInr: number;
  /** Free characters belong to every student. */
  free: boolean;
  /** Turn this on only when payments work. */
  onSale: boolean;
  /** True when all the pose pictures exist, so the character can be used in games. */
  posesReady: boolean;
};

export const characters: ShopCharacter[] = [
  { id: 'yellow', name: 'Yellow Classic', tagline: 'The first Arena fighter.', portrait: '/arena/poses/yellow-win.webp', priceInr: 0, free: false, onSale: false, posesReady: true },
  { id: 'pink', name: 'Pink Classic', tagline: 'Never gives up a tug of war.', portrait: '/arena/poses/pink-win.webp', priceInr: 0, free: false, onSale: false, posesReady: true },
  { id: 'robot', name: 'Nova Bot', tagline: 'A friendly fighter made of metal.', portrait: '/shop/robot.webp', priceInr: 29, free: false, onSale: false, posesReady: false },
  { id: 'fan', name: 'Dragon Fan', tagline: 'Fast hands and a dragon fan.', portrait: '/shop/fan.webp', priceInr: 49, free: false, onSale: false, posesReady: false },
];

export const DEFAULT_CHARACTER: CharacterId = 'yellow';
export const freeCharacterIds: CharacterId[] = characters.filter((c) => c.free).map((c) => c.id);

export function characterById(id: string): ShopCharacter | undefined {
  return characters.find((c) => c.id === id);
}

import data from './arenaCast.json';

// Every Arena character with all its pose pictures (AI-generated illustrations, original designs).
// The pictures and arenaCast.json are made together, so a new character is a folder of pictures plus its entry in the JSON.

export type CharId = 'yellow' | 'white' | 'robot' | 'fan' | 'red';
export const CHAR_IDS: CharId[] = ['yellow', 'white', 'robot', 'fan', 'red'];

export type PoseName =
  | 'idle' | 'pull' | 'dragged' | 'win' | 'lose'
  | 'slap_windup' | 'slap_swing' | 'slapped' | 'dizzy'
  | 'kick' | 'knocked_back' | 'fall';

/** w and h are picture pixels. rope: where the rope piece leaves the picture on the right (y is a fraction of the height). */
export type PoseArt = { file: string; w: number; h: number; rope?: { y: number; w: number; color: string } };

export const cast = data.cast as unknown as Record<CharId, Record<PoseName, PoseArt>>;

/** Stage pixels for one picture pixel. */
export const CAST_SCALE = 0.44;

export type PairArt = { file: string; w: number; h: number; card: boolean };
export type PairSet = {
  left: CharId;
  right: CharId;
  /** Both locked together. Faces: `left` on the left, `right` on the right. */
  clinch: PairArt;
  /** Keyed by the character who throws. */
  throws: Partial<Record<CharId, PairArt>>;
  /** Keyed by the character who wins (pins the other). */
  wins: Partial<Record<CharId, PairArt>>;
};

// In each clinch picture, the first name stands on the left.
const LEFT: Record<string, [CharId, CharId]> = {
  'white-yellow': ['white', 'yellow'],
  'robot-yellow': ['robot', 'yellow'],
  'robot-white': ['robot', 'white'],
  'robot-fan': ['robot', 'fan'],
  'robot-red': ['red', 'robot'],
};

const rawPairs = data.pairs as unknown as Record<string, Record<string, PairArt>>;

export const pairs: PairSet[] = Object.entries(rawPairs).map(([key, arts]) => {
  const [left, right] = LEFT[key];
  const throws: PairSet['throws'] = {};
  const wins: PairSet['wins'] = {};
  for (const [kind, art] of Object.entries(arts)) {
    if (kind.startsWith('throw_')) throws[kind.slice(6) as CharId] = art;
    if (kind.startsWith('win_')) wins[kind.slice(4) as CharId] = art;
  }
  return { left, right, clinch: arts.clinch, throws, wins };
});

/** The wrestling pictures for two characters, in either order. Not every pair has them. */
export function findPair(a: CharId, b: CharId): PairSet | undefined {
  return pairs.find((p) => (p.left === a && p.right === b) || (p.left === b && p.right === a));
}

export const CHARACTER_NAMES: Record<CharId, string> = {
  yellow: 'K Kaur',
  white: 'Aunt A',
  robot: 'Nova Bot',
  red: 'Ruby Bot',
  fan: 'Dragon Fan',
};

/** The colour used for a character's name tag and glow. */
export const CHARACTER_COLORS: Record<CharId, string> = {
  yellow: '#ffc93c',
  white: '#e8e4ff',
  robot: '#4fd8ff',
  red: '#ff8a1f',
  fan: '#ff5a4f',
};

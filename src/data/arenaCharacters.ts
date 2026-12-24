// The Arena characters for the slap mode (AI-generated illustrations, not real people).
// All positions are fractions of the picture, so the pictures can be swapped for new ones of any size.

export type ArenaCharacter = {
  id: 'orange' | 'pink' | 'white';
  image: string;
  imgW: number;
  imgH: number;
  /** Height compared with the tallest character. */
  rel: number;
  /** The hands: a cut-out piece that holds the rope and swings in a slap. */
  hand: { image: string; x: number; y: number; w: number; h: number };
  /** The cheek that gets slapped (on the side of the picture facing right). */
  cheek: { x: number; y: number };
  head: { x: number; y: number };
};

export const arenaCharacters: Record<'orange' | 'pink' | 'white', ArenaCharacter> = {
  orange: {
    id: 'orange',
    image: '/arena/char-orange.webp',
    imgW: 256,
    imgH: 760,
    rel: 1,
    hand: { image: '/arena/hand-orange.webp', x: 0.2165, y: 0.2813, w: 0.5512, h: 0.1125 },
    cheek: { x: 0.5906, y: 0.1158 },
    head: { x: 0.502, y: 0.0993 },
  },
  pink: {
    id: 'pink',
    image: '/arena/char-pink.webp',
    imgW: 246,
    imgH: 742,
    rel: 0.977,
    hand: { image: '/arena/hand-pink.webp', x: 0.1738, y: 0.3489, w: 0.5215, h: 0.1084 },
    cheek: { x: 0.5971, y: 0.1165 },
    head: { x: 0.501, y: 0.0949 },
  },
  // The white saree look: the same woman as pink, with a white saree.
  white: {
    id: 'white',
    image: '/arena/char-white.webp',
    imgW: 246,
    imgH: 742,
    rel: 0.977,
    hand: { image: '/arena/hand-white.webp', x: 0.1738, y: 0.3489, w: 0.5215, h: 0.1084 },
    cheek: { x: 0.5971, y: 0.1165 },
    head: { x: 0.501, y: 0.0949 },
  },
};

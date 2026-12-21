// Wrestling pictures (AI-generated illustrations). The yellow player is on the left and the pink player on the right.
// w and h are the picture size in pixels; scale is stage pixels per picture pixel, chosen so
// that the women have the same size in every picture.

export type WrestleArt = { file: string; w: number; h: number; scale: number };

export const wrestleArt: Record<'clinch' | 'throwP1' | 'throwP2', WrestleArt> = {
  /** Both women locked together, waiting for the next answer. */
  clinch: { file: '/arena/wrestle/clinch.webp', w: 557, h: 767, scale: 0.4355 },
  /** Player one (yellow) throws player two. */
  throwP1: { file: '/arena/wrestle/throw-p1.webp', w: 656, h: 551, scale: 0.509 },
  /** Player two (pink) throws player one. */
  throwP2: { file: '/arena/wrestle/throw-p2.webp', w: 680, h: 586, scale: 0.509 },
};

// Pose pictures for the tug of war. Every picture faces right; the second player is mirrored on the stage.
// w and h are the picture size in pixels. rope is where the picture's rope piece leaves it on the right
// (fractions of the picture), so the live rope can continue from there.

export type PoseName = 'pull' | 'dragged' | 'win' | 'lose';
export type PoseArt = { file: string; w: number; h: number; rope?: { x: number; y: number; w: number; color: string } };
export type PoseSet = Record<PoseName, PoseArt>;

/** Stage pixels for one picture pixel (the pictures are exported at the same body size). */
export const POSE_SCALE = 0.44;

export const tugPoses: Record<'yellow' | 'white', PoseSet> = {
  yellow: {
    pull: { file: '/arena/poses/yellow-pull.webp', w: 508, h: 630, rope: { x: 1.0, y: 0.3122, w: 9.5, color: '#c18c48' } },
    dragged: { file: '/arena/poses/yellow-dragged.webp', w: 496, h: 568, rope: { x: 1.0, y: 0.3812, w: 8.6, color: '#b07c47' } },
    win: { file: '/arena/poses/yellow-win.webp', w: 455, h: 736 },
    lose: { file: '/arena/poses/yellow-lose.webp', w: 510, h: 558 },
  },
  white: {
    pull: { file: '/arena/poses/white-pull.webp', w: 493, h: 614, rope: { x: 1.0, y: 0.3526, w: 7.0, color: '#b98b5b' } },
    dragged: { file: '/arena/poses/white-dragged.webp', w: 491, h: 617, rope: { x: 1.0, y: 0.376, w: 6.6, color: '#b98b5e' } },
    win: { file: '/arena/poses/white-win.webp', w: 391, h: 686 },
    lose: { file: '/arena/poses/white-lose.webp', w: 493, h: 582 },
  },
};

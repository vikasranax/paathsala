export type HeroScene = { id: string; src: string; alt: string };

// How often the teacher changes, in hours.
export const SCENE_HOURS = 3;

// Add one line per teacher image saved in public/hero. Images that are missing are skipped.
export const heroScenes: HeroScene[] = [
  { id: 'teacher-1', src: '/hero/teacher-1.webp', alt: 'A teacher pointing at the board' },
  { id: 'teacher-2', src: '/hero/teacher-2.webp', alt: 'A teacher holding an open book' },
  { id: 'teacher-3', src: '/hero/teacher-3.webp', alt: 'A teacher explaining with a tablet' },
  { id: 'teacher-4', src: '/hero/teacher-4.webp', alt: 'A smiling teacher with folded arms' },
  { id: 'teacher-5', src: '/hero/teacher-5.webp', alt: 'A teacher giving a thumbs up' },
  { id: 'teacher-6', src: '/hero/teacher-6.webp', alt: 'A teacher explaining with a hand gesture' },
];

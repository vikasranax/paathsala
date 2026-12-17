export type HeroScene = { id: string; src: string; alt: string };

// How often the teacher changes, in hours.
export const SCENE_HOURS = 3;

// One line per teacher image saved in public/hero. Images that are missing are skipped.
export const heroScenes: HeroScene[] = [
  { id: 'teacher-1', src: '/hero/teacher-1.webp', alt: 'An illustrated teacher with long blonde hair and a Paathsala badge' },
  { id: 'teacher-2', src: '/hero/teacher-2.webp', alt: 'An illustrated teacher with long dark hair and a Paathsala badge' },
  { id: 'teacher-3', src: '/hero/teacher-3.webp', alt: 'An illustrated teacher with braids, arms crossed, wearing a Paathsala badge' },
  { id: 'teacher-4', src: '/hero/teacher-4.webp', alt: 'An illustrated teacher with wavy hair, arms crossed, wearing a Paathsala badge' },
  { id: 'teacher-5', src: '/hero/teacher-5.webp', alt: 'An illustrated teacher in a brown headscarf, arms crossed, wearing a Paathsala badge' },
];

import type { Metadata } from 'next';
import ClassroomHero from '@/components/ClassroomHero';

export const metadata: Metadata = { title: 'Hero preview', robots: { index: false, follow: false } };

export default function HeroPreviewPage() {
  return (
    <main>
      <ClassroomHero />
    </main>
  );
}

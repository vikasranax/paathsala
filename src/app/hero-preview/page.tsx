import type { Metadata } from 'next';
import ClassroomHero from '@/components/ClassroomHero';
import { questionsByExam, getQuestions } from '@/data/questions';
import { galleryItems } from '@/data/gallery';

export const metadata: Metadata = { title: 'Hero preview', robots: { index: false, follow: false } };

// Real numbers are counted here, on the server, so the home page does not carry all the content.
function heroStats() {
  const examIds = Object.keys(questionsByExam);
  const seen = new Set<string>();
  for (const id of examIds) for (const q of getQuestions(id)) seen.add(q.text);
  return { exams: examIds.length, questions: seen.size, pictures: galleryItems.length };
}

export default function HeroPreviewPage() {
  return (
    <main>
      <ClassroomHero stats={heroStats()} />
    </main>
  );
}

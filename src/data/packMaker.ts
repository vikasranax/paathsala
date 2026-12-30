import type { ContentPack } from './contentPacks';
import type { TopicKey } from './topics';
import { pts } from './packHelpers';

// Each question is 'question|correct|wrong|wrong|wrong'. Options are moved to spread the answers.
export type TopicSet = [key: TopicKey, title: string, points: string[], questions: string[]];

export function makePack(slug: string, topicByExam: Record<string, string>, sets: TopicSet[]): ContentPack {
  const pack: ContentPack = { topicByExam, questions: [], flashcards: [], notes: [], tags: { questions: {}, flashcards: {}, notes: {} } };
  sets.forEach(([key, title, points, list], s) => {
    list.forEach((line, i) => {
      const [text, correct, ...options] = line.split('|');
      const correctIndex = (s + i * 3 + 1) % 4;
      options.splice(correctIndex, 0, correct);
      const id = `${slug}-${s}-${i}`;
      pack.questions.push({ id, text, options, correctIndex });
      pack.tags!.questions[id] = [key];
    });
    const fc = `${slug}-fc-${s}`;
    const note = `${slug}-note-${s}`;
    pack.flashcards.push({ id: fc, front: title, back: points.join(' ') });
    pack.notes.push({ id: note, title, sections: [{ heading: 'Key points', body: pts(points) }] });
    pack.tags!.flashcards[fc] = [key];
    pack.tags!.notes[note] = [key];
  });
  return pack;
}

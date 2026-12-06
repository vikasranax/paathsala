import { describe, it, expect } from 'vitest';
import { heroStats } from '../heroStats';
import { exams } from '../exams';
import { questionsByExam, getQuestions } from '../questions';
import { galleryItems } from '../gallery';

describe('heroStats', () => {
  it('never claims more than the app really has', () => {
    const seen = new Set<string>();
    for (const id of Object.keys(questionsByExam)) for (const q of getQuestions(id)) seen.add(q.text);
    expect(heroStats.exams).toBe(exams.length);
    expect(heroStats.questions).toBeLessThanOrEqual(seen.size);
    expect(heroStats.pictures).toBe(galleryItems.length);
  });
});

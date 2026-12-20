import { describe, expect, it } from 'vitest';
import { arenaTopics } from '../arenaQuestions';
import { arenaPoolSize, getArenaPoolQuestions } from '../arenaPool';
import { arenaQuestionBank } from '../arenaQuestions';

describe('arena question pool', () => {
  it('gives every topic valid, unique questions', () => {
    for (const topic of arenaTopics) {
      const qs = getArenaPoolQuestions(topic, 10);
      expect(qs.length, topic).toBeGreaterThan(0);
      expect(new Set(qs.map((q) => q.text)).size, topic).toBe(qs.length);
      for (const q of qs) {
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(4);
      }
    }
  });

  it('is much bigger than the old ten questions per topic, except current affairs', () => {
    for (const topic of arenaTopics) {
      if (topic === 'current-affairs') continue;
      expect(arenaPoolSize(topic), topic).toBeGreaterThanOrEqual(30);
    }
  });

  it('keeps the right answer when the options are shuffled', () => {
    const original = arenaQuestionBank.maths;
    const key = new Map(original.map((q) => [q.text, q.options[q.correctIndex]]));
    for (let round = 0; round < 40; round++) {
      for (const q of getArenaPoolQuestions('maths', 10)) {
        const expected = key.get(q.text);
        if (expected) expect(q.options[q.correctIndex]).toBe(expected);
      }
    }
  });

  it('mixes subjects in general studies', () => {
    const sizes = new Set<string>();
    for (let round = 0; round < 10; round++) getArenaPoolQuestions('gs', 10).forEach((q) => sizes.add(q.id));
    expect(sizes.size).toBeGreaterThan(30);
  });
});

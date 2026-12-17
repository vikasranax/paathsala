import { describe, it, expect } from 'vitest';
import { fiftyFifty, nudgeFor, nudges } from '../hints';

describe('hints', () => {
  it('every nudge has English and Hindi text', () => {
    for (const [key, n] of Object.entries(nudges)) {
      expect(n.en.length, key).toBeGreaterThan(10);
      expect(n.hi.length, key).toBeGreaterThan(10);
    }
  });

  it('unknown and aliased subjects still get a nudge', () => {
    expect(nudgeFor('physics', 'en')).toBe(nudges.science.en);
    expect(nudgeFor('something-new', 'hi')).toBe(nudges.default.hi);
  });

  it('50-50 hides exactly two wrong options and never the right one', () => {
    for (let correct = 0; correct < 4; correct++) {
      for (let seed = 0; seed < 12; seed++) {
        const hidden = fiftyFifty(correct, 4, seed);
        expect(hidden).toHaveLength(2);
        expect(new Set(hidden).size).toBe(2);
        expect(hidden).not.toContain(correct);
      }
    }
  });

  it('50-50 does nothing when there are too few options', () => {
    expect(fiftyFifty(0, 2, 3)).toEqual([]);
  });
});

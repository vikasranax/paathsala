import { describe, expect, it } from 'vitest';
import { elements } from '@/data/periodicTable';

describe('periodic table', () => {
  it('has 118 elements, each in its own cell', () => {
    expect(elements).toHaveLength(118);
    expect(new Set(elements.map((e) => `${e.row}-${e.col}`)).size).toBe(118);
    expect(elements.every((e) => e.col >= 1 && e.col <= 18 && e.name)).toBe(true);
  });

  it('places well-known elements correctly', () => {
    const at = (s: string) => elements.find((e) => e.symbol === s)!;
    expect(at('Fe')).toMatchObject({ z: 26, period: 4, group: 8, block: 'd' });
    expect(at('Cl')).toMatchObject({ z: 17, period: 3, group: 17 });
    expect(at('Au')).toMatchObject({ z: 79, group: 11 });
    expect(at('U')).toMatchObject({ z: 92, block: 'f' });
  });
});

import { describe, expect, it } from 'vitest';
import { fieldDirection, projectile } from '@/lib/physicsSim';

describe('physics lab', () => {
  it('computes projectile values', () => {
    expect(projectile(20, 45).range).toBeCloseTo(400 / 9.8);
    expect(projectile(20, 30).range).toBeCloseTo(projectile(20, 60).range);
  });

  it('points the field from positive to negative', () => {
    expect(fieldDirection([0, 0, 0], [{ x: -1, q: 1 }, { x: 1, q: -1 }])[0]).toBeCloseTo(1);
  });
});

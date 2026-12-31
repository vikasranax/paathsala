import { describe, expect, it } from 'vitest';
import { freeCharacterIds, matchFighters } from '@/data/characters';

describe('arena fighters', () => {
  it('both robots are free', () => {
    expect(freeCharacterIds).toEqual(['robot', 'red']);
  });

  it('shows both real characters when they differ', () => {
    expect(matchFighters({ p1: 'yellow', p2: 'fan' }, 'p1')).toEqual({ left: 'yellow', right: 'fan', note: '' });
  });

  it('shows the opponent as Nova Bot when both picked the same', () => {
    expect(matchFighters({ p1: 'white', p2: 'white' }, 'p1')).toMatchObject({ left: 'white', right: 'robot' });
    expect(matchFighters({ p1: 'robot', p2: 'robot' }, 'p1')).toMatchObject({ left: 'robot', right: 'red' });
    expect(matchFighters({ p1: 'white', p2: 'white' }, 'p2')).toMatchObject({ left: 'robot', right: 'white' });
  });
});

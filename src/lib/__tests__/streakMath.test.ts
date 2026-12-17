import { describe, it, expect } from 'vitest';
import { daysBetween, lastDays, nextStreak, streakToShow, todayIST } from '../streakMath';

describe('streak math', () => {
  it('uses Indian time for the day, even when UTC is still the day before', () => {
    // 20:00 UTC on 5 Dec is 01:30 IST on 6 Dec
    expect(todayIST(new Date('2026-12-05T20:00:00Z'))).toBe('2026-12-06');
    expect(todayIST(new Date('2026-12-05T10:00:00Z'))).toBe('2026-12-05');
  });

  it('counts days between dates', () => {
    expect(daysBetween('2026-12-05', '2026-12-06')).toBe(1);
    expect(daysBetween('2026-11-30', '2026-12-01')).toBe(1);
    expect(daysBetween('2026-12-01', '2026-12-04')).toBe(3);
  });

  it('starts, continues and resets the streak', () => {
    expect(nextStreak(null, 0, '2026-12-06')).toBe(1);
    expect(nextStreak('2026-12-05', 4, '2026-12-06')).toBe(5);
    expect(nextStreak('2026-12-06', 5, '2026-12-06')).toBe(5);
    expect(nextStreak('2026-12-03', 9, '2026-12-06')).toBe(1);
    expect(nextStreak('2026-12-05', 0, '2026-12-06')).toBe(1);
  });

  it('shows a broken streak as zero', () => {
    const now = new Date('2026-12-06T08:00:00Z'); // 6 Dec in India
    expect(streakToShow('2026-12-06', 3, now)).toBe(3);
    expect(streakToShow('2026-12-05', 3, now)).toBe(3);
    expect(streakToShow('2026-12-04', 3, now)).toBe(0);
    expect(streakToShow(null, 3, now)).toBe(0);
  });

  it('lists the last days ending today, across month and year ends', () => {
    expect(lastDays('2026-12-06', 3)).toEqual(['2026-12-04', '2026-12-05', '2026-12-06']);
    expect(lastDays('2027-01-02', 4)).toEqual(['2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02']);
    expect(lastDays('2026-12-06', 360)).toHaveLength(360);
  });
});

// Study days follow Indian time, so a student working at 1 am IST gets the right day.
export function todayIST(now: Date = new Date()): string {
  return now.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }); // YYYY-MM-DD
}

export function daysBetween(a: string, b: string): number {
  return Math.round((new Date(b).getTime() - new Date(a).getTime()) / (1000 * 60 * 60 * 24));
}

// The streak after finishing something today.
export function nextStreak(last: string | null, current: number, today: string): number {
  if (last === today) return current;
  if (!last) return 1;
  return daysBetween(last, today) === 1 ? current + 1 : 1;
}

// The streak to show right now: it is already broken if yesterday was missed.
export function streakToShow(last: string | null, current: number, now: Date = new Date()): number {
  if (!last) return 0;
  if (last === todayIST(now)) return current;
  return last === todayIST(new Date(now.getTime() - 24 * 60 * 60 * 1000)) ? current : 0;
}

// The last `count` study days ending on todayKey, oldest first, as YYYY-MM-DD.
export function lastDays(todayKey: string, count: number): string[] {
  const end = new Date(`${todayKey}T00:00:00Z`).getTime();
  return Array.from({ length: count }, (_, i) => new Date(end - (count - 1 - i) * 86400000).toISOString().slice(0, 10));
}

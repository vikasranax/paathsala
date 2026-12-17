'use client';

import { useEffect, useRef } from 'react';
import { lastDays, todayIST } from '@/lib/streakMath';
import { useLanguage } from '@/lib/LanguageContext';

const TOTAL_DAYS = 360;

type Day = { date: string; done: boolean; isFirstOfMonth: boolean; month: string; weekday: number };

export default function StreakHeatmap({ completedDates }: { completedDates: string[] }) {
  const { t, locale } = useLanguage();
  const scroller = useRef<HTMLDivElement>(null);
  const tag = locale === 'hi' ? 'hi-IN' : 'en-IN';
  const dateSet = new Set(completedDates);
  const monthName = new Intl.DateTimeFormat(tag, { month: 'short', timeZone: 'UTC' });
  const weekdayName = new Intl.DateTimeFormat(tag, { weekday: 'short', timeZone: 'UTC' });

  // Days are worked out in Indian time, the same as the server, so a cell is never a day off.
  const days: Day[] = lastDays(todayIST(), TOTAL_DAYS).map((iso) => {
    const d = new Date(`${iso}T00:00:00Z`);
    return { date: iso, done: dateSet.has(iso), isFirstOfMonth: d.getUTCDate() === 1, month: monthName.format(d), weekday: d.getUTCDay() };
  });

  const leadingEmpty = days[0].weekday;
  const padded = [...Array(leadingEmpty).fill(null), ...days];

  const weeks: (Day | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }

  // 7 January 2024 was a Sunday, so row 1 is Monday, 3 is Wednesday and 5 is Friday.
  const rowLabel = (row: number) => (row === 1 || row === 3 || row === 5 ? weekdayName.format(new Date(Date.UTC(2024, 0, 7 + row))) : '');

  // Open scrolled to today, so the newest days are the ones in view.
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);

  return (
    <>
      <div
        ref={scroller}
        style={{
          overflowX: 'auto',
          border: '1px solid var(--border)',
          borderRadius: '10px',
          padding: '16px',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
        className="hide-scrollbar"
      >
        <div style={{ display: 'flex' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', marginRight: '8px', paddingTop: '18px' }}>
            {[0, 1, 2, 3, 4, 5, 6].map((row) => (
              <div key={row} style={{ height: '11px', fontSize: '10px', color: 'var(--text-muted)', lineHeight: '11px', whiteSpace: 'nowrap' }}>
                {rowLabel(row)}
              </div>
            ))}
          </div>

          <div>
            <div style={{ display: 'flex', gap: '3px', marginBottom: '4px' }}>
              {weeks.map((week, wi) => {
                const monthStart = week.find((d) => d && d.isFirstOfMonth);
                return (
                  <div key={wi} style={{ width: '11px', fontSize: '10px', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'visible' }}>
                    {monthStart ? monthStart.month : ''}
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'flex', gap: '3px' }}>
              {weeks.map((week, wi) => (
                <div key={wi} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  {week.map((day, di) =>
                    day ? (
                      <div
                        key={day.date}
                        title={`${day.date}${day.done ? ` — ${t('heatDone')}` : ''}`}
                        style={{
                          width: '11px',
                          height: '11px',
                          borderRadius: '2px',
                          background: day.done ? 'var(--marigold)' : 'var(--border)',
                        }}
                      />
                    ) : (
                      <div key={`empty-${wi}-${di}`} style={{ width: '11px', height: '11px' }} />
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '6px', marginTop: '10px' }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: 'var(--border)' }} />
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{t('heatNotDone')}</span>
          <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: 'var(--marigold)', marginLeft: '10px' }} />
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{t('heatDone')}</span>
        </div>
      </div>

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </>
  );
}

'use client';

import { useState } from 'react';
import ClassroomHero from '@/components/ClassroomHero';
import ExamSelector from '@/components/ExamSelector';
import { getUpcomingDeadlines } from '@/data/deadlines';
import { exams } from '@/data/exams';
import Link from 'next/link';
import { Swords } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { useTr } from '@/lib/useTr';

export default function Home() {
  const { t } = useLanguage();
  const tr = useTr();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const upcoming = getUpcomingDeadlines(selectedIds);

  return (
    <main className="home-main">
      <ClassroomHero startHref="#exams" />

      <section id="exams" style={{ padding: 'clamp(24px, 6vw, 64px) clamp(20px, 5vw, 48px)', scrollMarginTop: '16px' }}>
        <ExamSelector onChange={setSelectedIds} />
      </section>

      {selectedIds.length > 0 && (
        <section style={{ padding: `0 clamp(20px, 5vw, 48px) 40px` }}>
          <h2 className="font-display text-xl mb-3" style={{ color: 'var(--indigo)' }}>
            {t('upcomingDeadlines')}
          </h2>
          {upcoming.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>{t('noDeadlines')}</p>
          ) : (
            <div className="flex flex-col gap-2">
              {upcoming.map((d, i) => {
                const exam = exams.find((e) => e.id === d.examId);
                return (
                  <div key={i} style={{ border: '1px solid var(--border)', background: 'var(--surface)', padding: '12px 16px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
                    <span style={{ fontSize: '14px', color: 'var(--ink)' }}>
                      {exam ? tr(exam.name) : ''} — {d.label}
                    </span>
                    <span style={{ fontSize: '13px', color: 'var(--kumkum)' }}>
                      {new Date(d.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      <section style={{ padding: `0 clamp(20px, 5vw, 48px) 64px` }}>
        <Link
          href="/arena"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            border: '1px solid var(--hero-border)',
            background: 'var(--hero-bg)',
            padding: '24px',
            textDecoration: 'none',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <Swords size={28} color="var(--marigold)" />
            <div>
              <p className="font-display" style={{ fontSize: '18px', color: 'var(--hero-text)' }}>{t('arenaTitle')}</p>
              <p style={{ fontSize: '13px', color: 'var(--hero-text)', opacity: 0.8 }}>{t('arenaText')}</p>
            </div>
          </div>
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--marigold)' }}>{t('playNow')} →</span>
        </Link>
      </section>
    </main>
  );
}

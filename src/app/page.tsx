'use client';

import { useState } from 'react';
import ClassroomHero from '@/components/ClassroomHero';
import ExamSelector from '@/components/ExamSelector';
import Footer from '@/components/Footer';
import HomePlay from '@/components/HomePlay';
import TodayStrip from '@/components/TodayStrip';
import { getUpcomingDeadlines } from '@/data/deadlines';
import { exams } from '@/data/exams';
import { useLanguage } from '@/lib/LanguageContext';
import { useTr } from '@/lib/useTr';

export default function Home() {
  const { t } = useLanguage();
  const tr = useTr();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const upcoming = getUpcomingDeadlines(selectedIds);

  return (
    <>
      <main className="home-main">
        <ClassroomHero startHref="#exams" />

        <div style={{ maxWidth: '1180px', margin: '0 auto', padding: 'clamp(20px, 4vw, 40px) clamp(16px, 4vw, 36px) 64px' }}>
          <TodayStrip examId={selectedIds[0] ?? 'upsc-cse'} />

          <section id="exams" style={{ marginTop: 'clamp(28px, 5vw, 48px)', scrollMarginTop: '16px' }}>
            <ExamSelector onChange={setSelectedIds} />
            <HomePlay />
          </section>

          {upcoming.length > 0 && (
            <section>
              <h2 className="font-display" style={{ fontSize: '21px', color: 'var(--indigo)', marginBottom: '14px' }}>
                {t('upcomingDeadlines')}
              </h2>
              <div className="flex flex-col gap-2">
                {upcoming.map((d, i) => {
                  const exam = exams.find((e) => e.id === d.examId);
                  return (
                    <div key={i} style={{ border: '1px solid var(--border)', borderRadius: '12px', background: 'var(--surface)', padding: '12px 16px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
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
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

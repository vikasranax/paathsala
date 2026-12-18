'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { useParams } from 'next/navigation';
import { Lock } from 'lucide-react';
import { exams } from '@/data/exams';
import { loadChosenExams, saveChosenExams } from '@/lib/chosenExams';
import type { ChosenExams } from '@/lib/chosenExams';
import { useLanguage } from '@/lib/LanguageContext';
import { useTr } from '@/lib/useTr';

// Every page inside an exam opens only after the student has added that exam.
export default function ExamGate({ children }: { children: ReactNode }) {
  const { examId } = useParams<{ examId: string }>();
  const { t } = useLanguage();
  const tr = useTr();
  const exam = exams.find((e) => e.id === examId);
  const [chosen, setChosen] = useState<ChosenExams | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let alive = true;
    loadChosenExams().then((result) => {
      if (alive) setChosen(result);
    });
    return () => {
      alive = false;
    };
  }, []);

  // An unknown exam id: the page itself shows "exam not found".
  if (!exam) return <>{children}</>;

  if (!chosen) return <main aria-busy="true" style={{ minHeight: '60vh' }} />;

  if (chosen.ids.includes(examId)) return <>{children}</>;

  async function addAndOpen() {
    if (!chosen) return;
    setSaving(true);
    const ids = [...chosen.ids, examId];
    await saveChosenExams(ids, chosen.userId);
    setChosen({ ...chosen, ids });
    setSaving(false);
  }

  return (
    <main style={{ maxWidth: '520px', margin: '0 auto', padding: '64px 20px', textAlign: 'center' }}>
      <div style={{ border: '1px solid var(--border)', borderRadius: '14px', background: 'var(--surface)', padding: '32px 24px' }}>
        <Lock size={28} color="var(--marigold)" aria-hidden="true" style={{ display: 'block', margin: '0 auto' }} />
        <h1 className="font-display" style={{ fontSize: '22px', color: 'var(--indigo)', margin: '14px 0 8px' }}>
          {tr(exam.name)}
        </h1>
        <p style={{ fontSize: '14.5px', lineHeight: 1.6, color: 'var(--text-muted)', margin: '0 0 22px' }}>
          {t('examNotAdded', { name: tr(exam.name) })}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
          <button
            onClick={addAndOpen}
            disabled={saving}
            style={{ padding: '10px 18px', fontSize: '14px', fontWeight: 600, borderRadius: '999px', border: '1px solid var(--marigold)', background: 'var(--marigold)', color: 'var(--ink)', cursor: saving ? 'wait' : 'pointer' }}
          >
            {t('addAndOpen')}
          </button>
          <Link href="/" style={{ padding: '10px 18px', fontSize: '14px', fontWeight: 600, borderRadius: '999px', border: '1px solid var(--border)', color: 'var(--indigo)', textDecoration: 'none' }}>
            {t('backToExams')}
          </Link>
        </div>
      </div>
    </main>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getQuestions } from '@/data/questions';
import { supabase } from '@/lib/supabase';
import { completeToday } from '@/lib/streak';
import Link from 'next/link';
import { useLeaveConfirm } from '@/lib/useLeaveConfirm';
import { incrementStat } from '@/lib/incrementStat';
import { getDailySubset } from '@/lib/dailySubset';
import { useLanguage } from '@/lib/LanguageContext';
import HintBuddy from '@/components/HintBuddy';
import { fiftyFifty } from '@/data/hints';

export default function QuizPage() {
  const params = useParams<{ examId: string }>();
  const allQuestions = getQuestions(params.examId);
  const questions = getDailySubset(allQuestions, 10, params.examId);

  const [userId, setUserId] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [streakSaved, setStreakSaved] = useState(true);
  const [nudge, setNudge] = useState(false);
  const [fifty, setFifty] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);
  const { t } = useLanguage();

  useLeaveConfirm(!finished && selected === null && index > 0);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUserId(session?.user.id ?? null);
    });
  }, []);

  if (questions.length === 0) {
    return <main className="home-main" style={{ padding: '48px' }}>{t('quizNone')}</main>;
  }

  const current = questions[index];
  const hidden = fifty ? fiftyFifty(current.correctIndex, current.options.length, index + current.text.length) : [];

  function handleSelect(optionIndex: number) {
    if (selected !== null || hidden.includes(optionIndex)) return;
    setSelected(optionIndex);
    if (optionIndex === current.correctIndex) setScore((s) => s + 1);
  }

  async function handleNext() {
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1);
      setSelected(null);
      setNudge(false);
      setFifty(false);
    } else {
      if (userId) {
        setStreakSaved(Boolean(await completeToday(userId)));
        await incrementStat(userId, 'total_quizzes_completed');
      }
      setFinished(true);
    }
  }

  if (finished) {
    return (
      <main className="home-main" style={{ padding: 'clamp(20px, 5vw, 48px)', maxWidth: '520px', margin: '0 auto' }}>
        <h1 className="font-display text-2xl mb-2" style={{ color: 'var(--indigo)' }}>
          {t('quizComplete')}
        </h1>
        <p style={{ fontSize: '18px', color: 'var(--ink)' }}>{t('quizScore', { score, total: questions.length })}</p>
        {hintsUsed > 0 && <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', marginTop: '6px' }}>{t('hintsUsed', { count: hintsUsed })}</p>}
        {userId ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '12px' }}>
            {streakSaved ? t('streakSaved') : t('streakNotSaved')}
          </p>
        ) : (
          <div style={{ border: '1px solid var(--marigold)', borderRadius: '12px', background: 'var(--surface)', padding: '14px 16px', marginTop: '16px' }}>
            <p style={{ color: 'var(--ink)', fontSize: '14px', marginBottom: '8px' }}>{t('quizNotSaved')}</p>
            <Link href="/login" style={{ fontSize: '13px', color: 'var(--indigo)', fontWeight: 600, textDecoration: 'underline' }}>
              {t('login')}
            </Link>
          </div>
        )}
      </main>
    );
  }

  return (
    <main className="home-main" style={{ padding: 'clamp(20px, 5vw, 48px)', maxWidth: '620px', margin: '0 auto' }}>
      <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginBottom: '8px' }}>
        {t('quizQuestionOf', { current: index + 1, total: questions.length })}
      </p>
      <h1 className="font-display text-xl mb-6" style={{ color: 'var(--indigo)' }}>
        {current.text}
      </h1>

      <div className="flex flex-col gap-2">
        {current.options.map((option, i) => {
          const isCorrect = selected !== null && i === current.correctIndex;
          const isWrongPick = selected === i && i !== current.correctIndex;
          const isHidden = hidden.includes(i);
          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              disabled={isHidden}
              style={{
                padding: '12px 16px',
                textAlign: 'left',
                border: '1px solid var(--border)',
                borderRadius: '10px',
                background: isCorrect ? 'var(--feedback-correct-bg)' : isWrongPick ? 'var(--feedback-wrong-bg)' : 'var(--paper)',
                color: 'var(--ink)',
                cursor: selected === null && !isHidden ? 'pointer' : 'default',
                opacity: isHidden ? 0.35 : 1,
                textDecoration: isHidden ? 'line-through' : 'none',
              }}
            >
              {option}
            </button>
          );
        })}
      </div>

      <HintBuddy
        index={index}
        topicId={current.topicId}
        answered={selected !== null}
        correct={selected === current.correctIndex}
        explanation={current.explanation}
        nudgeShown={nudge}
        fiftyUsed={fifty}
        canFifty={current.options.length >= 4}
        onNudge={() => {
          setNudge(true);
          setHintsUsed((n) => n + 1);
        }}
        onFifty={() => {
          setFifty(true);
          setHintsUsed((n) => n + 1);
        }}
      />

      {selected !== null && (
        <button
          onClick={handleNext}
          style={{ marginTop: '20px', padding: '10px 22px', background: 'var(--marigold)', color: 'var(--ink)', border: 'none', borderRadius: '999px', fontWeight: 600 }}
        >
          {index + 1 < questions.length ? t('quizNext') : t('quizFinish')}
        </button>
      )}
    </main>
  );
}

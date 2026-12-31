'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getQuestions } from '@/data/questions';
import { getMockTest } from '@/data/mockTests';
import { saveAttempt, TopicResult } from '@/lib/mockAttempts';
import { supabase } from '@/lib/supabase';
import { completeToday } from '@/lib/streak';
import LoginGate from '@/components/LoginGate';
import ExamRunner from '@/components/ExamRunner';
import { useLeaveConfirm } from '@/lib/useLeaveConfirm';
import { incrementStat } from '@/lib/incrementStat';
import { scoreMockTest } from '@/lib/scoreMockTest';
import { useLanguage } from '@/lib/LanguageContext';
import { getDailySubset } from '@/lib/dailySubset';

export default function MockTestPage() {
  return (
    <LoginGate message="Mock tests are available to logged-in students so your attempts and analytics are saved.">
      <MockTestContent />
    </LoginGate>
  );
}

function MockTestContent() {
  const params = useParams<{ examId: string; mockId: string }>();
  const { examId, mockId } = params;

  const mock = getMockTest(examId, mockId);
  const questions = getDailySubset(getQuestions(examId), 25, `${examId}-${mockId}`);

  const [userId, setUserId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState((mock?.durationMins ?? 0) * 60);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<{ score: number; breakdown: TopicResult[] } | null>(null);
  const { t } = useLanguage();

  useLeaveConfirm(!submitted && Object.keys(answers).length > 0);

 async function handleSubmit() {
  const answeredQuestions = questions.map((q) => ({
    topicId: q.topicId,
    correctIndex: q.correctIndex,
    pickedIndex: answers[q.id],
  }));

  const { score, breakdown } = scoreMockTest(answeredQuestions, mock!.negativeMarking);

  setResult({ score, breakdown });
  setSubmitted(true);
  saveAttempt(examId, mockId, {
    score,
    totalQuestions: questions.length,
    topicBreakdown: breakdown,
    completedAt: new Date().toISOString(),
  });
  if (userId) {
  await completeToday(userId);
  await incrementStat(userId, 'total_mocks_completed');
}
}

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUserId(session?.user.id ?? null);
    });
  }, []);

  useEffect(() => {
    if (submitted) return;
    const end = Date.now() + (mock?.durationMins ?? 0) * 60_000;
    const timer = setInterval(() => setSecondsLeft(Math.max(0, Math.ceil((end - Date.now()) / 1000))), 500);
    return () => clearInterval(timer);
  }, [submitted, mock?.durationMins]);

  useEffect(() => {
  if (secondsLeft !== 0 || submitted) return;
  const timeout = setTimeout(() => handleSubmit(), 0);
  return () => clearTimeout(timeout);
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [secondsLeft]);

  if (!mock) return <main style={{ padding: '48px' }}>Mock test not found.</main>;
  if (questions.length === 0) return <main style={{ padding: '48px' }}>No questions available yet.</main>;

  function selectAnswer(questionId: string, optionIndex: number) {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  }

  if (submitted && result) {
    return (
      <main style={{ padding: '48px', maxWidth: '560px' }}>
        <h1 className="font-display text-2xl mb-2" style={{ color: 'var(--indigo)' }}>
  {t('mockComplete')}
</h1>
<p style={{ fontSize: '18px', marginBottom: '24px' }}>
  {t('mockScore')}: {result.score.toFixed(1)} / {questions.length}
</p>

<h2 className="font-display text-lg mb-3" style={{ color: 'var(--indigo)' }}>
  {t('mockTopicBreakdown')}
</h2>
        {result.breakdown.map((t) => {
          const total = t.correct + t.wrong + t.skipped;
          const pct = total ? Math.round((t.correct / total) * 100) : 0;
          return (
            <div key={t.topicId} style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px' }}>
                <span>{t.topicId}</span>
                <span>{pct}% correct</span>
              </div>
              <div style={{ background: 'var(--border)', height: '8px' }}>
                <div style={{ background: pct >= 50 ? 'var(--leaf)' : 'var(--kumkum)', width: `${pct}%`, height: '100%' }} />
              </div>
            </div>
          );
        })}

        <h2 className="font-display text-lg mb-3" style={{ color: 'var(--indigo)', marginTop: '28px' }}>
          Review your answers
        </h2>
        {questions.map((q, i) => {
          const picked: number | undefined = answers[q.id];
          const wasCorrect = picked === q.correctIndex;
          const skipped = picked === undefined;
          return (
            <div key={q.id} style={{ border: '1px solid var(--border)', padding: '12px 14px', marginBottom: '10px' }}>
              <p style={{ fontSize: '13.5px', color: 'var(--ink)', marginBottom: '6px', lineHeight: 1.5 }}>
                <span style={{ fontWeight: 700, color: skipped ? 'var(--text-muted)' : wasCorrect ? 'var(--leaf)' : 'var(--kumkum)' }}>
                  {skipped ? 'Skipped' : wasCorrect ? 'Correct' : 'Wrong'}
                </span>
                {' — '}{i + 1}. {q.text}
              </p>
              <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginBottom: '0' }}>
                Correct answer: {q.options[q.correctIndex]}
              </p>
              {picked !== undefined && !wasCorrect && (
                <p style={{ fontSize: '12.5px', color: 'var(--kumkum)', marginTop: '4px' }}>
                  Your answer: {q.options[picked]}
                </p>
              )}
              {q.explanation && (
                <div style={{ marginTop: '8px', padding: '10px 12px', background: 'var(--surface)', borderLeft: '3px solid var(--marigold)' }}>
                  <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.5px', color: 'var(--indigo)', marginBottom: '2px' }}>EXPLANATION</p>
                  <p style={{ fontSize: '12.5px', color: 'var(--ink)', lineHeight: 1.5 }}>{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </main>
    );
  }

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  return (
    <ExamRunner
      title={mock.name}
      time={`${minutes}:${seconds.toString().padStart(2, '0')}`}
      lowTime={secondsLeft <= 60}
      questions={questions}
      answers={answers}
      onSelect={selectAnswer}
      onClear={(id) =>
        setAnswers((prev) => {
          const next = { ...prev };
          delete next[id];
          return next;
        })
      }
      onSubmit={handleSubmit}
      submitLabel={t('mockSubmit')}
    />
  );
}

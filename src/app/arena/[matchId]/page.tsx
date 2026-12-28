'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { joinMatch, submitAnswer, forfeitMatch, timeoutMatch, type ArenaMatchRow } from '@/lib/arena';
import TugOfWarVisual from '@/components/TugOfWarVisual';
import { useMatchFighters } from '@/lib/useMatchFighters';
import { Copy } from 'lucide-react';

type LastAnswer = {
  picked: number;
  correctIndex: number;
  correct: boolean;
  explanation: string | null;
} | null;

export default function ArenaMatchPage() {
  const params = useParams<{ matchId: string }>();
  const [userId, setUserId] = useState<string | null>(null);
  const [match, setMatch] = useState<ArenaMatchRow | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [lastAnswer, setLastAnswer] = useState<LastAnswer>(null);
  const [answeredIndices, setAnsweredIndices] = useState<Set<number>>(new Set());
  const [finishedAllQuestions, setFinishedAllQuestions] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [answerError, setAnswerError] = useState('');
  const [loading, setLoading] = useState(true);
  const fighters = useMatchFighters(params.matchId, match?.player2_id, userId, match?.player1_id);

  useEffect(() => {
    async function init() {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) setUserId(session.user.id);

      // Match rows are safe to read directly: they no longer contain correct answers.
      const { data } = await supabase.from('arena_matches').select('*').eq('id', params.matchId).single();
      const row = (data as ArenaMatchRow) ?? null;
      setMatch(row);

      // After a refresh, carry on from the first question this player has not answered.
      if (row && session) {
        const mine = (session.user.id === row.player1_id ? row.p1_answered : row.p2_answered) ?? [];
        const answered = new Set<number>(mine);
        setAnsweredIndices(answered);
        const next = row.questions.findIndex((_, i) => !answered.has(i));
        if (next === -1) {
          if (answered.size > 0) setFinishedAllQuestions(true);
        } else {
          setQuestionIndex(next);
        }
      }
      setLoading(false);
    }
    init();

    const channel = supabase
      .channel(`arena-${params.matchId}`)
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'arena_matches', filter: `id=eq.${params.matchId}` },
        (payload) => {
          setMatch(payload.new as ArenaMatchRow);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [params.matchId]);

  useEffect(() => {
    if (!match || match.status !== 'in_progress' || !match.started_at) return;

    function tick() {
      const elapsed = (Date.now() - new Date(match!.started_at!).getTime()) / 1000;
      const remaining = Math.max(0, Math.round(match!.time_limit_seconds - elapsed));
      setTimeLeft(remaining);

      // Either player can ask the server to end the match; the server checks the clock itself.
      if (remaining === 0 && (userId === match!.player1_id || userId === match!.player2_id)) {
        timeoutMatch(match!.id);
      }
    }

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [match, userId]);

  async function handleJoin() {
    if (!match) return;
    const updated = await joinMatch(match.id);
    if (updated) setMatch(updated);
  }

  async function handleAnswer(optionIndex: number) {
    if (!match || !userId || selected !== null) return;
    if (answeredIndices.has(questionIndex)) return;

    setSelected(optionIndex);
    setAnsweredIndices((prev) => new Set(prev).add(questionIndex));

    // The server decides whether this answer is correct.
    const result = await submitAnswer(match.id, questionIndex, optionIndex);

    if (!result) {
      // Network or server failure: let the student retry this question.
      setAnsweredIndices((prev) => {
        const next = new Set(prev);
        next.delete(questionIndex);
        return next;
      });
      setSelected(null);
      setAnswerError('Could not reach the server. Please try again.');
      return;
    }

    setAnswerError('');
    setLastAnswer({
      picked: optionIndex,
      correctIndex: result.correctIndex,
      correct: result.correct,
      explanation: result.explanation,
    });

    const isPlayer1 = userId === match.player1_id;
    setMatch((prev) =>
      prev
        ? {
            ...prev,
            player1_progress: isPlayer1 ? result.progress : prev.player1_progress,
            player2_progress: isPlayer1 ? prev.player2_progress : result.progress,
            status: result.finished ? 'finished' : prev.status,
            winner_id: result.finished ? userId : prev.winner_id,
          }
        : prev
    );

    setTimeout(() => {
      setSelected(null);
      setLastAnswer(null);
      const isLastQuestion = questionIndex === match.questions.length - 1;
      if (isLastQuestion) {
        setFinishedAllQuestions(true);
      } else {
        setQuestionIndex((i) => i + 1);
      }
    }, 1100);
  }

  async function handleForfeit() {
    if (!match) return;
    const confirmed = window.confirm('Leave this match? Your opponent will be declared the winner.');
    if (!confirmed) return;

    await forfeitMatch(match.id);
  }

  if (loading) return <main style={{ padding: '48px' }}>Loading...</main>;

  if (!match) {
    return (
      <main style={{ padding: 'clamp(20px, 5vw, 48px)', maxWidth: '480px' }}>
        <h1 className="font-display text-xl mb-4" style={{ color: 'var(--indigo)' }}>Match not found</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '16px' }}>
          This match does not exist or has been removed.
        </p>
        <Link href="/arena" style={{ display: 'inline-block', padding: '10px 18px', background: 'var(--marigold)', color: 'var(--ink)', textDecoration: 'none', fontWeight: 600 }}>
          Back to Arena
        </Link>
      </main>
    );
  }

  if (!userId) {
    return (
      <main style={{ padding: 'clamp(20px, 5vw, 48px)', maxWidth: '480px' }}>
        <h1 className="font-display text-xl mb-4" style={{ color: 'var(--indigo)' }}>Log in to join this challenge</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '16px' }}>
          Arena matches are for logged-in students.
        </p>
        <Link href="/login" style={{ display: 'inline-block', padding: '10px 18px', background: 'var(--marigold)', color: 'var(--ink)', textDecoration: 'none', fontWeight: 600 }}>
          Go to login
        </Link>
      </main>
    );
  }

  const isPlayer1 = userId === match.player1_id;
  const isPlayer2 = userId === match.player2_id;
  const isSpectator = !isPlayer1 && !isPlayer2;

  if (match.status === 'waiting') {
    return (
      <main style={{ padding: 'clamp(20px, 5vw, 48px)', maxWidth: '480px' }}>
        <h1 className="font-display text-2xl mb-4" style={{ color: 'var(--indigo)' }}>
          Waiting for an opponent
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '12px' }}>
          Give this room code to a friend so they can join:
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
          <p className="font-display" style={{ fontSize: '36px', letterSpacing: '6px', color: 'var(--marigold)' }}>
            {match.room_code}
          </p>
          <button
            onClick={() => navigator.clipboard.writeText(match.room_code)}
            style={{ padding: '6px', background: 'none', border: '1px solid var(--border)', cursor: 'pointer', color: 'var(--indigo)' }}
            title="Copy code"
          >
            <Copy size={15} />
          </button>
        </div>
        {isSpectator && (
          <button
            onClick={handleJoin}
            style={{ padding: '10px 18px', background: 'var(--indigo)', color: 'var(--paper)', border: 'none' }}
          >
            Join this challenge
          </button>
        )}
      </main>
    );
  }

  if (match.status === 'finished') {
    const won = match.winner_id === userId;
    const isDraw = match.winner_id === null;
    return (
      <main style={{ padding: 'clamp(20px, 5vw, 48px)', maxWidth: '480px' }}>
        <h1 className="font-display text-2xl mb-4" style={{ color: 'var(--indigo)' }}>
          {isSpectator ? 'Match finished' : isDraw ? "Time's up. It's a draw" : won ? 'You won!' : 'Better luck next time'}
        </h1>
        <TugOfWarVisual {...fighters}
          player1Progress={match.player1_progress}
          player2Progress={match.player2_progress}
          totalQuestions={match.questions.length}
          player1Name={match.player1_name}
          player2Name={match.player2_name ?? 'Opponent'}
          player1Wrong={Math.max(0, (match.p1_answered?.length ?? 0) - match.player1_progress)}
          player2Wrong={Math.max(0, (match.p2_answered?.length ?? 0) - match.player2_progress)}
          winner={match.status === 'finished' ? (match.winner_id === match.player1_id ? 'p1' : match.winner_id === match.player2_id ? 'p2' : 'draw') : null}
        />
      </main>
    );
  }

  if (finishedAllQuestions && !isSpectator) {
    return (
      <main style={{ padding: 'clamp(20px, 5vw, 48px)', maxWidth: '480px' }}>
        <h1 className="font-display text-xl mb-4" style={{ color: 'var(--indigo)' }}>All questions answered</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '20px' }}>
          Waiting for your opponent to finish or for time to run out...
        </p>
        <TugOfWarVisual {...fighters}
          player1Progress={match.player1_progress}
          player2Progress={match.player2_progress}
          totalQuestions={match.questions.length}
          player1Name={match.player1_name}
          player2Name={match.player2_name ?? 'Opponent'}
          player1Wrong={Math.max(0, (match.p1_answered?.length ?? 0) - match.player1_progress)}
          player2Wrong={Math.max(0, (match.p2_answered?.length ?? 0) - match.player2_progress)}
          winner={match.status === 'finished' ? (match.winner_id === match.player1_id ? 'p1' : match.winner_id === match.player2_id ? 'p2' : 'draw') : null}
        />
      </main>
    );
  }

  const current = match.questions[questionIndex];
  const myProgress = isPlayer1 ? match.player1_progress : match.player2_progress;

  return (
    <main style={{ padding: 'clamp(20px, 5vw, 48px)', maxWidth: '640px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '4px' }}>
        <h1 className="font-display text-xl" style={{ color: 'var(--indigo)' }}>Challenge Arena: {match.topic}</h1>
        {timeLeft !== null && (
          <span className="font-display" style={{ fontSize: '18px', color: timeLeft <= 30 ? 'var(--kumkum)' : 'var(--indigo)' }}>
            {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
          </span>
        )}
      </div>

      {!isSpectator && (
        <button
          onClick={handleForfeit}
          style={{ fontSize: '12.5px', color: 'var(--kumkum)', background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer', marginBottom: '16px' }}
        >
          Leave match
        </button>
      )}

      <TugOfWarVisual {...fighters}
        player1Progress={match.player1_progress}
        player2Progress={match.player2_progress}
        totalQuestions={match.questions.length}
        player1Name={match.player1_name}
        player2Name={match.player2_name ?? 'Waiting...'}
        player1Wrong={Math.max(0, (match.p1_answered?.length ?? 0) - match.player1_progress)}
        player2Wrong={Math.max(0, (match.p2_answered?.length ?? 0) - match.player2_progress)}
        winner={match.status === 'finished' ? (match.winner_id === match.player1_id ? 'p1' : match.winner_id === match.player2_id ? 'p2' : 'draw') : null}
      />

      {isSpectator ? (
        <p style={{ marginTop: '20px', color: 'var(--text-muted)', fontSize: '14px' }}>Watching this match live.</p>
      ) : (
        <div style={{ marginTop: '24px' }}>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '10px' }}>
            Your progress: {myProgress}/{match.questions.length}
          </p>
          <p style={{ fontSize: '16px', color: 'var(--ink)', marginBottom: '16px' }}>{current?.text}</p>
          <div className="flex flex-col gap-2">
            {(current?.options ?? []).map((opt, i) => {
              const reveal = selected !== null && lastAnswer !== null;
              const isCorrectOption = reveal && i === lastAnswer!.correctIndex;
              const isWrongPick = reveal && i === lastAnswer!.picked && !lastAnswer!.correct;
              return (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  disabled={selected !== null}
                  style={{
                    padding: '12px 16px',
                    textAlign: 'left',
                    border: '1px solid var(--border)',
                    background: isCorrectOption
                      ? 'var(--feedback-correct-bg)'
                      : isWrongPick
                        ? 'var(--feedback-wrong-bg)'
                        : 'var(--surface)',
                    color: 'var(--ink)',
                    cursor: selected === null ? 'pointer' : 'default',
                  }}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {selected !== null && lastAnswer?.explanation && (
            <div style={{ marginTop: '14px', padding: '12px 14px', background: 'var(--surface)', border: '1px solid var(--border)', borderLeft: '3px solid var(--marigold)' }}>
              <p style={{ fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.5px', color: 'var(--indigo)', marginBottom: '4px' }}>EXPLANATION</p>
              <p style={{ fontSize: '13.5px', color: 'var(--ink)', lineHeight: 1.55 }}>{lastAnswer.explanation}</p>
            </div>
          )}

          {answerError && selected === null && (
            <p style={{ marginTop: '10px', fontSize: '13px', color: 'var(--kumkum)' }}>{answerError}</p>
          )}
        </div>
      )}
    </main>
  );
}

'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Trophy } from 'lucide-react';
import { galleryItems } from '@/data/gallery';
import type { GalleryItem } from '@/data/gallery';

type Question = { item: GalleryItem; options: GalleryItem[]; correct: number };

const ROUND = 10;
const OPTIONS = 4;

function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Wrong options come from the same category first, so they look believable.
function buildRound(pool: GalleryItem[]): Question[] {
  return shuffle(pool)
    .slice(0, ROUND)
    .map((item) => {
      const same = shuffle(pool.filter((o) => o.id !== item.id && o.category === item.category));
      const other = shuffle(pool.filter((o) => o.id !== item.id && o.category !== item.category));
      const options = shuffle([item, ...[...same, ...other].slice(0, OPTIONS - 1)]);
      return { item, options, correct: options.findIndex((o) => o.id === item.id) };
    });
}

const panel: CSSProperties = { border: '1px solid var(--border)', background: 'var(--surface)', borderRadius: '12px', padding: '20px' };
const primary: CSSProperties = { padding: '11px 22px', background: 'var(--marigold)', color: 'var(--ink)', border: 'none', borderRadius: '999px', fontWeight: 600, cursor: 'pointer', fontSize: '14px' };

export default function PictureQuizPage() {
  const pool = galleryItems.filter((i) => i.image);
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<GalleryItem[]>([]);

  function start() {
    setQuestions(buildRound(pool));
    setIndex(0);
    setPicked(null);
    setScore(0);
    setMissed([]);
  }

  function choose(i: number, q: Question) {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.correct) setScore((s) => s + 1);
    else setMissed((m) => [...m, q.item]);
  }

  const finished = questions !== null && index >= questions.length;
  const current = questions && !finished ? questions[index] : null;

  return (
    <main style={{ maxWidth: '720px', margin: '0 auto', padding: 'clamp(18px, 4vw, 40px)' }}>
      <Link href="/gallery" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--indigo)', textDecoration: 'none', marginBottom: '16px' }}>
        <ArrowLeft size={14} /> All pictures
      </Link>
      <h1 className="font-display text-2xl" style={{ color: 'var(--indigo)', marginBottom: '6px' }}>Name that picture</h1>

      {!questions && (
        <div style={panel}>
          <Trophy size={28} color="var(--marigold)" />
          {pool.length < OPTIONS ? (
            <p style={{ fontSize: '14px', color: 'var(--ink)', lineHeight: 1.6, marginTop: '10px' }}>
              This quiz needs at least {OPTIONS} pictures with photos. Run the photo script (<code>node scripts/fetch-gallery-images.mjs</code>) and come back.
            </p>
          ) : (
            <>
              <p style={{ fontSize: '14.5px', color: 'var(--ink)', lineHeight: 1.6, margin: '10px 0 16px' }}>
                You will see {Math.min(ROUND, pool.length)} photos, one at a time. Pick the right name for each. There are {pool.length} pictures with photos to learn from.
              </p>
              <button onClick={start} style={primary}>Start the quiz</button>
            </>
          )}
        </div>
      )}

      {current && (
        <div>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '10px' }}>
            Question {index + 1} of {questions?.length} · Score {score}
          </p>
          <div style={{ position: 'relative', height: 'clamp(220px, 50vw, 380px)', borderRadius: '12px', overflow: 'hidden', background: 'var(--hero-bg)', marginBottom: '14px' }}>
            {current.item.image && (
              <Image src={current.item.image.src} alt="Picture to identify" fill priority sizes="(max-width: 720px) 100vw, 720px" style={{ objectFit: 'cover' }} />
            )}
          </div>
          <p className="font-display" style={{ fontSize: '17px', color: 'var(--indigo)', marginBottom: '10px' }}>What is this?</p>
          <div className="flex flex-col gap-2">
            {current.options.map((option, oi) => {
              let background = 'var(--paper)';
              if (picked !== null && oi === current.correct) background = 'var(--feedback-correct-bg)';
              else if (picked === oi) background = 'var(--feedback-wrong-bg)';
              return (
                <button
                  key={option.id}
                  onClick={() => choose(oi, current)}
                  style={{ padding: '12px 14px', textAlign: 'left', border: '1px solid var(--border)', borderRadius: '8px', background, color: 'var(--ink)', cursor: picked === null ? 'pointer' : 'default', fontSize: '14.5px' }}
                >
                  {option.title}
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <div style={{ ...panel, marginTop: '14px' }}>
              <p style={{ fontSize: '14px', color: 'var(--ink)', marginBottom: '6px' }}>
                <strong>{current.item.title}</strong> · {current.item.period}
              </p>
              <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '12px' }}>{current.item.examAngle}</p>
              <div className="flex flex-wrap gap-2">
                <button onClick={() => { setIndex((i) => i + 1); setPicked(null); }} style={primary}>
                  {index + 1 < (questions?.length ?? 0) ? 'Next picture' : 'See my score'}
                </button>
                <Link href={`/gallery/${current.item.id}`} style={{ padding: '11px 18px', border: '1px solid var(--border)', borderRadius: '999px', color: 'var(--indigo)', textDecoration: 'none', fontSize: '14px' }}>
                  Read about it
                </Link>
              </div>
            </div>
          )}
        </div>
      )}

      {finished && questions && (
        <div style={panel}>
          <p className="font-display" style={{ fontSize: '24px', color: 'var(--indigo)', marginBottom: '6px' }}>
            {score} out of {questions.length}
          </p>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '14px' }}>
            {missed.length === 0 ? 'A perfect round. Try again for a new set.' : 'Read the ones you missed, then play again.'}
          </p>
          {missed.length > 0 && (
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {missed.map((m) => (
                <li key={m.id}>
                  <Link href={`/gallery/${m.id}`} style={{ fontSize: '14px', color: 'var(--indigo)' }}>{m.title}</Link>
                </li>
              ))}
            </ul>
          )}
          <button onClick={start} style={primary}>Play again</button>
        </div>
      )}
    </main>
  );
}

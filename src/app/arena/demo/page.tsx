'use client';

import { useState } from 'react';
import ArenaStage from '@/components/ArenaStage';
import TugStage from '@/components/TugStage';
import WrestleStage from '@/components/WrestleStage';

type Side = { progress: number; wrong: number };

// A try-out page for the Arena animations. It does not touch any match.
export default function ArenaDemoPage() {
  const [mode, setMode] = useState<'tug' | 'slap' | 'wrestle'>('tug');
  const [a, setA] = useState<Side>({ progress: 0, wrong: 0 });
  const [b, setB] = useState<Side>({ progress: 0, wrong: 0 });
  const [sound, setSound] = useState(true);
  const total = 10;
  const winner = a.progress >= total ? 'p1' : b.progress >= total ? 'p2' : null;

  const btn = { padding: '8px 14px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--indigo)', cursor: 'pointer', borderRadius: 8, fontSize: 14 } as const;

  return (
    <main style={{ maxWidth: 760, margin: '0 auto', padding: 'clamp(16px, 4vw, 40px)' }}>
      <h1 className="font-display text-2xl" style={{ color: 'var(--indigo)', marginBottom: 12 }}>Arena animation try-out</h1>
      {mode === 'tug' ? (
        <TugStage total={total} p1={{ name: 'Player one', ...a }} p2={{ name: 'Player two', ...b }} winner={winner} />
      ) : mode === 'wrestle' ? (
        <WrestleStage total={total} p1={{ name: 'Player one', ...a }} p2={{ name: 'Player two', ...b }} winner={winner} sound={sound} />
      ) : (
        <ArenaStage mode="slap" total={total} p1={{ name: 'Player one', ...a }} p2={{ name: 'Player two', ...b }} winner={winner} sound={sound} />
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
        <button style={btn} onClick={() => setMode(mode === 'tug' ? 'wrestle' : mode === 'wrestle' ? 'slap' : 'tug')}>Mode: {mode === 'tug' ? 'Tug of war' : mode === 'wrestle' ? 'Wrestling' : 'Slap-slap'}</button>
        <button style={btn} onClick={() => setSound(!sound)}>Sound: {sound ? 'on' : 'off'}</button>
        <button style={btn} onClick={() => { setA({ progress: 0, wrong: 0 }); setB({ progress: 0, wrong: 0 }); }}>Reset</button>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
        <button style={btn} onClick={() => setA({ ...a, progress: Math.min(total, a.progress + 1) })}>Player one: right answer</button>
        <button style={btn} onClick={() => setA({ ...a, wrong: a.wrong + 1 })}>Player one: wrong answer</button>
        <button style={btn} onClick={() => setB({ ...b, progress: Math.min(total, b.progress + 1) })}>Player two: right answer</button>
        <button style={btn} onClick={() => setB({ ...b, wrong: b.wrong + 1 })}>Player two: wrong answer</button>
      </div>
    </main>
  );
}

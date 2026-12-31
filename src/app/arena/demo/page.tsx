'use client';

import { useState } from 'react';
import RaceTrack from '@/components/RaceTrack';
import StrikeStage from '@/components/StrikeStage';
import TugStage from '@/components/TugStage';
import WrestleStage from '@/components/WrestleStage';
import { CHARACTER_NAMES, CHAR_IDS, findPair, type CharId } from '@/data/arenaCast';

type Mode = 'normal' | 'tug' | 'slap' | 'kick' | 'wrestle';
type Side = { progress: number; wrong: number };

const MODES: { id: Mode; label: string }[] = [
  { id: 'normal', label: 'Normal' },
  { id: 'tug', label: 'Tug of war' },
  { id: 'slap', label: 'Slap-slap' },
  { id: 'kick', label: 'Kick-off' },
  { id: 'wrestle', label: 'Wrestling' },
];

// A try-out page for the Arena animations. It does not touch any match.
export default function ArenaDemoPage() {
  const [mode, setMode] = useState<Mode>('tug');
  const [left, setLeft] = useState<CharId>('robot');
  const [right, setRight] = useState<CharId>('red');
  const [a, setA] = useState<Side>({ progress: 0, wrong: 0 });
  const [b, setB] = useState<Side>({ progress: 0, wrong: 0 });
  const [sound, setSound] = useState(true);
  const total = 10;
  const winner = a.progress >= total ? 'p1' : b.progress >= total ? 'p2' : null;
  const p1 = { name: CHARACTER_NAMES[left], ...a };
  const p2 = { name: CHARACTER_NAMES[right], ...b };
  const pairOk = mode !== 'wrestle' || Boolean(findPair(left, right));

  const btn = { padding: '8px 14px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--indigo)', cursor: 'pointer', borderRadius: 8, fontSize: 14 } as const;
  const on = { ...btn, background: 'var(--marigold)', borderColor: 'var(--marigold)', color: 'var(--ink)' } as const;
  const sel = { padding: '8px 10px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--indigo)', fontSize: 14 } as const;

  return (
    <main style={{ maxWidth: 760, margin: '0 auto', padding: 'clamp(16px, 4vw, 40px)' }}>
      <h1 className="font-display text-2xl" style={{ color: 'var(--indigo)', marginBottom: 12 }}>Arena animation try-out</h1>

      {mode === 'normal' && <RaceTrack total={total} p1={p1} p2={p2} winner={winner} />}
      {mode === 'tug' && <TugStage left={left} right={right} total={total} p1={p1} p2={p2} winner={winner} />}
      {(mode === 'slap' || mode === 'kick') && <StrikeStage key={mode} mode={mode} left={left} right={right} total={total} p1={p1} p2={p2} winner={winner} sound={sound} />}
      {mode === 'wrestle' && <WrestleStage left={left} right={right} total={total} p1={p1} p2={p2} winner={winner} sound={sound} />}
      {!pairOk && <p style={{ color: 'var(--kumkum)', fontSize: 14, marginTop: 8 }}>This pair has no wrestling pictures yet. Pairs that exist: yellow-white, robot-yellow, robot-white, robot-fan, robot-red.</p>}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
        {MODES.map((m) => (
          <button key={m.id} style={mode === m.id ? on : btn} onClick={() => setMode(m.id)}>{m.label}</button>
        ))}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10, alignItems: 'center' }}>
        <label style={{ fontSize: 14, color: 'var(--text-muted)' }}>Left </label>
        <select style={sel} value={left} onChange={(e) => setLeft(e.target.value as CharId)}>
          {CHAR_IDS.filter((c) => c !== right).map((c) => <option key={c} value={c}>{CHARACTER_NAMES[c]}</option>)}
        </select>
        <label style={{ fontSize: 14, color: 'var(--text-muted)' }}>Right </label>
        <select style={sel} value={right} onChange={(e) => setRight(e.target.value as CharId)}>
          {CHAR_IDS.filter((c) => c !== left).map((c) => <option key={c} value={c}>{CHARACTER_NAMES[c]}</option>)}
        </select>
        <button style={btn} onClick={() => setSound(!sound)}>Sound: {sound ? 'on' : 'off'}</button>
        <button style={btn} onClick={() => { setA({ progress: 0, wrong: 0 }); setB({ progress: 0, wrong: 0 }); }}>Reset</button>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
        <button style={btn} onClick={() => setA({ ...a, progress: Math.min(total, a.progress + 1) })}>Left: right answer</button>
        <button style={btn} onClick={() => setA({ ...a, wrong: a.wrong + 1 })}>Left: wrong answer</button>
        <button style={btn} onClick={() => setB({ ...b, progress: Math.min(total, b.progress + 1) })}>Right: right answer</button>
        <button style={btn} onClick={() => setB({ ...b, wrong: b.wrong + 1 })}>Right: wrong answer</button>
      </div>
    </main>
  );
}

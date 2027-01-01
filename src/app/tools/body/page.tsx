'use client';

import { useState } from 'react';
import { diagrams } from '@/data/bodyDiagrams';

export default function BodyPage() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const { title, parts, notes } = diagrams[index];
  const pill = (on: boolean) => ({ padding: '8px 14px', borderRadius: 20, border: '1px solid var(--border)', background: on ? 'var(--marigold)' : 'var(--surface)', color: 'var(--ink)', cursor: 'pointer' });

  return (
    <main style={{ maxWidth: 900, margin: '0 auto', padding: 'clamp(14px, 4vw, 36px)' }}>
      <h1 className="font-display text-2xl" style={{ color: 'var(--indigo)' }}>Body parts for NEET</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '14px 0' }}>
        {diagrams.map((d, i) => (
          <button key={d.title} onClick={() => { setIndex(i); setPicked(null); }} aria-pressed={index === i} style={pill(index === i)}>{d.title}</button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18, alignItems: 'start' }}>
        <svg viewBox="0 0 300 400" role="img" aria-label={`Diagram: ${title}`} style={{ width: '100%', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14 }}>
          {parts.map(([name, , color, path, width], i) => (
            <path key={name} d={path} fill={width ? 'none' : color} stroke={color} strokeWidth={width || 1} strokeLinecap="round" strokeLinejoin="round"
              opacity={picked === null || picked === i ? 1 : 0.2} onClick={() => setPicked(i)} style={{ cursor: 'pointer' }} />
          ))}
          {parts.map(([name, , , , , x, y], i) => (
            <g key={name} onClick={() => setPicked(i)} style={{ cursor: 'pointer' }}>
              <circle cx={x} cy={y} r="9" fill="#fff" stroke="#14141f" />
              <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fill="#14141f">{i + 1}</text>
            </g>
          ))}
        </svg>
        <ol style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {parts.map(([name, note], i) => (
            <li key={name}>
              <button onClick={() => setPicked(picked === i ? null : i)} aria-pressed={picked === i}
                style={{ width: '100%', textAlign: 'left', padding: '8px 12px', borderRadius: 10, border: '1px solid var(--border)', background: picked === i ? 'var(--marigold)' : 'var(--surface)', color: 'var(--ink)', cursor: 'pointer' }}>
                <strong>{i + 1}. {name}</strong>
                <span style={{ display: 'block', fontSize: 13, marginTop: 2 }}>{note}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: '12px 0 22px' }}>Simple schematic diagrams, not to scale. The body’s right side is on your left.</p>
      <h2 className="font-display text-xl" style={{ color: 'var(--indigo)' }}>{title}: detailed notes</h2>
      {notes.map((line) => {
        const [heading, ...points] = line.split('|');
        return (
          <section key={heading} style={{ marginTop: 14, color: 'var(--ink)', fontSize: 14 }}>
            <h3 style={{ fontWeight: 700 }}>{heading}</h3>
            <ul style={{ listStyle: 'disc', paddingLeft: 20 }}>{points.map((p) => <li key={p}>{p}</li>)}</ul>
          </section>
        );
      })}
    </main>
  );
}

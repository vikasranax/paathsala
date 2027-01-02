'use client';

import { useState } from 'react';
import { diagrams } from '@/data/bodyDiagrams';

export default function BodyPage() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const d = diagrams[index];
  const { title, parts, notes } = d;
  const active = hover ?? picked;
  const pill = (on: boolean) => ({ padding: '8px 14px', borderRadius: 20, border: '1px solid var(--border)', background: on ? 'var(--marigold)' : 'var(--surface)', color: 'var(--ink)', cursor: 'pointer' });

  return (
    <main style={{ maxWidth: 1000, margin: '0 auto', padding: 'clamp(14px, 4vw, 36px)' }}>
      <h1 className="font-display text-2xl" style={{ color: 'var(--indigo)' }}>Body parts for NEET</h1>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>Hover to preview — tap a dot, a region, or a label to pin it.</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '14px 0' }}>
        {diagrams.map((dg, i) => (
          <button key={dg.title} onClick={() => { setIndex(i); setPicked(null); setHover(null); }} aria-pressed={index === i} style={pill(index === i)}>{dg.title}</button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 18, alignItems: 'start' }}>
        <div style={{ position: 'sticky', top: 12 }}>
          <svg viewBox={d.viewBox ?? '0 0 300 400'} role="img" aria-label={`Diagram: ${title}`} style={{ width: '100%', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14 }}>
            {d.defs ? <defs dangerouslySetInnerHTML={{ __html: d.defs }} /> : null}
            {parts.map(([name, , color, path, width], i) => (
              <path key={name} d={path} fill={width ? 'none' : color} stroke={color} strokeWidth={width || 1} strokeLinecap="round" strokeLinejoin="round"
                opacity={active === null || active === i ? 1 : 0.2}
                onClick={() => setPicked(picked === i ? null : i)}
                onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
                style={{ cursor: 'pointer', transition: 'opacity .15s' }} />
            ))}
            {parts.map(([name, , , , , x, y], i) => (
              <g key={name} onClick={() => setPicked(picked === i ? null : i)} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} style={{ cursor: 'pointer' }}>
                <circle cx={x} cy={y} r="10" fill={active === i ? 'var(--marigold)' : '#fff'} stroke="#14141f" strokeWidth="1.2" />
                <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight={700} fill="#14141f">{i + 1}</text>
              </g>
            ))}
          </svg>
          {picked !== null && parts[picked] ? (
            <div style={{ marginTop: 10, padding: '12px 14px', borderRadius: 12, border: '1px solid var(--border)', background: 'var(--marigold)', color: 'var(--ink)' }}>
              <strong>{picked + 1}. {parts[picked][0]}</strong>
              <span style={{ display: 'block', fontSize: 13, marginTop: 2 }}>{parts[picked][1]}</span>
            </div>
          ) : null}
        </div>
        <ol style={{ display: 'flex', flexDirection: 'column', gap: 6, margin: 0, padding: 0, listStyle: 'none' }}>
          {parts.map(([name, note], i) => (
            <li key={name}>
              <button onClick={() => setPicked(picked === i ? null : i)} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} aria-pressed={picked === i}
                style={{ width: '100%', textAlign: 'left', padding: '8px 12px', borderRadius: 10, border: '1px solid var(--border)', background: active === i ? 'var(--marigold)' : 'var(--surface)', color: 'var(--ink)', cursor: 'pointer' }}>
                <strong>{i + 1}. {name}</strong>
                <span style={{ display: 'block', fontSize: 13, marginTop: 2 }}>{note}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: '12px 0 22px' }}>Schematic anatomical diagrams, not to scale. In front-view diagrams the body’s right side is on your left.</p>
      <h2 className="font-display text-xl" style={{ color: 'var(--indigo)' }}>{title}: detailed notes</h2>
      {notes.map((line) => {
        const [heading, ...pts] = line.split('|');
        return (
          <section key={heading} style={{ marginTop: 14, color: 'var(--ink)', fontSize: 14 }}>
            <h3 style={{ fontWeight: 700 }}>{heading}</h3>
            <ul style={{ listStyle: 'disc', paddingLeft: 20 }}>{pts.map((p) => <li key={p}>{p}</li>)}</ul>
          </section>
        );
      })}
    </main>
  );
}

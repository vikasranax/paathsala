'use client';

import { useState } from 'react';
import { categoryColors, elements, tricks } from '@/data/periodicTable';

export default function PeriodicTablePage() {
  const [picked, setPicked] = useState(elements[0]);
  const [only, setOnly] = useState('');

  return (
    <main style={{ maxWidth: 1100, margin: '0 auto', padding: 'clamp(14px, 4vw, 36px)' }}>
      <h1 className="font-display text-2xl" style={{ color: 'var(--indigo)' }}>Periodic table</h1>
      <p aria-live="polite" style={{ margin: '8px 0 14px', padding: 14, borderRadius: 12, background: categoryColors[picked.category], color: '#14141f' }}>
        <strong style={{ fontSize: 26, marginRight: 10 }}>{picked.symbol}</strong>
        {picked.name} · atomic number {picked.z} · period {picked.period} · {picked.group ? `group ${picked.group}` : 'f-block series'} · {picked.block}-block · {picked.category}
      </p>

      <div style={{ overflowX: 'auto', paddingBottom: 8 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(18, minmax(40px, 1fr))', gap: 3, minWidth: 780 }}>
          {elements.map((e) => (
            <button key={e.z} onClick={() => setPicked(e)} aria-label={e.name} aria-pressed={picked.z === e.z}
              style={{ gridRow: e.row, gridColumn: e.col, height: 46, border: picked.z === e.z ? '2px solid var(--ink)' : '1px solid transparent', borderRadius: 5, background: categoryColors[e.category], color: '#14141f', opacity: only && only !== e.category ? 0.2 : 1, cursor: 'pointer', padding: 0, lineHeight: 1.1 }}>
              <span style={{ display: 'block', fontSize: 9 }}>{e.z}</span>
              <span style={{ display: 'block', fontSize: 14, fontWeight: 700 }}>{e.symbol}</span>
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '10px 0 28px' }}>
        {Object.entries(categoryColors).map(([name, color]) => (
          <button key={name} onClick={() => setOnly(only === name ? '' : name)} aria-pressed={only === name}
            style={{ fontSize: 12, padding: '4px 10px', borderRadius: 20, background: color, color: '#14141f', border: only === name ? '2px solid var(--ink)' : '1px solid transparent', cursor: 'pointer' }}>
            {name}
          </button>
        ))}
      </div>

      <h2 className="font-display text-xl" style={{ color: 'var(--indigo)', marginBottom: 10 }}>Tricks to remember</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 10 }}>
        {tricks.map((t) => (
          <article key={t.title} style={{ border: '1px solid var(--border)', borderRadius: 12, background: 'var(--surface)', padding: 14 }}>
            <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t.title}</p>
            <p style={{ color: 'var(--ink)', fontWeight: 600, margin: '4px 0' }}>{t.line}</p>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{t.stands}</p>
          </article>
        ))}
      </div>
    </main>
  );
}

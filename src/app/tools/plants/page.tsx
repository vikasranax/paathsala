'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Leaf } from 'lucide-react';
import { plantGroups, plants } from '@/data/plants';
import { generatedImages } from '@/data/galleryImages.generated';

export default function PlantsPage() {
  const [group, setGroup] = useState<string>(plantGroups[0]);

  return (
    <main style={{ maxWidth: 1000, margin: '0 auto', padding: 'clamp(14px, 4vw, 36px)' }}>
      <h1 className="font-display text-2xl" style={{ color: 'var(--indigo)' }}>Plants for NEET</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '14px 0' }}>
        {plantGroups.map((g) => (
          <button key={g} onClick={() => setGroup(g)} aria-pressed={group === g}
            style={{ padding: '8px 14px', borderRadius: 20, border: '1px solid var(--border)', background: group === g ? 'var(--marigold)' : 'var(--surface)', color: 'var(--ink)', cursor: 'pointer' }}>
            {g}
          </button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14 }}>
        {plants.filter((p) => p.group === group).map((p) => {
          const image = generatedImages[p.id];
          return (
            <article key={p.id} style={{ border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden', background: 'var(--surface)' }}>
              <div style={{ position: 'relative', height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--hero-bg)' }}>
                {image ? <Image src={image.src} alt={p.name} fill sizes="(max-width: 600px) 100vw, 320px" style={{ objectFit: 'cover' }} /> : <Leaf size={44} color="var(--leaf)" aria-hidden="true" />}
              </div>
              <div style={{ padding: 14, color: 'var(--ink)', fontSize: 14 }}>
                <h2 className="font-display" style={{ fontSize: 18, color: 'var(--indigo)' }}>{p.name}</h2>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}><em>{p.latin}</em> · {p.label}</p>
                <p style={{ margin: '8px 0' }}>{p.about}</p>
                <p><strong>NEET:</strong> {p.neet}</p>
                {image && (
                  <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>
                    Photo: {image.credit} · {image.licence} · <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>Source</a>
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}

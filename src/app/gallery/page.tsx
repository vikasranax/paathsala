'use client';

import { useMemo, useState } from 'react';
import type { CSSProperties, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Check, Compass, Landmark, Search, Trophy } from 'lucide-react';
import { galleryCategories, galleryItems } from '@/data/gallery';
import type { GalleryCategory, GalleryItem } from '@/data/gallery';
import { useStudiedPictures } from '@/lib/useStudiedPictures';

function chipStyle(active: boolean): CSSProperties {
  return {
    padding: '7px 14px',
    fontSize: '13px',
    cursor: 'pointer',
    borderRadius: '999px',
    border: `1px solid ${active ? 'var(--hero-bg)' : 'var(--border)'}`,
    background: active ? 'var(--hero-bg)' : 'var(--surface)',
    color: active ? 'var(--hero-text)' : 'var(--indigo)',
    fontWeight: active ? 600 : 400,
  };
}

function lift(e: ReactMouseEvent<HTMLElement>, up: boolean) {
  e.currentTarget.style.transform = up ? 'translateY(-4px)' : 'translateY(0)';
  e.currentTarget.style.boxShadow = up ? '0 10px 24px rgba(0,0,0,0.14)' : 'none';
}

function matchesSearch(item: GalleryItem, query: string): boolean {
  if (!query) return true;
  const hay = `${item.title} ${item.place} ${item.period} ${item.summary}`.toLowerCase();
  return query.split(/\s+/).every((word) => hay.includes(word));
}

function FeatureLink({ href, icon, title, text }: { href: string; icon: ReactNode; title: string; text: string }) {
  return (
    <Link
      href={href}
      onMouseEnter={(e) => lift(e, true)}
      onMouseLeave={(e) => lift(e, false)}
      style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', padding: '14px', border: '1px solid var(--border)', background: 'var(--surface)', borderRadius: '10px', textDecoration: 'none', transition: 'transform 0.15s ease, box-shadow 0.15s ease' }}
    >
      <span style={{ width: '38px', height: '38px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--hero-bg)', borderRadius: '8px' }}>{icon}</span>
      <span>
        <span className="font-display" style={{ display: 'block', fontSize: '15px', color: 'var(--indigo)' }}>{title}</span>
        <span style={{ display: 'block', fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '2px', lineHeight: 1.5 }}>{text}</span>
      </span>
    </Link>
  );
}

function PictureCard({ item, done }: { item: GalleryItem; done: boolean }) {
  const label = galleryCategories.find((c) => c.id === item.category)?.label ?? '';
  return (
    <Link
      href={`/gallery/${item.id}`}
      onMouseEnter={(e) => lift(e, true)}
      onMouseLeave={(e) => lift(e, false)}
      style={{ display: 'flex', flexDirection: 'column', border: '1px solid var(--border)', background: 'var(--surface)', textDecoration: 'none', borderRadius: '10px', overflow: 'hidden', transition: 'transform 0.15s ease, box-shadow 0.15s ease' }}
    >
      <div style={{ position: 'relative', aspectRatio: '4 / 3', background: 'linear-gradient(135deg, var(--hero-bg), var(--indigo))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {item.image ? (
          <Image src={item.image.src} alt={item.title} fill sizes="(max-width: 700px) 100vw, 280px" style={{ objectFit: 'cover' }} />
        ) : (
          <Landmark size={38} color="var(--marigold)" />
        )}
        <span style={{ position: 'absolute', left: '10px', top: '10px', fontSize: '11px', padding: '3px 9px', borderRadius: '999px', background: 'rgba(0,0,0,0.62)', color: '#fff' }}>{label}</span>
        {done && (
          <span aria-label="Studied" style={{ position: 'absolute', right: '10px', top: '10px', width: '24px', height: '24px', borderRadius: '50%', background: 'var(--leaf)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Check size={14} />
          </span>
        )}
      </div>
      <div style={{ padding: '14px' }}>
        <h2 className="font-display" style={{ fontSize: '16px', color: 'var(--indigo)', marginBottom: '2px' }}>{item.title}</h2>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px' }}>{item.period} · {item.place}</p>
        <p style={{ fontSize: '13px', color: 'var(--ink)', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{item.summary}</p>
      </div>
    </Link>
  );
}

export default function GalleryPage() {
  const { studied } = useStudiedPictures();
  const [filter, setFilter] = useState<GalleryCategory | 'all'>('all');
  const [query, setQuery] = useState('');
  const [hideStudied, setHideStudied] = useState(false);

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const i of galleryItems) c[i.category] = (c[i.category] ?? 0) + 1;
    return c;
  }, []);

  const q = query.trim().toLowerCase();
  const visible = galleryItems.filter(
    (item) =>
      (filter === 'all' || item.category === filter) &&
      matchesSearch(item, q) &&
      !(hideStudied && studied.includes(item.id)),
  );
  const studiedCount = galleryItems.filter((i) => studied.includes(i.id)).length;
  const withPhotos = galleryItems.filter((i) => i.image).length;
  const percent = Math.round((studiedCount / galleryItems.length) * 100);
  const chips = [{ id: 'all' as const, label: `All (${galleryItems.length})` }, ...galleryCategories.map((c) => ({ id: c.id, label: `${c.label} (${counts[c.id] ?? 0})` }))];

  return (
    <main>
      <section style={{ background: 'var(--hero-bg)', color: 'var(--hero-text)', padding: 'clamp(24px, 5vw, 44px) clamp(18px, 4vw, 36px)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h1 className="font-display" style={{ fontSize: 'clamp(30px, 5vw, 44px)', color: 'var(--marigold)', lineHeight: 1.1, marginBottom: '8px' }}>Pictures</h1>
          <p style={{ maxWidth: '62ch', fontSize: '15px', lineHeight: 1.6, opacity: 0.9, marginBottom: '18px' }}>
            Monuments, sculptures and wonders. Open one to read, think first, test yourself and jump to the syllabus topics it belongs to.
          </p>
          <div style={{ maxWidth: '420px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '6px' }}>
              <span>{studiedCount} of {galleryItems.length} studied</span>
              <span style={{ opacity: 0.75 }}>{withPhotos} with photos</span>
            </div>
            <div style={{ height: '8px', background: 'rgba(255,255,255,0.18)', borderRadius: '999px', overflow: 'hidden' }}>
              <div style={{ width: `${percent}%`, height: '100%', background: 'var(--marigold)', transition: 'width 0.3s ease' }} />
            </div>
          </div>
        </div>
      </section>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: 'clamp(18px, 4vw, 32px) clamp(18px, 4vw, 36px) 48px' }}>
        <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', marginBottom: '24px' }}>
          <FeatureLink href="/gallery/quiz" icon={<Trophy size={20} color="var(--marigold)" />} title="Name that picture" text="A 10-question photo quiz. How many can you identify?" />
          <FeatureLink href="/gallery/atlas" icon={<Compass size={20} color="var(--marigold)" />} title="Atlas: India and the world" text="Political and physical maps with layers and a test mode." />
          <FeatureLink href="/gallery/maps" icon={<Landmark size={20} color="var(--marigold)" />} title="State tile maps" text="A quick schematic of the states, with practice." />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', marginBottom: '14px' }}>
          <label style={{ position: 'relative', flex: '1 1 240px', maxWidth: '420px' }}>
            <Search size={16} aria-hidden="true" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pictures, places or periods"
              aria-label="Search pictures"
              style={{ width: '100%', padding: '10px 12px 10px 36px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)', borderRadius: '8px', fontSize: '14px' }}
            />
          </label>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--ink)', cursor: 'pointer' }}>
            <input type="checkbox" checked={hideStudied} onChange={(e) => setHideStudied(e.target.checked)} />
            Hide studied
          </label>
        </div>

        <div className="flex flex-wrap gap-2" style={{ marginBottom: '24px' }}>
          {chips.map((chip) => (
            <button key={chip.id} onClick={() => setFilter(chip.id)} style={chipStyle(filter === chip.id)}>
              {chip.label}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <div style={{ border: '1px solid var(--border)', background: 'var(--surface)', borderRadius: '10px', padding: '24px', textAlign: 'center' }}>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '10px' }}>No pictures match. Try a different word or category.</p>
            <button
              onClick={() => { setQuery(''); setFilter('all'); setHideStudied(false); }}
              style={{ fontSize: '13px', color: 'var(--indigo)', background: 'none', border: '1px solid var(--border)', padding: '7px 14px', cursor: 'pointer', borderRadius: '999px' }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
            {visible.map((item) => (
              <PictureCard key={item.id} item={item} done={studied.includes(item.id)} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

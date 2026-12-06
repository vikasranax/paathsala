'use client';

import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { ArrowLeft, Check, ChevronLeft, ChevronRight, ExternalLink, Landmark, Share2, X } from 'lucide-react';
import { galleryCategories, galleryItems } from '@/data/gallery';
import type { GalleryItem } from '@/data/gallery';
import { getExamSyllabus } from '@/data/syllabus';
import { countTopicContent } from '@/data/contentIndex';
import { topicLabel } from '@/data/topics';
import type { TopicKey } from '@/data/topics';
import { useStudiedPictures } from '@/lib/useStudiedPictures';

const card: CSSProperties = { border: '1px solid var(--border)', background: 'var(--surface)', borderRadius: '10px' };

function pill(active = false): CSSProperties {
  return {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '7px 12px',
    fontSize: '13px',
    cursor: 'pointer',
    borderRadius: '999px',
    textDecoration: 'none',
    border: `1px solid ${active ? 'var(--leaf)' : 'var(--border)'}`,
    background: active ? 'var(--leaf)' : 'var(--surface)',
    color: active ? '#fff' : 'var(--indigo)',
  };
}

// The first UPSC syllabus item that uses a topic, so a picture can link to the study page.
function upscItemFor(topic: TopicKey) {
  const syllabus = getExamSyllabus('upsc-cse');
  for (const stage of syllabus?.stages ?? []) {
    for (const subject of stage.subjects) {
      const item = subject.items.find((i) => i.topics.includes(topic));
      if (item) return item;
    }
  }
  return undefined;
}

function relatedFor(item: GalleryItem): GalleryItem[] {
  const score = (o: GalleryItem) => (o.category === item.category ? 2 : 0) + o.topics.filter((t) => item.topics.includes(t)).length;
  return galleryItems
    .filter((o) => o.id !== item.id)
    .map((o) => ({ o, s: score(o) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, 4)
    .map((x) => x.o);
}

export default function GalleryItemPage() {
  const params = useParams<{ id: string }>();
  // The key resets the quiz and the reveal state when you move to another picture.
  return <PictureView key={params.id} id={params.id} />;
}

function PictureView({ id }: { id: string }) {
  const { studied, toggle } = useStudiedPictures();
  const [zoomed, setZoomed] = useState(false);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [picked, setPicked] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!zoomed) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setZoomed(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomed]);

  const index = galleryItems.findIndex((i) => i.id === id);
  const item = index >= 0 ? galleryItems[index] : undefined;
  if (!item) {
    return (
      <main style={{ padding: '48px' }}>
        <p style={{ marginBottom: '12px' }}>Picture not found.</p>
        <Link href="/gallery" style={{ color: 'var(--indigo)' }}>Back to all pictures</Link>
      </main>
    );
  }

  const prev = galleryItems[(index - 1 + galleryItems.length) % galleryItems.length];
  const next = galleryItems[(index + 1) % galleryItems.length];
  const categoryLabel = galleryCategories.find((c) => c.id === item.category)?.label ?? '';
  const done = studied.includes(item.id);
  const related = relatedFor(item);

  async function share() {
    const url = window.location.href;
    try {
      if (typeof navigator.share === 'function') {
        await navigator.share({ title: item?.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // the person closed the share sheet
    }
  }

  return (
    <main style={{ paddingBottom: '56px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: 'clamp(16px, 4vw, 28px) clamp(16px, 4vw, 32px) 0' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '14px' }}>
          <Link href="/gallery" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--indigo)', textDecoration: 'none' }}>
            <ArrowLeft size={14} /> All pictures
          </Link>
          <div className="flex flex-wrap gap-2">
            <Link href={`/gallery/${prev.id}`} aria-label={`Previous: ${prev.title}`} style={pill()}><ChevronLeft size={14} /> Prev</Link>
            <Link href={`/gallery/${next.id}`} aria-label={`Next: ${next.title}`} style={pill()}>Next <ChevronRight size={14} /></Link>
            <button onClick={() => toggle(item.id)} aria-pressed={done} style={pill(done)}>
              <Check size={14} /> {done ? 'Studied' : 'Mark as studied'}
            </button>
            <button onClick={share} style={pill()}>
              <Share2 size={14} /> {copied ? 'Link copied' : 'Share'}
            </button>
          </div>
        </div>

        <div style={{ position: 'relative', height: 'clamp(240px, 46vw, 440px)', background: 'linear-gradient(135deg, var(--hero-bg), var(--indigo))', borderRadius: '12px', overflow: 'hidden' }}>
          {item.image ? (
            <>
              <Image src={item.image.src} alt={item.title} fill priority sizes="(max-width: 1100px) 100vw, 1100px" style={{ objectFit: 'cover' }} />
              <button
                onClick={() => setZoomed(true)}
                aria-label="Zoom picture"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', background: 'none', border: 'none', cursor: 'zoom-in' }}
              />
            </>
          ) : (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px', color: 'var(--hero-text)' }}>
              <Landmark size={44} color="var(--marigold)" />
              <p style={{ fontSize: '13.5px' }}>We do not host a photo of this yet.</p>
              {item.viewUrl && (
                <a href={item.viewUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--marigold)' }}>
                  See the object at the museum <ExternalLink size={13} />
                </a>
              )}
            </div>
          )}
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '56px clamp(16px, 3vw, 28px) 18px', background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', color: '#fff', pointerEvents: 'none' }}>
            <span style={{ display: 'inline-block', fontSize: '11px', padding: '3px 10px', borderRadius: '999px', background: 'rgba(255,255,255,0.2)', marginBottom: '8px' }}>{categoryLabel}</span>
            <h1 className="font-display" style={{ fontSize: 'clamp(24px, 4.2vw, 38px)', lineHeight: 1.15 }}>{item.title}</h1>
            <p style={{ fontSize: '13px', opacity: 0.85, marginTop: '4px' }}>{item.period} · {item.place}</p>
          </div>
        </div>
        {item.image && (
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px' }}>
            Photo: {item.image.credit} · {item.image.licence} ·{' '}
            <a href={item.image.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--indigo)' }}>Source</a>
          </p>
        )}
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '24px clamp(16px, 4vw, 32px) 0', display: 'flex', flexWrap: 'wrap', gap: '28px', alignItems: 'flex-start' }}>
        <div style={{ flex: '2 1 420px', minWidth: 0 }}>
          <p style={{ fontSize: '16px', color: 'var(--ink)', lineHeight: 1.75, marginBottom: '26px' }}>{item.summary}</p>

          <section style={{ marginBottom: '26px' }}>
            <h2 className="font-display text-lg" style={{ color: 'var(--indigo)', marginBottom: '10px' }}>Think first</h2>
            <div className="flex flex-col gap-2">
              {item.think.map((t, i) => (
                <div key={t.prompt} style={{ ...card, padding: '14px' }}>
                  <p style={{ fontSize: '14.5px', color: 'var(--indigo)', fontWeight: 600, marginBottom: '8px' }}>{t.prompt}</p>
                  {revealed[i] ? (
                    <p style={{ fontSize: '14.5px', color: 'var(--ink)', lineHeight: 1.65 }}>{t.answer}</p>
                  ) : (
                    <button onClick={() => setRevealed((p) => ({ ...p, [i]: true }))} style={{ fontSize: '13px', color: 'var(--indigo)', background: 'none', border: '1px solid var(--border)', padding: '6px 14px', cursor: 'pointer', borderRadius: '999px' }}>
                      Reveal the answer
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section style={{ ...card, padding: '14px 16px', marginBottom: '26px', borderLeft: '4px solid var(--marigold)' }}>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Exam angle</p>
            <p style={{ fontSize: '14.5px', color: 'var(--ink)', lineHeight: 1.65 }}>{item.examAngle}</p>
          </section>

          <section>
            <h2 className="font-display text-lg" style={{ color: 'var(--indigo)', marginBottom: '10px' }}>Test yourself</h2>
            <div style={{ ...card, padding: '16px' }}>
              <p style={{ fontSize: '15px', color: 'var(--ink)', marginBottom: '12px' }}>{item.quiz.question}</p>
              <div className="flex flex-col gap-2">
                {item.quiz.options.map((option, oi) => {
                  let background = 'var(--paper)';
                  if (picked !== null && oi === item.quiz.correctIndex) background = 'var(--feedback-correct-bg)';
                  else if (picked === oi) background = 'var(--feedback-wrong-bg)';
                  return (
                    <button
                      key={option}
                      onClick={() => setPicked((p) => (p === null ? oi : p))}
                      style={{ padding: '11px 14px', textAlign: 'left', border: '1px solid var(--border)', borderRadius: '8px', background, color: 'var(--ink)', cursor: picked === null ? 'pointer' : 'default', fontSize: '14px' }}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {picked !== null && (
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '10px' }}>
                  {picked === item.quiz.correctIndex ? 'Correct.' : 'Not quite. The correct answer is highlighted.'}
                </p>
              )}
            </div>
          </section>
        </div>

        <aside style={{ flex: '1 1 280px', minWidth: 0 }}>
          <section style={{ ...card, marginBottom: '20px', overflow: 'hidden' }}>
            <h2 className="font-display" style={{ fontSize: '15px', color: 'var(--indigo)', padding: '12px 14px', borderBottom: '1px solid var(--border)' }}>Quick facts</h2>
            {item.facts.map((fact, i) => (
              <div key={fact.label} style={{ padding: '10px 14px', borderTop: i === 0 ? 'none' : '1px solid var(--border)' }}>
                <span style={{ display: 'block', fontSize: '11.5px', color: 'var(--text-muted)' }}>{fact.label}</span>
                <span style={{ display: 'block', fontSize: '14px', color: 'var(--ink)', marginTop: '1px' }}>{fact.value}</span>
              </div>
            ))}
          </section>

          {item.topics.length > 0 && (
            <section style={{ marginBottom: '20px' }}>
              <h2 className="font-display" style={{ fontSize: '15px', color: 'var(--indigo)', marginBottom: '8px' }}>Study this topic</h2>
              <div className="flex flex-col gap-2">
                {item.topics.map((topic) => {
                  const upscItem = upscItemFor(topic);
                  const c = countTopicContent([topic]);
                  const total = c.notes + c.questions + c.flashcards;
                  const inner = (
                    <>
                      <span style={{ display: 'block', fontSize: '14px', color: 'var(--indigo)', fontWeight: 600 }}>{topicLabel(topic)}</span>
                      <span style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                        {total > 0 ? `${c.notes} notes · ${c.questions} questions · ${c.flashcards} flashcards` : 'No material yet'}
                      </span>
                    </>
                  );
                  return upscItem ? (
                    <Link key={topic} href={`/exams/upsc-cse/topic/${upscItem.id}`} style={{ ...card, display: 'block', padding: '11px 14px', textDecoration: 'none' }}>
                      {inner}
                    </Link>
                  ) : (
                    <div key={topic} style={{ ...card, padding: '11px 14px' }}>{inner}</div>
                  );
                })}
              </div>
            </section>
          )}

          {related.length > 0 && (
            <section>
              <h2 className="font-display" style={{ fontSize: '15px', color: 'var(--indigo)', marginBottom: '8px' }}>Related pictures</h2>
              <div className="flex flex-col gap-2">
                {related.map((r) => (
                  <Link key={r.id} href={`/gallery/${r.id}`} style={{ ...card, display: 'flex', gap: '10px', alignItems: 'center', padding: '8px', textDecoration: 'none' }}>
                    <span style={{ position: 'relative', width: '56px', height: '56px', flexShrink: 0, borderRadius: '6px', overflow: 'hidden', background: 'linear-gradient(135deg, var(--hero-bg), var(--indigo))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {r.image ? <Image src={r.image.src} alt="" fill sizes="56px" style={{ objectFit: 'cover' }} /> : <Landmark size={20} color="var(--marigold)" />}
                    </span>
                    <span>
                      <span style={{ display: 'block', fontSize: '13.5px', color: 'var(--indigo)', fontWeight: 600 }}>{r.title}</span>
                      <span style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)' }}>{r.period}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </aside>
      </div>

      {zoomed && item.image && (
        <div
          onClick={() => setZoomed(false)}
          role="dialog"
          aria-label="Zoomed picture"
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', cursor: 'zoom-out' }}
        >
          <button onClick={() => setZoomed(false)} aria-label="Close" style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
            <X size={26} />
          </button>
          <div style={{ position: 'relative', width: 'min(1100px, 94vw)', height: '86vh' }}>
            <Image src={item.image.src} alt={item.title} fill sizes="94vw" style={{ objectFit: 'contain' }} />
          </div>
        </div>
      )}
    </main>
  );
}

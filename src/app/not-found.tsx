import Link from 'next/link';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <main style={{ padding: 'clamp(24px, 6vw, 64px) clamp(20px, 5vw, 48px)', maxWidth: '560px' }}>
      <div style={{ width: '56px', height: '56px', background: 'var(--hero-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '18px' }}>
        <Compass size={28} color="var(--marigold)" />
      </div>
      <p className="font-display" style={{ fontSize: '13px', letterSpacing: '2px', fontWeight: 700, color: 'var(--marigold-deep, var(--marigold))', marginBottom: '6px' }}>
        404
      </p>
      <h1 className="font-display text-2xl" style={{ color: 'var(--indigo)', marginBottom: '10px' }}>
        This page doesn&apos;t exist
      </h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.65, marginBottom: '24px' }}>
        The page may have moved, or the link may be out of date. Your preparation doesn&apos;t stop here — pick up where you left off:
      </p>
      <div className="flex flex-wrap gap-2">
        <Link href="/" style={{ padding: '10px 18px', background: 'var(--marigold)', color: 'var(--ink)', textDecoration: 'none', fontWeight: 600 }}>
          Go home
        </Link>
        <Link href="/exams/ssc-cgl" style={{ padding: '10px 18px', border: '1px solid var(--border)', color: 'var(--ink)', textDecoration: 'none' }}>
          SSC CGL
        </Link>
        <Link href="/exams/upsc-cse" style={{ padding: '10px 18px', border: '1px solid var(--border)', color: 'var(--ink)', textDecoration: 'none' }}>
          UPSC CSE
        </Link>
        <Link href="/arena" style={{ padding: '10px 18px', border: '1px solid var(--border)', color: 'var(--ink)', textDecoration: 'none' }}>
          Challenge Arena
        </Link>
      </div>
    </main>
  );
}

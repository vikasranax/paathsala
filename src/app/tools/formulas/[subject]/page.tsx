import { notFound } from 'next/navigation';
import { sheets } from '@/data/formulas';

export function generateStaticParams() {
  return Object.keys(sheets).map((subject) => ({ subject }));
}

export default async function FormulaPage({ params }: { params: Promise<{ subject: string }> }) {
  const { subject } = await params;
  const sheet = Object.hasOwn(sheets, subject) ? sheets[subject] : undefined;
  if (!sheet) notFound();
  return (
    <main style={{ maxWidth: 1000, margin: '0 auto', padding: 'clamp(14px, 4vw, 36px)' }}>
      <h1 className="font-display text-2xl" style={{ color: 'var(--indigo)', marginBottom: 16 }}>{sheet.title}</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: 12 }}>
        {sheet.groups.map(([heading, lines]) => (
          <section key={heading} style={{ border: '1px solid var(--border)', borderRadius: 14, background: 'var(--surface)', padding: 16, color: 'var(--ink)' }}>
            <h2 className="font-display" style={{ fontSize: 18, color: 'var(--indigo)', marginBottom: 8 }}>{heading}</h2>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 14 }}>
              {lines.split(';;').map((line) => <li key={line}>{line}</li>)}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}

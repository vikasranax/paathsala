'use client';

import Link from 'next/link';
import { Atom, Calculator, FlaskConical, Globe, Leaf, Puzzle, type LucideIcon } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

type Text = [en: string, hi: string];
type Block = { title: Text; Icon: LucideIcon; links: [href: string, label: Text][] };

const science: Block[] = [
  { title: ['Physics', 'भौतिकी'], Icon: Atom, links: [['/tools/physics', ['3D physics lab', '3D प्रयोगशाला']], ['/tools/formulas/physics', ['Formulas', 'सूत्र']]] },
  { title: ['Chemistry', 'रसायन'], Icon: FlaskConical, links: [['/tools/periodic-table', ['Periodic table and tricks', 'आवर्त सारणी और ट्रिक']], ['/tools/formulas/chemistry', ['Formulas', 'सूत्र']]] },
  { title: ['Biology', 'जीव विज्ञान'], Icon: Leaf, links: [['/tools/body', ['Body parts', 'शरीर के अंग']], ['/tools/plants', ['Plants', 'पौधे']]] },
];

const more: Block[] = [
  { title: ['Maths', 'गणित'], Icon: Calculator, links: [['/tools/formulas/maths', ['All formulas', 'सभी सूत्र']]] },
  { title: ['Aptitude and reasoning', 'योग्यता और तर्क'], Icon: Puzzle, links: [['/tools/formulas/aptitude', ['Shortcuts', 'शॉर्टकट']]] },
  { title: ['General studies', 'सामान्य अध्ययन'], Icon: Globe, links: [['/gallery/maps', ['State maps', 'राज्य मानचित्र']], ['/gallery/atlas', ['Atlas', 'एटलस']], ['/gallery', ['Picture gallery', 'चित्र दीर्घा']]] },
];

// Home page study blocks, grouped by subject.
export default function HomePlay() {
  const { locale } = useLanguage();
  const say = (text: Text) => text[locale === 'hi' ? 1 : 0];
  const section = (heading: Text, blocks: Block[]) => (
    <section style={{ marginTop: 28 }}>
      <h2 className="font-display" style={{ fontSize: 22, color: 'var(--indigo)', marginBottom: 10 }}>{say(heading)}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
        {blocks.map(({ title, Icon, links }) => (
          <div key={title[0]} style={{ padding: 18, borderRadius: 14, background: 'var(--hero-bg)', color: 'var(--hero-text)' }}>
            <h3 className="font-display" style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 19, marginBottom: 10 }}>
              <Icon size={24} color="var(--marigold)" aria-hidden="true" /> {say(title)}
            </h3>
            {links.map(([href, label]) => (
              <Link key={href} href={href} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderTop: '1px solid rgba(255,255,255,0.15)', color: 'var(--hero-text)', textDecoration: 'none', fontSize: 14 }}>
                <span>{say(label)}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <>
      {section(['Science', 'विज्ञान'], science)}
      {section(['More for your exams', 'परीक्षा के लिए और'], more)}
    </>
  );
}

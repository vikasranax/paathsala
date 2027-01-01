'use client';

import Link from 'next/link';
import { ArrowRight, Atom, HeartPulse, Leaf, Store } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

// Home page buttons for the character shop and the physics lab.
export default function HomePlay() {
  const { t } = useLanguage();
  const cards = [
    { href: '/shop', title: t('navShop'), text: t('shopCardText'), Icon: Store },
    { href: '/tools/physics', title: t('navLab'), text: t('labCardText'), Icon: Atom },
    { href: '/tools/plants', title: t('navPlants'), text: t('plantsCardText'), Icon: Leaf },
    { href: '/tools/body', title: t('navBody'), text: t('bodyCardText'), Icon: HeartPulse },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12, marginTop: 16 }}>
      {cards.map(({ href, title, text, Icon }) => (
        <Link key={href} href={href} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 18, borderRadius: 14, background: 'var(--hero-bg)', color: 'var(--hero-text)', textDecoration: 'none' }}>
          <Icon size={28} color="var(--marigold)" aria-hidden="true" />
          <span style={{ flex: 1 }}>
            <span className="font-display" style={{ display: 'block', fontSize: 19 }}>{title}</span>
            <span style={{ display: 'block', fontSize: 13, opacity: 0.85 }}>{text}</span>
          </span>
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}

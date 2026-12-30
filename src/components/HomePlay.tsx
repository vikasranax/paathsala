'use client';

import Link from 'next/link';
import { ArrowRight, Store } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

// Home page button for the character shop (the Arena already has its own).
export default function HomePlay() {
  const { t } = useLanguage();
  return (
    <Link href="/shop" style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 16, padding: 18, borderRadius: 14, background: 'var(--hero-bg)', color: 'var(--hero-text)', textDecoration: 'none' }}>
      <Store size={28} color="var(--marigold)" aria-hidden="true" />
      <span style={{ flex: 1 }}>
        <span className="font-display" style={{ display: 'block', fontSize: 19 }}>{t('navShop')}</span>
        <span style={{ display: 'block', fontSize: 13, opacity: 0.85 }}>{t('shopCardText')}</span>
      </span>
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  );
}

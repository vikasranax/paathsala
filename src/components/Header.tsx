'use client';

import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { useRouter } from 'next/navigation';
import { Home, Landmark, LogIn, LogOut, Menu, Moon, Sun, Store, Swords, FlaskConical, Trophy, User, X } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useLanguage } from '@/lib/LanguageContext';
import { useTheme } from '@/lib/ThemeContext';
import { localeNames, Locale } from '@/lib/i18n';
import GuardedLink from 'next/link';

const linkStyle: CSSProperties = { fontSize: '14px', color: 'var(--indigo)', textDecoration: 'none' };

const controlButtonStyle: CSSProperties = {
  border: '1px solid var(--indigo)',
  color: 'var(--indigo)',
  background: 'none',
  padding: '5px 8px',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
};

export default function Header() {
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { locale, setLocale, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUserId(session?.user.id ?? null);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user.id ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  // While the menu is open the page behind it does not scroll, and Escape closes it.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setMenuOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  async function handleLogout() {
    setMenuOpen(false);
    await supabase.auth.signOut();
    router.push('/login');
  }

  const links = [
    { href: '/', label: t('home'), icon: Home },
    { href: '/leaderboard', label: t('navLeaderboard'), icon: Trophy },
    { href: '/arena', label: t('navArena'), icon: Swords },
    { href: '/shop', label: t('navShop'), icon: Store },
    { href: '/tools/periodic-table', label: t('navTable'), icon: FlaskConical },
    { href: '/gallery', label: t('navGallery'), icon: Landmark },
    userId ? { href: '/profile', label: t('profile'), icon: User } : { href: '/login', label: t('login'), icon: LogIn },
  ];

  return (
    <header style={{ background: 'var(--paper)', borderBottom: '1px solid var(--border)' }}>
      <div className="header-bar">
        <GuardedLink
          href="/"
          style={{ fontFamily: 'var(--font-khand), sans-serif', fontSize: '22px', fontWeight: 700, color: 'var(--marigold)', textDecoration: 'none' }}
        >
          पाठशाला
        </GuardedLink>

        <div className="header-right">
          <nav className="nav-desktop">
            {links.map((l) => (
              <GuardedLink key={l.href} href={l.href} style={linkStyle}>
                {l.label}
              </GuardedLink>
            ))}
            {userId && (
              <button onClick={handleLogout} title={t('logout')} aria-label={t('logout')} style={{ ...controlButtonStyle, border: 'none', padding: 0 }}>
                <LogOut size={15} />
              </button>
            )}
          </nav>

          <select
            value={locale}
            onChange={(e) => setLocale(e.target.value as Locale)}
            aria-label={t('languageLabel')}
            style={{ fontSize: '13px', border: '1px solid var(--indigo)', color: 'var(--indigo)', background: 'var(--paper)', padding: '5px 6px' }}
          >
            {Object.entries(localeNames).map(([code, name]) => (
              <option key={code} value={code}>{name}</option>
            ))}
          </select>

          <button onClick={toggleTheme} style={controlButtonStyle} title={t('toggleTheme')} aria-label={t('toggleTheme')}>
            {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          </button>

          <button
            className="nav-toggle"
            onClick={() => setMenuOpen(true)}
            style={controlButtonStyle}
            aria-label={t('menu')}
            aria-expanded={menuOpen}
          >
            <Menu size={15} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <>
          <div className="drawer-backdrop" onClick={() => setMenuOpen(false)} aria-hidden="true" />
          <nav className="drawer" aria-label={t('menu')}>
            <div className="drawer-top">
              <span className="drawer-brand">पाठशाला</span>
              <button className="drawer-close" onClick={() => setMenuOpen(false)} aria-label={t('closeMenu')}>
                <X size={18} />
              </button>
            </div>
            <div className="drawer-links" onClick={() => setMenuOpen(false)}>
              {links.map((l) => {
                const LinkIcon = l.icon;
                return (
                  <GuardedLink key={l.href} href={l.href} className="drawer-link">
                    <LinkIcon size={18} /> {l.label}
                  </GuardedLink>
                );
              })}
            </div>
            {userId && (
              <button className="drawer-link drawer-logout" onClick={handleLogout}>
                <LogOut size={18} /> {t('logout')}
              </button>
            )}
          </nav>
        </>
      )}
    </header>
  );
}

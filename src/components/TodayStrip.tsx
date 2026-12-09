'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, Flame, PenLine, Swords } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { getProfile } from '@/lib/streak';
import { streakToShow, todayIST } from '@/lib/streakMath';
import { useLanguage } from '@/lib/LanguageContext';

type StreakInfo = { count: number; doneToday: boolean };

export default function TodayStrip({ examId }: { examId: string }) {
  const { t } = useLanguage();
  const [loaded, setLoaded] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [streak, setStreak] = useState<StreakInfo | null>(null);

  useEffect(() => {
    let alive = true;
    async function load() {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!alive) return;
      if (!session) {
        setLoaded(true);
        return;
      }
      setLoggedIn(true);
      const profile = await getProfile(session.user.id);
      if (!alive) return;
      if (profile) {
        setStreak({
          count: streakToShow(profile.last_completed ?? null, profile.streak_count ?? 0),
          doneToday: profile.last_completed === todayIST(),
        });
      }
      setLoaded(true);
    }
    load();
    return () => {
      alive = false;
    };
  }, []);

  let streakTitle = t('streakLogin');
  let streakHint = '';
  if (loggedIn && streak) {
    streakTitle = t('streakDays', { count: streak.count });
    streakHint = streak.doneToday ? t('streakDoneToday') : streak.count > 0 ? t('streakNotYet') : t('streakFirst');
  } else if (!loaded) {
    streakTitle = '…';
  }

  return (
    <div className="ts-grid">
      <style>{css}</style>
      <Link href={`/exams/${examId}/quiz`} className="ts-card ts-primary">
        <span className="ts-ico"><PenLine size={20} /></span>
        <span className="ts-body">
          <span className="ts-title">{t('toolQuiz')}</span>
          <span className="ts-hint">{t('hintQuiz')}</span>
        </span>
        <ArrowRight size={18} />
      </Link>

      <Link href={loggedIn ? '/profile' : '/login'} className="ts-card">
        <span className={`ts-ico ts-fire${streak?.doneToday ? ' ts-fire-on' : ''}`}><Flame size={20} /></span>
        <span className="ts-body">
          <span className="ts-title">{streakTitle}</span>
          {streakHint && <span className="ts-hint">{streakHint}</span>}
        </span>
      </Link>

      <Link href="/arena" className="ts-card">
        <span className="ts-ico"><Swords size={20} /></span>
        <span className="ts-body">
          <span className="ts-title">{t('arenaTitle')}</span>
          <span className="ts-hint">{t('arenaTile')}</span>
        </span>
        <ArrowRight size={18} />
      </Link>
    </div>
  );
}

const css = `
.ts-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px}
.ts-card{display:flex;align-items:center;gap:14px;padding:16px 18px;border:1px solid var(--border);border-radius:14px;background:var(--surface);color:var(--indigo);text-decoration:none;transition:transform .12s ease,box-shadow .12s ease}
.ts-card:hover{transform:translateY(-3px);box-shadow:0 10px 24px rgba(0,0,0,.14)}
.ts-ico{width:42px;height:42px;flex-shrink:0;display:flex;align-items:center;justify-content:center;border-radius:12px;background:var(--hero-bg);color:var(--marigold)}
.ts-body{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}
.ts-title{font-family:var(--font-space-grotesk,sans-serif);font-size:16px;font-weight:600;line-height:1.35}
.ts-hint{font-size:12.5px;line-height:1.45;color:var(--text-muted)}
.ts-primary{background:var(--marigold);border-color:var(--marigold);color:var(--ink)}
.ts-primary .ts-hint{color:var(--ink);opacity:.8}
.ts-primary .ts-ico{background:rgba(0,0,0,.15);color:var(--ink)}
.ts-fire-on{background:var(--marigold);color:var(--ink)}
`;

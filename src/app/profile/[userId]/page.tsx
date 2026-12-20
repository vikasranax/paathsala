'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { getProfile } from '@/lib/streak';
import { getPublicContact } from '@/lib/profileContact';
import { streakToShow, todayIST } from '@/lib/streakMath';
import { bannerArtMap } from '@/components/BannerArt';
import StreakHeatmap from '@/components/StreakHeatmap';
import EarnedBadges from '@/components/EarnedBadges';
import { exams } from '@/data/exams';
import { examMeta } from '@/data/examMeta';
import { useLanguage } from '@/lib/LanguageContext';
import { useTr } from '@/lib/useTr';
import { Calendar, ClipboardList, Flame, Link2, Mail, MapPin, MessageSquare, PenLine } from 'lucide-react';

// What a student's profile shows to somebody else. City and email come from the server and
// only when the student switched them on.
type PublicProfile = {
  display_name: string;
  streak_count: number;
  last_completed?: string | null;
  completed_dates?: string[];
  avatar_url?: string | null;
  banner_id?: string;
  bio?: string;
  show_on_leaderboard?: boolean;
  created_at?: string;
  chosen_exams?: string[];
  total_quizzes_completed?: number;
  total_mocks_completed?: number;
  forum_post_count?: number;
  resources_shared_count?: number;
};

export default function PublicProfilePage() {
  const params = useParams<{ userId: string }>();
  const router = useRouter();
  const { t, locale } = useLanguage();
  const tr = useTr();
  const [profile, setProfile] = useState<PublicProfile | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [contact, setContact] = useState<{ city: string | null; contactEmail: string | null }>({ city: null, contactEmail: null });

  useEffect(() => {
    let alive = true;
    async function load() {
      // Your own profile has its own page, with the edit buttons.
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session?.user.id === params.userId) {
        router.replace('/profile');
        return;
      }
      const data = await getProfile(params.userId);
      if (!alive) return;
      if (!data) {
        setNotFound(true);
        return;
      }
      setProfile(data);
      const shown = await getPublicContact(params.userId);
      if (alive) setContact(shown);
    }
    load();
    return () => {
      alive = false;
    };
  }, [params.userId, router]);

  if (notFound) return <main className="home-main" style={{ padding: '48px' }}>{t('profileNotFound')}</main>;
  if (!profile) return <main className="home-main" style={{ padding: '48px' }}>{t('loadingText')}</main>;

  const initial = profile.display_name.charAt(0).toUpperCase();
  const BannerArt = bannerArtMap[profile.banner_id ?? 'marigold'] ?? bannerArtMap.marigold;
  const joined = profile.created_at
    ? new Date(profile.created_at).toLocaleDateString(locale === 'hi' ? 'hi-IN' : 'en-IN', { month: 'short', year: 'numeric' })
    : '';
  const chosenExams = profile.chosen_exams ?? [];
  const doneToday = profile.last_completed === todayIST();
  const shownStreak = streakToShow(profile.last_completed ?? null, profile.streak_count);
  const totalQuizzes = profile.total_quizzes_completed ?? 0;
  const totalMocks = profile.total_mocks_completed ?? 0;
  const forumPosts = profile.forum_post_count ?? 0;
  const resourcesShared = profile.resources_shared_count ?? 0;
  const stats = [
    { label: t('statQuizzes'), value: totalQuizzes, icon: PenLine },
    { label: t('statMocks'), value: totalMocks, icon: ClipboardList },
    { label: t('statForum'), value: forumPosts, icon: MessageSquare },
    { label: t('statResources'), value: resourcesShared, icon: Link2 },
  ];

  return (
    <div>
      <style>{css}</style>

      <div className="pf-banner">
        <BannerArt />
        <div className="skyline pf-skyline" aria-hidden="true" />
      </div>

      <main className="home-main pf-wrap">
        <section className="pf-head">
          <div className="pf-avatar" style={profile.avatar_url ? { backgroundImage: `url(${profile.avatar_url})` } : { background: 'var(--hero-bg)' }}>
            {!profile.avatar_url && initial}
          </div>

          <div className="pf-who">
            <h1 className="font-display pf-name">{profile.display_name}</h1>
            {profile.bio && <p className="pf-bio">{profile.bio}</p>}
            <div className="pf-meta">
              {contact.city && (
                <span><MapPin size={14} /> {contact.city}</span>
              )}
              {contact.contactEmail && (
                <span><Mail size={14} /> {contact.contactEmail}</span>
              )}
              {joined && (
                <span><Calendar size={14} /> {t('joinedOn', { date: joined })}</span>
              )}
            </div>
          </div>

          <div className="pf-actions">
            <span className={`pf-lb${profile.show_on_leaderboard ? ' pf-lb-on' : ''}`}>
              {profile.show_on_leaderboard ? `● ${t('onLeaderboardOn')}` : `○ ${t('onLeaderboardOff')}`}
            </span>
          </div>
        </section>

        <div className="pf-grid">
          <div className="pf-main">
            <section className="pf-card">
              <div className="pf-streak-top">
                <div className="pf-streak-id">
                  <span className={`pf-flame${doneToday ? ' pf-flame-on' : ''}`}><Flame size={22} /></span>
                  <span>
                    <span className="pf-streak-n">{t('streakDays', { count: shownStreak })}</span>
                    {doneToday && <span className="pf-streak-sub">{t('streakDoneToday')}</span>}
                  </span>
                </div>
              </div>
              <StreakHeatmap completedDates={profile.completed_dates ?? []} />
            </section>

            <section className="pf-stats">
              {stats.map(({ label, value, icon: StatIcon }) => (
                <div key={label} className="pf-stat">
                  <span className="pf-stat-ico"><StatIcon size={18} /></span>
                  <span>
                    <span className="pf-stat-n">{value}</span>
                    <span className="pf-stat-l">{label}</span>
                  </span>
                </div>
              ))}
            </section>

            <section className="pf-card">
              <h2 className="font-display pf-h">{t('badgesTitle')}</h2>
              <EarnedBadges stats={{ streak: profile.streak_count, totalQuizzes, totalMocks, forumPosts, resourcesShared }} />
            </section>
          </div>

          <aside className="pf-side">
            <section className="pf-card">
              <h2 className="font-display pf-h">{t('preparingFor')}</h2>
              {chosenExams.length === 0 ? (
                <p className="pf-bio" style={{ marginTop: 0 }}>{t('noExamsListed')}</p>
              ) : (
                <ul className="pf-exams">
                  {chosenExams.map((id) => {
                    const exam = exams.find((e) => e.id === id);
                    const Icon = examMeta[id]?.icon;
                    return (
                      <li key={id}>
                        <span className="pf-stat-ico">{Icon && <Icon size={18} />}</span>
                        <span className="pf-exam-name">{exam ? tr(exam.name) : id}</span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}

const css = `
.pf-banner{position:relative;width:100%;height:clamp(120px,20vw,190px);overflow:hidden}
.pf-skyline{position:absolute;left:0;right:0;bottom:-1px;height:clamp(46px,8vw,84px);background:var(--paper);pointer-events:none}
.pf-wrap{max-width:1180px;margin:0 auto;padding:0 clamp(16px,4vw,36px) 56px}
.pf-head{position:relative;display:flex;flex-wrap:wrap;align-items:flex-end;gap:16px 22px;margin-top:calc(-1 * clamp(54px,8vw,76px))}
.pf-avatar{flex-shrink:0;width:clamp(104px,16vw,148px);height:clamp(104px,16vw,148px);border-radius:50%;border:4px solid var(--paper);display:flex;align-items:center;justify-content:center;font-family:var(--font-space-grotesk),sans-serif;font-size:56px;color:var(--marigold);background-size:cover;background-position:center;box-shadow:0 6px 18px rgba(0,0,0,.18)}
.pf-who{flex:1 1 260px;min-width:0;padding:calc(clamp(54px,8vw,76px) + 10px) 0 6px}
.pf-name{font-size:clamp(24px,3.4vw,32px);line-height:1.2;color:var(--indigo);overflow-wrap:anywhere}
.pf-bio{font-size:14px;line-height:1.6;color:var(--text-muted);margin-top:4px;max-width:60ch;overflow-wrap:anywhere}
.pf-meta{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:10px}
.pf-meta span{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--text-muted);overflow-wrap:anywhere}
.pf-actions{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;padding-bottom:8px}
.pf-lb{font-size:12.5px;color:var(--text-muted)}
.pf-lb-on{color:var(--leaf)}
.pf-grid{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:24px;align-items:start;margin-top:22px}
.pf-main{display:flex;flex-direction:column;gap:20px;min-width:0}
.pf-card{border:1px solid var(--border);background:var(--surface);border-radius:14px;padding:18px}
.pf-h{font-size:18px;color:var(--indigo);margin:0 0 12px}
.pf-streak-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px}
.pf-streak-id{display:flex;align-items:center;gap:14px}
.pf-flame{width:48px;height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:var(--hero-bg);color:var(--marigold)}
.pf-flame-on{background:var(--marigold);color:var(--ink)}
.pf-streak-n{display:block;font-family:var(--font-space-grotesk),sans-serif;font-size:21px;font-weight:700;line-height:1.3;color:var(--indigo)}
.pf-streak-sub{display:block;font-size:12.5px;line-height:1.5;color:var(--text-muted)}
.pf-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.pf-stat{display:flex;align-items:center;gap:12px;padding:14px 16px;border:1px solid var(--border);border-radius:14px;background:var(--surface)}
.pf-stat-ico{width:40px;height:40px;flex-shrink:0;display:flex;align-items:center;justify-content:center;border-radius:12px;background:var(--hero-bg);color:var(--marigold)}
.pf-stat-n{display:block;font-family:var(--font-space-grotesk),sans-serif;font-size:22px;font-weight:700;line-height:1.2;color:var(--indigo)}
.pf-stat-l{display:block;font-size:12px;color:var(--text-muted)}
.pf-exams{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}
.pf-exams li{display:flex;align-items:center;gap:12px}
.pf-exam-name{font-size:14.5px;font-weight:600;color:var(--indigo)}
@media (max-width:980px){.pf-grid{grid-template-columns:minmax(0,1fr)}}
@media (max-width:780px){.pf-who{padding-top:0}}
`;

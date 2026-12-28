'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { supabase } from '@/lib/supabase';
import { getProfile } from '@/lib/streak';
import { getOwnContact } from '@/lib/profileContact';
import { streakToShow, todayIST } from '@/lib/streakMath';
import { uploadAvatar } from '@/lib/avatar';
import { bannerArtMap } from '@/components/BannerArt';
import StreakHeatmap from '@/components/StreakHeatmap';
import SettingsModal from '@/components/SettingsModal';
import BannerPicker from '@/components/BannerPicker';
import EarnedBadges from '@/components/EarnedBadges';
import ExamsPanel from '@/components/ExamsPanel';
import { exams } from '@/data/exams';
import { useLanguage } from '@/lib/LanguageContext';
import { useTr } from '@/lib/useTr';
import { Calendar, Camera, ClipboardList, Flame, Link2, Mail, MapPin, MessageSquare, Pencil, PenLine, Settings } from 'lucide-react';

export default function ProfilePage() {
  const router = useRouter();
  const { t, locale } = useLanguage();
  const tr = useTr();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [userId, setUserId] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [bannerId, setBannerId] = useState('marigold');
  const [bio, setBio] = useState('');
  const [city, setCity] = useState('');
  const [contactLoaded, setContactLoaded] = useState(false);
  const [contactEmail, setContactEmail] = useState('');
  const [showCity, setShowCity] = useState(false);
  const [showEmail, setShowEmail] = useState(false);
  const [streak, setStreak] = useState(0);
  const [lastCompleted, setLastCompleted] = useState<string | null>(null);
  const [completedDates, setCompletedDates] = useState<string[]>([]);
  const [doneToday, setDoneToday] = useState(false);
  const [onLeaderboard, setOnLeaderboard] = useState(false);
  const [chosenExams, setChosenExams] = useState<string[]>([]);
  const [totalQuizzes, setTotalQuizzes] = useState(0);
  const [totalMocks, setTotalMocks] = useState(0);
  const [forumPosts, setForumPosts] = useState(0);
  const [resourcesShared, setResourcesShared] = useState(0);
  const [loading, setLoading] = useState(true);
  const [avatarError, setAvatarError] = useState('');
  const [joinedRaw, setJoinedRaw] = useState('');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [bannerPickerOpen, setBannerPickerOpen] = useState(false);

  useEffect(() => {
    async function load() {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) {
        router.push('/login');
        return;
      }
      setUserId(session.user.id);

      let profile = await getProfile(session.user.id);
      if (!profile) {
        const fallbackName = 'Student';
        await supabase.from('profiles').insert({ id: session.user.id, display_name: fallbackName });
        profile = await getProfile(session.user.id);
      }

      if (profile) {
        setDisplayName(profile.display_name);
        setAvatarUrl(profile.avatar_url ?? null);
        setBannerId(profile.banner_id ?? 'marigold');
        setBio(profile.bio ?? '');
        const contact = await getOwnContact();
        setContactLoaded(contact !== null);
        setCity(contact?.city ?? '');
        setContactEmail(contact?.contactEmail ?? '');
        setShowCity(profile.show_city ?? false);
        setShowEmail(profile.show_email ?? false);
        setStreak(profile.streak_count ?? 0);
        setLastCompleted(profile.last_completed ?? null);
        setCompletedDates(profile.completed_dates ?? []);
        setOnLeaderboard(profile.show_on_leaderboard ?? false);
        setChosenExams(profile.chosen_exams ?? []);
        setTotalQuizzes(profile.total_quizzes_completed ?? 0);
        setTotalMocks(profile.total_mocks_completed ?? 0);
        setForumPosts(profile.forum_post_count ?? 0);
        setResourcesShared(profile.resources_shared_count ?? 0);
        // Study days follow Indian time, the same as on the server.
        setDoneToday(profile.last_completed === todayIST());
        setJoinedRaw(profile.created_at ?? '');
      }
      setLoading(false);
    }
    load();
  }, [router]);

  async function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!userId || !e.target.files?.[0]) return;
    setAvatarError('');
    const result = await uploadAvatar(userId, e.target.files[0]);
    if (result.error) {
      setAvatarError(result.error);
      return;
    }
    if (result.url) setAvatarUrl(result.url);
  }

  if (loading) return <main className="home-main" style={{ padding: '48px' }}>{t('loadingText')}</main>;

  const initial = displayName.charAt(0).toUpperCase();
  const BannerArt = bannerArtMap[bannerId] ?? bannerArtMap.marigold;
  const firstName = displayName.split(' ')[0] || displayName;
  const shownStreak = streakToShow(lastCompleted, streak);
  const joined = joinedRaw ? new Date(joinedRaw).toLocaleDateString(locale === 'hi' ? 'hi-IN' : 'en-IN', { month: 'short', year: 'numeric' }) : '';
  const buddyMessage = doneToday ? t('buddyDone', { name: firstName }) : chosenExams.length === 0 ? t('buddyPick', { name: firstName }) : t('buddyQuiz', { name: firstName });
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
        <button className="pf-bannerbtn" onClick={() => setBannerPickerOpen(true)} title={t('changeBanner')} aria-label={t('changeBanner')}>
          <Pencil size={14} />
        </button>
      </div>

      <main className="home-main pf-wrap">
        <section className="pf-head">
          <div className="pf-avatar-wrap">
            <div className="pf-avatar" style={avatarUrl ? { backgroundImage: `url(${avatarUrl})` } : { background: 'var(--hero-bg)' }}>
              {!avatarUrl && initial}
            </div>
            <button className="pf-cam" onClick={() => fileInputRef.current?.click()} title={t('changePhoto')} aria-label={t('changePhoto')}>
              <Camera size={15} color="var(--ink)" />
            </button>
            <input ref={fileInputRef} type="file" accept="image/jpeg" onChange={handleAvatarChange} style={{ display: 'none' }} />
          </div>

          <div className="pf-who">
            <h1 className="font-display pf-name">{displayName}</h1>
            {bio && <p className="pf-bio">{bio}</p>}
            <div className="pf-meta">
              {showCity && city && (
                <span><MapPin size={14} /> {city}</span>
              )}
              {showEmail && contactEmail && (
                <span><Mail size={14} /> {contactEmail}</span>
              )}
              {joined && (
                <span><Calendar size={14} /> {t('joinedOn', { date: joined })}</span>
              )}
            </div>
            {avatarError && <p style={{ color: 'var(--feedback-wrong-text)', fontSize: '12px', marginTop: '8px' }}>{avatarError}</p>}
          </div>

          <div className="pf-actions">
            <span className={`pf-lb${onLeaderboard ? ' pf-lb-on' : ''}`}>{onLeaderboard ? `● ${t('onLeaderboardOn')}` : `○ ${t('onLeaderboardOff')}`}</span>
            <button className="pf-btn" onClick={() => setSettingsOpen(true)}>
              <Settings size={14} /> {t('editProfile')}
            </button>
          </div>
        </section>

        <section className="pf-buddy">
          <Image className="pf-buddy-face" src="/hints/hint-b.webp" alt="" width={72} height={72} />
          <div className="pf-bubble">
            <p>{buddyMessage}</p>
            {!doneToday && chosenExams.length > 0 && (
              <Link href={`/exams/${chosenExams[0]}/quiz`} className="pf-cta">{t('toolQuiz')} →</Link>
            )}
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
                    <span className="pf-streak-sub">
                      {doneToday ? t('streakDoneToday') : chosenExams.length === 0 ? t('pickToStart') : shownStreak > 0 ? t('streakNotYet') : t('streakFirst')}
                    </span>
                  </span>
                </div>
                {!doneToday && chosenExams.length > 0 && (
                  <div className="pf-quizlinks">
                    {chosenExams.slice(0, 3).map((id) => {
                      const exam = exams.find((e) => e.id === id);
                      return (
                        <Link key={id} href={`/exams/${id}/quiz`} className="pf-cta">
                          {t('quizFor', { name: exam ? tr(exam.name) : id })}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
              <StreakHeatmap completedDates={completedDates} />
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
              <EarnedBadges stats={{ streak, totalQuizzes, totalMocks, forumPosts, resourcesShared }} />
            </section>
          </div>

          <aside className="pf-side">
            <ExamsPanel userId={userId!} chosenExams={chosenExams} onChange={setChosenExams} />
          </aside>
        </div>
      </main>

      {settingsOpen && userId && (
        <SettingsModal
          userId={userId}
          contactLoaded={contactLoaded}
          initial={{ displayName, bio, city, contactEmail, showCity, showEmail, onLeaderboard }}
          onClose={() => setSettingsOpen(false)}
          onSaved={(updates) => {
            if (updates.displayName !== undefined) setDisplayName(updates.displayName);
            if (updates.bio !== undefined) setBio(updates.bio);
            if (updates.city !== undefined) setCity(updates.city);
            if (updates.contactEmail !== undefined) setContactEmail(updates.contactEmail);
            if (updates.showCity !== undefined) setShowCity(updates.showCity);
            if (updates.showEmail !== undefined) setShowEmail(updates.showEmail);
            if (updates.onLeaderboard !== undefined) setOnLeaderboard(updates.onLeaderboard);
          }}
        />
      )}

      {bannerPickerOpen && userId && (
        <BannerPicker userId={userId} current={bannerId} onClose={() => setBannerPickerOpen(false)} onSelect={setBannerId} />
      )}
    </div>
  );
}

const css = `
.pf-banner{position:relative;width:100%;height:clamp(120px,20vw,190px);overflow:hidden}
.pf-skyline{position:absolute;left:0;right:0;bottom:-1px;height:clamp(46px,8vw,84px);background:var(--paper);pointer-events:none}
.pf-bannerbtn{position:absolute;top:12px;right:12px;width:34px;height:34px;border:none;border-radius:50%;background:rgba(0,0,0,.45);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}
.pf-wrap{max-width:1180px;margin:0 auto;padding:0 clamp(16px,4vw,36px) 56px}
.pf-head{position:relative;display:flex;flex-wrap:wrap;align-items:flex-end;gap:16px 22px;margin-top:calc(-1 * clamp(54px,8vw,76px))}
.pf-avatar-wrap{position:relative;flex-shrink:0}
.pf-avatar{width:clamp(104px,16vw,148px);height:clamp(104px,16vw,148px);border-radius:50%;border:4px solid var(--paper);display:flex;align-items:center;justify-content:center;font-family:var(--font-space-grotesk),sans-serif;font-size:56px;color:var(--marigold);background-size:cover;background-position:center;box-shadow:0 6px 18px rgba(0,0,0,.18)}
.pf-cam{position:absolute;bottom:4px;right:4px;width:34px;height:34px;border-radius:50%;background:var(--marigold);border:2px solid var(--paper);display:flex;align-items:center;justify-content:center;cursor:pointer}
.pf-who{flex:1 1 260px;min-width:0;padding:calc(clamp(54px,8vw,76px) + 10px) 0 6px}
.pf-name{font-size:clamp(24px,3.4vw,32px);line-height:1.2;color:var(--indigo)}
.pf-bio{font-size:14px;line-height:1.6;color:var(--text-muted);margin-top:4px;max-width:60ch}
.pf-meta{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:10px}
.pf-meta span{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--text-muted)}
.pf-actions{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;padding-bottom:8px}
.pf-lb{font-size:12.5px;color:var(--text-muted)}
.pf-lb-on{color:var(--leaf)}
.pf-btn{display:inline-flex;align-items:center;gap:7px;font-size:13.5px;font-weight:600;padding:9px 18px;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--indigo);cursor:pointer}
.pf-btn:hover{border-color:var(--indigo)}
.pf-buddy{display:flex;align-items:flex-end;gap:14px;margin-top:22px}
.pf-buddy-face{flex-shrink:0;width:72px;height:72px;border-radius:50%;border:3px solid var(--marigold);background:var(--surface);object-fit:cover}
.pf-bubble{position:relative;flex:1;min-width:0;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 16px;padding:14px 18px;border:1px solid var(--border);border-radius:16px 16px 16px 4px;background:var(--surface);font-size:14.5px;line-height:1.6;color:var(--ink)}
.pf-bubble::before{content:'';position:absolute;left:-7px;bottom:16px;width:12px;height:12px;background:var(--surface);border-left:1px solid var(--border);border-bottom:1px solid var(--border);transform:rotate(45deg)}
.pf-cta{display:inline-flex;align-items:center;padding:8px 16px;border-radius:999px;background:var(--marigold);color:var(--ink);font-size:13px;font-weight:600;text-decoration:none;white-space:nowrap}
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
.pf-quizlinks{display:flex;flex-wrap:wrap;gap:8px}
.pf-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.pf-stat{display:flex;align-items:center;gap:12px;padding:14px 16px;border:1px solid var(--border);border-radius:14px;background:var(--surface)}
.pf-stat-ico{width:40px;height:40px;flex-shrink:0;display:flex;align-items:center;justify-content:center;border-radius:12px;background:var(--hero-bg);color:var(--marigold)}
.pf-stat-n{display:block;font-family:var(--font-space-grotesk),sans-serif;font-size:22px;font-weight:700;line-height:1.2;color:var(--indigo)}
.pf-stat-l{display:block;font-size:12px;color:var(--text-muted)}
@media (max-width:980px){.pf-grid{grid-template-columns:minmax(0,1fr)}}
@media (max-width:780px){.pf-who{padding-top:0}}
`;

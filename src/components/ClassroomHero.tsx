'use client';

import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, GraduationCap, Lightbulb, Megaphone, Sparkles, TrendingUp } from 'lucide-react';
import { heroScenes, SCENE_HOURS } from '@/data/heroScenes';
import { boardMessages } from '@/data/boardMessages';
import type { BoardKind } from '@/data/boardMessages';
import { boardMessagesHi } from '@/data/boardMessagesHi';
import { useLanguage } from '@/lib/LanguageContext';

const PERIOD = SCENE_HOURS * 3600 * 1000;
const ROTATE_MS = 5000;
const blockNow = () => Math.floor(Date.now() / PERIOD);

const kindIcons: Record<BoardKind, ReactNode> = {
  trick: <Lightbulb size={15} />,
  remember: <BookOpen size={15} />,
  notice: <Megaphone size={15} />,
  tip: <Sparkles size={15} />,
};

const kindKeys: Record<BoardKind, string> = {
  trick: 'kindTrick',
  remember: 'kindRemember',
  notice: 'kindNotice',
  tip: 'kindTip',
};

export default function ClassroomHero({ startHref = '#exams' }: { startHref?: string }) {
  const { t, locale } = useLanguage();
  const [ready, setReady] = useState(false);
  const [still, setStill] = useState(false);
  const [paused, setPaused] = useState(false);
  const [block, setBlock] = useState<number | null>(null);
  const [broken, setBroken] = useState<string[]>([]);
  const [msgIndex, setMsgIndex] = useState(0);
  const startX = useRef<number | null>(null);

  // Pick the teacher and the first board message from the clock, after the page has loaded.
  useEffect(() => {
    const id = window.setTimeout(() => {
      const b = blockNow();
      setBlock(b);
      setMsgIndex(b % boardMessages.length);
      setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      setReady(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  // Swap the teacher when the next time block starts, even if the page stays open.
  useEffect(() => {
    if (block === null) return;
    const delay = Math.max((block + 1) * PERIOD - Date.now(), 1000);
    const id = window.setTimeout(() => setBlock(blockNow()), delay);
    return () => window.clearTimeout(id);
  }, [block]);

  // The board changes by itself every 5 seconds. It waits while someone is reading or touching it.
  useEffect(() => {
    if (!ready || paused || still) return;
    const id = window.setTimeout(() => setMsgIndex((i) => (i + 1) % boardMessages.length), ROTATE_MS);
    return () => window.clearTimeout(id);
  }, [ready, paused, still, msgIndex]);

  const scenes = heroScenes.filter((s) => !broken.includes(s.id));
  const scene = block !== null && scenes.length > 0 ? scenes[block % scenes.length] : null;

  const base = boardMessages[msgIndex % boardMessages.length];
  const hi = locale === 'hi' ? boardMessagesHi[base.id] : undefined;
  const msg = { ...base, title: hi?.title ?? base.title, body: hi?.body ?? base.body, example: hi ? hi.example : base.example };
  const step = (delta: number) => setMsgIndex((i) => (i + delta + boardMessages.length) % boardMessages.length);

  return (
    <section className={`ch-hero${ready ? ' ch-ready' : ''}`} aria-label="पाठशाला">
      <style>{css}</style>
      <div className="ch-floor" aria-hidden="true" />
      <div className="skyline ch-skyline" aria-hidden="true" />
      <div className={`ch-inner${scene ? '' : ' ch-noteacher'}`}>
        <div className="ch-copy">
          <h1 className="ch-logo">पाठशाला</h1>
          <p className="ch-tagline">{t('tagline')}</p>
          <p className="ch-sub">{t('heroDesc')}</p>
          <div className="ch-cta">
            <Link href={startHref} className="ch-btn ch-btn-main">{t('heroStart')}</Link>
            <Link href="/arena" className="ch-btn ch-btn-line">{t('heroChallenge')}</Link>
          </div>
        </div>

        <div className="ch-boardwrap ch-fade">
          <div
            className="ch-board"
            role="group"
            aria-roledescription="carousel"
            aria-label={t('boardLabel')}
            tabIndex={0}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onPointerDown={(e) => {
              startX.current = e.clientX;
              setPaused(true);
            }}
            onPointerUp={(e) => {
              setPaused(false);
              if (startX.current === null) return;
              const dx = e.clientX - startX.current;
              startX.current = null;
              if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
            }}
            onPointerCancel={() => {
              startX.current = null;
              setPaused(false);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') step(1);
              if (e.key === 'ArrowLeft') step(-1);
            }}
          >
            <div className="ch-surface">
              <BookOpen className="ch-doodle ch-d1" size={30} aria-hidden="true" />
              <GraduationCap className="ch-doodle ch-d2" size={34} aria-hidden="true" />
              <TrendingUp className="ch-doodle ch-d3" size={30} aria-hidden="true" />
              <div className="ch-msg" key={`${msg.id}-${locale}`} aria-live={paused ? 'polite' : 'off'}>
                <p className="ch-kind">{kindIcons[msg.kind]} {t(kindKeys[msg.kind])}</p>
                <p className="ch-title">{msg.title}</p>
                <p className="ch-body">{msg.body}</p>
                {msg.example && <p className="ch-example">{msg.example}</p>}
              </div>
              {!still && (
                <span className="ch-timer" aria-hidden="true">
                  <span key={`${msgIndex}-${paused}`} style={{ animationDuration: `${ROTATE_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }} />
                </span>
              )}
            </div>
            <div className="ch-tray" aria-hidden="true"><span className="ch-chalk" /><span className="ch-chalk ch-chalk2" /></div>
          </div>
          <button className="ch-sr" onClick={() => step(1)}>{t('boardNext')}</button>
        </div>

        {scene && (
          <div className="ch-teacher ch-fade">
            <Image
              key={scene.id}
              className="ch-teacher-img"
              src={scene.src}
              alt={scene.alt}
              fill
              priority
              sizes="(max-width: 980px) 60vw, 380px"
              style={{ objectFit: 'contain', objectPosition: 'bottom center' }}
              onError={() => setBroken((b) => (b.includes(scene.id) ? b : [...b, scene.id]))}
            />
          </div>
        )}
      </div>
    </section>
  );
}

const css = `
.ch-hero{position:relative;overflow:hidden;color:var(--hero-text);background:var(--hero-bg)}
.ch-hero::before{content:'';position:absolute;inset:0;background:radial-gradient(720px 400px at 6% 8%,rgba(255,200,120,.24),transparent 62%);pointer-events:none}
.ch-floor{position:absolute;left:0;right:0;bottom:0;height:30px;background:linear-gradient(#7a4a22,#4f2f14);border-top:3px solid #9a6330}
.ch-skyline{position:absolute;left:0;right:0;bottom:30px;height:clamp(70px,12vw,120px);background:rgba(0,0,0,.26)}
.ch-inner{position:relative;z-index:1;max-width:1180px;margin:0 auto;padding:clamp(24px,4vw,44px) clamp(18px,4vw,36px) 0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr) minmax(0,.7fr);gap:clamp(16px,3vw,32px);align-items:end}
.ch-inner.ch-noteacher{grid-template-columns:minmax(0,1fr) minmax(0,1.2fr)}
.ch-copy{align-self:center;padding-bottom:52px}
.ch-logo{font-family:var(--font-khand,var(--font-space-grotesk,sans-serif));font-size:clamp(50px,7.5vw,88px);line-height:1.05;color:var(--marigold);margin:0 0 8px;font-weight:700}
.ch-tagline{font-size:clamp(16px,2vw,20px);font-weight:600;margin-bottom:10px}
.ch-sub{font-size:15px;line-height:1.65;opacity:.88;max-width:44ch;margin-bottom:22px}
.ch-cta{display:flex;flex-wrap:wrap;gap:10px}
.ch-btn{display:inline-flex;align-items:center;padding:12px 22px;border-radius:999px;font-weight:600;font-size:14.5px;text-decoration:none}
.ch-btn-main{background:var(--marigold);color:var(--ink)}
.ch-btn-line{border:1px solid rgba(255,255,255,.45);color:var(--hero-text)}
.ch-boardwrap{position:relative;align-self:center;padding-bottom:52px}
.ch-board{border:10px solid #8b5a2b;border-radius:6px;box-shadow:0 16px 34px rgba(0,0,0,.4),inset 0 0 0 2px #5e3a17;background:#1d2724;touch-action:pan-y;cursor:grab;outline-offset:4px}
.ch-surface{position:relative;min-height:clamp(210px,24vw,290px);padding:22px 24px;display:flex;flex-direction:column;justify-content:center;background:radial-gradient(120% 90% at 28% 18%,#33423d,#1d2724);color:#f3efe3;user-select:none}
.ch-doodle{position:absolute;color:#f3efe3;opacity:.26}
.ch-d1{left:14px;top:12px}.ch-d2{right:16px;top:10px}.ch-d3{right:16px;bottom:16px}
.ch-msg{animation:ch-write .5s ease;padding:6px 26px}
.ch-kind{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;letter-spacing:.9px;text-transform:uppercase;color:var(--marigold);margin-bottom:8px}
.ch-title{font-family:var(--font-space-grotesk,sans-serif);font-size:clamp(19px,2.3vw,25px);font-weight:700;line-height:1.3;margin-bottom:8px}
.ch-body{font-size:clamp(14.5px,1.5vw,16.5px);line-height:1.6}
.ch-example{margin-top:10px;font-size:14px;line-height:1.55;color:#f7d98b;border-top:1px dashed rgba(243,239,227,.35);padding-top:8px}
.ch-timer{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(243,239,227,.12)}
.ch-timer span{display:block;height:100%;width:100%;background:var(--marigold);transform-origin:left;animation-name:ch-fill;animation-timing-function:linear;animation-fill-mode:forwards}
.ch-tray{height:10px;margin:0 -10px -10px;background:#7a4a22;border-radius:0 0 4px 4px;position:relative}
.ch-chalk{position:absolute;top:-4px;left:22px;width:26px;height:5px;background:#f3efe3;border-radius:2px}
.ch-chalk2{left:60px;width:18px;background:#f7d98b}
.ch-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);border:0;white-space:nowrap}
.ch-sr:focus{position:static;width:auto;height:auto;margin:12px 0 0;padding:8px 14px;clip:auto;border-radius:999px;background:rgba(255,255,255,.18);color:var(--hero-text);font-size:13px}
.ch-teacher{position:relative;height:clamp(300px,34vw,470px)}
.ch-teacher-img{animation:ch-rise .7s ease}
.ch-fade{opacity:0;transition:opacity .6s ease}
.ch-ready .ch-fade{opacity:1}
@keyframes ch-write{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes ch-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes ch-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@media (max-width:980px){
  .ch-inner,.ch-inner.ch-noteacher{grid-template-columns:minmax(0,1fr) minmax(0,.8fr)}
  .ch-copy{grid-column:1 / -1;padding-bottom:0}
  .ch-boardwrap{padding-bottom:40px}
}
@media (max-width:640px){
  .ch-inner,.ch-inner.ch-noteacher{grid-template-columns:minmax(0,1fr)}
  .ch-teacher{height:300px}
  .ch-boardwrap{padding-bottom:44px}
}
@media (prefers-reduced-motion:reduce){.ch-msg,.ch-teacher-img{animation:none}.ch-fade{transition:none}}
`;

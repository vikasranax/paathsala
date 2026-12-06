'use client';

import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, ChevronLeft, ChevronRight, GraduationCap, Lightbulb, Megaphone, Pause, Play, Sparkles, TrendingUp } from 'lucide-react';
import { heroScenes, SCENE_HOURS } from '@/data/heroScenes';
import { boardMessages, kindLabels } from '@/data/boardMessages';
import type { BoardKind } from '@/data/boardMessages';
import { heroStats } from '@/data/heroStats';

type HeroStats = { exams: number; questions: number; pictures: number };

const DEFAULT_STATS: HeroStats = heroStats;
const PERIOD = SCENE_HOURS * 3600 * 1000;
const ROTATE_MS = 9000;
const blockNow = () => Math.floor(Date.now() / PERIOD);

const kindIcons: Record<BoardKind, ReactNode> = {
  trick: <Lightbulb size={15} />,
  remember: <BookOpen size={15} />,
  notice: <Megaphone size={15} />,
  tip: <Sparkles size={15} />,
};

export default function ClassroomHero({ stats = DEFAULT_STATS, startHref = '#exams', tagline = 'One school. Every exam. Your language.' }: { stats?: HeroStats; startHref?: string; tagline?: string }) {
  const [ready, setReady] = useState(false);
  const [block, setBlock] = useState<number | null>(null);
  const [broken, setBroken] = useState<string[]>([]);
  const [msgIndex, setMsgIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  // Pick the teacher and the first board message from the clock, after the page has loaded.
  useEffect(() => {
    const id = window.setTimeout(() => {
      const b = blockNow();
      setBlock(b);
      setMsgIndex(b % boardMessages.length);
      setReady(true);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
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

  // Move the board on every few seconds (any manual click restarts the wait).
  useEffect(() => {
    if (!playing || !ready) return;
    const id = window.setInterval(() => setMsgIndex((i) => (i + 1) % boardMessages.length), ROTATE_MS);
    return () => window.clearInterval(id);
  }, [playing, ready, msgIndex]);

  const scenes = heroScenes.filter((s) => !broken.includes(s.id));
  const scene = block !== null && scenes.length > 0 ? scenes[block % scenes.length] : null;
  const msg = boardMessages[msgIndex % boardMessages.length];
  const step = (delta: number) => setMsgIndex((i) => (i + delta + boardMessages.length) % boardMessages.length);
  const questions = `${Math.floor(stats.questions / 50) * 50}+`;

  return (
    <section className={`ch-hero${ready ? ' ch-ready' : ''}`} aria-label="Welcome to Paathsala">
      <style>{css}</style>
      <div className="ch-floor" aria-hidden="true" />
      <div className={`ch-inner${scene ? '' : ' ch-noteacher'}`}>
        <div className="ch-copy">
          <span className="ch-pill"><GraduationCap size={15} /> Free for every student · Made in India</span>
          <h1 className="ch-logo">पाठशाला</h1>
          <p className="ch-tagline">{tagline}</p>
          <p className="ch-sub">Free notes, practice, mock tests and challenges for {stats.exams} exams.</p>
          <div className="ch-cta">
            <Link href={startHref} className="ch-btn ch-btn-main">Start learning</Link>
            <Link href="/arena" className="ch-btn ch-btn-line">Challenge a friend</Link>
          </div>
          <dl className="ch-stats">
            <div><dt>{stats.exams}</dt><dd>Exams</dd></div>
            <div><dt>{questions}</dt><dd>Questions</dd></div>
            <div><dt>{stats.pictures}</dt><dd>Pictures</dd></div>
            <div><dt>₹0</dt><dd>Price</dd></div>
          </dl>
        </div>

        <div className="ch-boardwrap ch-fade">
          <div className="ch-board" role="group" aria-label="Classroom board">
            <div className="ch-surface">
              <BookOpen className="ch-doodle ch-d1" size={30} aria-hidden="true" />
              <GraduationCap className="ch-doodle ch-d2" size={34} aria-hidden="true" />
              <TrendingUp className="ch-doodle ch-d3" size={30} aria-hidden="true" />
              <div className="ch-msg" key={msg.id} aria-live={playing ? 'off' : 'polite'}>
                <p className="ch-kind">{kindIcons[msg.kind]} {kindLabels[msg.kind]}</p>
                <p className="ch-title">{msg.title}</p>
                <p className="ch-body">{msg.body}</p>
                {msg.example && <p className="ch-example">{msg.example}</p>}
              </div>
            </div>
            <div className="ch-tray" aria-hidden="true"><span className="ch-chalk" /><span className="ch-chalk ch-chalk2" /></div>
          </div>
          <div className="ch-controls">
            <button onClick={() => step(-1)} aria-label="Previous message"><ChevronLeft size={16} /></button>
            <button onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause the board' : 'Play the board'}>
              {playing ? <Pause size={15} /> : <Play size={15} />}
            </button>
            <button onClick={() => step(1)} aria-label="Next message"><ChevronRight size={16} /></button>
            <span className="ch-count">{(msgIndex % boardMessages.length) + 1} / {boardMessages.length}</span>
          </div>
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
.ch-floor{position:absolute;left:0;right:0;bottom:0;height:34px;background:linear-gradient(#7a4a22,#4f2f14);border-top:3px solid #9a6330}
.ch-inner{position:relative;z-index:1;max-width:1180px;margin:0 auto;padding:clamp(24px,4vw,44px) clamp(18px,4vw,36px) 0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr) minmax(0,.7fr);gap:clamp(16px,3vw,32px);align-items:end}
.ch-inner.ch-noteacher{grid-template-columns:minmax(0,1fr) minmax(0,1.2fr)}
.ch-copy{align-self:center;padding-bottom:56px}
.ch-pill{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;padding:6px 12px;border:1px solid rgba(255,255,255,.28);border-radius:999px;background:rgba(0,0,0,.18)}
.ch-logo{font-family:var(--font-khand,var(--font-space-grotesk,sans-serif));font-size:clamp(50px,7.5vw,88px);line-height:1.05;color:var(--marigold);margin:14px 0 6px;font-weight:700}
.ch-tagline{font-size:clamp(16px,2vw,20px);font-weight:600;margin-bottom:8px}
.ch-sub{font-size:14.5px;line-height:1.6;opacity:.88;max-width:44ch;margin-bottom:18px}
.ch-cta{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:22px}
.ch-btn{display:inline-flex;align-items:center;padding:12px 22px;border-radius:999px;font-weight:600;font-size:14.5px;text-decoration:none}
.ch-btn-main{background:var(--marigold);color:var(--ink)}
.ch-btn-line{border:1px solid rgba(255,255,255,.45);color:var(--hero-text)}
.ch-stats{display:flex;flex-wrap:wrap;gap:20px 28px;margin:0}
.ch-stats dt{font-family:var(--font-space-grotesk,sans-serif);font-size:22px;font-weight:700;color:var(--marigold)}
.ch-stats dd{margin:0;font-size:12.5px;opacity:.8}
.ch-boardwrap{align-self:center;padding-bottom:56px}
.ch-board{border:10px solid #8b5a2b;border-radius:6px;box-shadow:0 16px 34px rgba(0,0,0,.4),inset 0 0 0 2px #5e3a17;background:#1d2724}
.ch-surface{position:relative;min-height:clamp(210px,24vw,290px);padding:22px 24px;display:flex;flex-direction:column;justify-content:center;background:radial-gradient(120% 90% at 28% 18%,#33423d,#1d2724);color:#f3efe3}
.ch-doodle{position:absolute;color:#f3efe3;opacity:.26}
.ch-d1{left:14px;top:12px}.ch-d2{right:16px;top:10px}.ch-d3{right:16px;bottom:12px}
.ch-msg{animation:ch-write .5s ease;padding:6px 26px}
.ch-kind{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;letter-spacing:.9px;text-transform:uppercase;color:var(--marigold);margin-bottom:8px}
.ch-title{font-family:var(--font-space-grotesk,sans-serif);font-size:clamp(19px,2.3vw,25px);font-weight:700;line-height:1.25;margin-bottom:8px}
.ch-body{font-size:clamp(14.5px,1.5vw,16.5px);line-height:1.55}
.ch-example{margin-top:10px;font-size:14px;color:#f7d98b;border-top:1px dashed rgba(243,239,227,.35);padding-top:8px}
.ch-tray{height:10px;margin:0 -10px -10px;background:#7a4a22;border-radius:0 0 4px 4px;position:relative}
.ch-chalk{position:absolute;top:-4px;left:22px;width:26px;height:5px;background:#f3efe3;border-radius:2px}
.ch-chalk2{left:60px;width:18px;background:#f7d98b}
.ch-controls{display:flex;align-items:center;gap:8px;margin-top:20px}
.ch-controls button{width:34px;height:34px;display:inline-flex;align-items:center;justify-content:center;border:none;border-radius:50%;background:rgba(255,255,255,.14);color:var(--hero-text);cursor:pointer}
.ch-controls button:hover{background:rgba(255,255,255,.26)}
.ch-count{font-size:12px;opacity:.75;margin-left:4px}
.ch-teacher{position:relative;height:clamp(300px,34vw,470px)}
.ch-teacher-img{animation:ch-rise .7s ease}
.ch-fade{opacity:0;transition:opacity .6s ease}
.ch-ready .ch-fade{opacity:1}
@keyframes ch-write{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes ch-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@media (max-width:980px){
  .ch-inner,.ch-inner.ch-noteacher{grid-template-columns:minmax(0,1fr) minmax(0,.8fr)}
  .ch-copy{grid-column:1 / -1;padding-bottom:0}
  .ch-boardwrap{padding-bottom:40px}
}
@media (max-width:640px){
  .ch-inner,.ch-inner.ch-noteacher{grid-template-columns:minmax(0,1fr)}
  .ch-teacher{height:300px}
  .ch-boardwrap{padding-bottom:0}
}
@media (prefers-reduced-motion:reduce){.ch-msg,.ch-teacher-img{animation:none}.ch-fade{transition:none}}
`;

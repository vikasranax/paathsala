'use client';

import { useEffect, useRef } from 'react';
import { wrestleArt } from '@/data/arenaWrestle';

export type WrestleSide = { name: string; progress: number; wrong?: number };

type Props = {
  total: number;
  p1: WrestleSide;
  p2: WrestleSide;
  winner?: 'p1' | 'p2' | 'draw' | null;
  sound?: boolean;
};

// The stage is drawn at a fixed size and scaled to fit the screen.
const W = 700;
const H = 400;
const GROUND = 372;
const CX = 350;
const THROW_MS = 1150;
const CONFETTI = 34;
const COLORS = ['#ffc93c', '#ff4f8b', '#4fd1ff', '#7cff6b', '#ffffff', '#ff8a3c'];
const KEYS = ['clinch', 'throwP1', 'throwP2'] as const;

type Ev = { kind: 'throw' | 'slip'; who: 0 | 1; t0: number };

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);

let audio: AudioContext | null = null;
function thud() {
  try {
    audio = audio ?? new AudioContext();
    if (audio.state === 'suspended') void audio.resume();
    const t = audio.currentTime;
    const osc = audio.createOscillator();
    const g = audio.createGain();
    osc.frequency.setValueAtTime(150, t);
    osc.frequency.exponentialRampToValueAtTime(45, t + 0.22);
    g.gain.setValueAtTime(0.8, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
    osc.connect(g).connect(audio.destination);
    osc.start(t);
    osc.stop(t + 0.28);
  } catch {
    // No sound is fine.
  }
}

export default function WrestleStage({ total, p1, p2, winner = null, sound = true }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const picRefs = useRef<(HTMLDivElement | null)[]>([null, null, null]);
  const burstRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const confettiRefs = useRef<(HTMLDivElement | null)[]>([]);

  const propsRef = useRef({ total, p1, p2, winner, sound });
  const prev = useRef<{ a: number; b: number; wa: number; wb: number } | null>(null);
  const queue = useRef<Ev[]>([]);
  const active = useRef<Ev | null>(null);
  const slips = useRef<Ev[]>([]);
  const shownKey = useRef<string | null>(null);
  const winT = useRef<number | null>(null);
  const shift = useRef(0);

  useEffect(() => {
    propsRef.current = { total, p1, p2, winner, sound };
  }, [total, p1, p2, winner, sound]);

  // A right answer is a throw, a wrong answer is a slip.
  useEffect(() => {
    const now = performance.now();
    const cur = { a: p1.progress, b: p2.progress, wa: p1.wrong ?? 0, wb: p2.wrong ?? 0 };
    const before = prev.current;
    prev.current = cur;
    if (!before) return;
    if (cur.a > before.a) queue.current.push({ kind: 'throw', who: 0, t0: now });
    if (cur.b > before.b) queue.current.push({ kind: 'throw', who: 1, t0: now });
    if (cur.wa > before.wa) slips.current.push({ kind: 'slip', who: 0, t0: now });
    if (cur.wb > before.wb) slips.current.push({ kind: 'slip', who: 1, t0: now });
  }, [p1, p2]);

  // Fit the fixed-size stage into the width available.
  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    if (!wrap || !stage) return;
    const fit = () => {
      stage.style.transform = `scale(${wrap.clientWidth / W})`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let last = performance.now();

    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const P = propsRef.current;
      const motion = !reduced;
      slips.current = slips.current.filter((s) => now - s.t0 < 800);

      // Next queued throw, one at a time.
      if (active.current && now - active.current.t0 > THROW_MS) active.current = null;
      if (!active.current && queue.current.length) {
        const ev = queue.current.shift()!;
        ev.t0 = now;
        active.current = ev;
        if (P.sound) window.setTimeout(thud, 150);
        const burst = burstRef.current;
        if (burst) burst.textContent = Math.random() < 0.5 ? 'SLAM!' : 'धड़ाम!';
      }

      const finished = (P.winner === 'p1' || P.winner === 'p2') && !active.current && queue.current.length === 0;
      if (finished && winT.current === null) winT.current = now;
      if (!finished) winT.current = null;

      // Which picture is on show.
      let key: (typeof KEYS)[number] = 'clinch';
      let t = 0;
      if (finished) key = P.winner === 'p1' ? 'throwP1' : 'throwP2';
      else if (active.current) {
        key = active.current.who === 0 ? 'throwP1' : 'throwP2';
        t = now - active.current.t0;
      }
      if (shownKey.current !== key) {
        shownKey.current = key;
        KEYS.forEach((k, i) => {
          const el = picRefs.current[i];
          if (el) el.style.opacity = k === key ? '1' : '0';
        });
      }

      // Motion of the picture on show.
      const diff = clamp((P.p1.progress - P.p2.progress) / Math.max(1, P.total), -1, 1);
      shift.current += (diff * 26 - shift.current) * (1 - Math.exp(-dt * 6));
      let dx = key === 'clinch' ? shift.current : 0;
      let dy = 0;
      let rot = 0;
      let sc = 1;
      let shakeX = 0;
      let shakeY = 0;
      let burstOn = 0;
      if (motion) {
        if (key === 'clinch') {
          rot = Math.sin(now / 90) * 0.7;
          dy = Math.sin(now / 130) * 1.2;
          for (const s of slips.current) {
            const u = (now - s.t0) / 800;
            const d = Math.exp(-u * 4) * Math.cos(u * 20);
            dx += (s.who === 0 ? -1 : 1) * 14 * d;
            rot += (s.who === 0 ? -1 : 1) * 3 * d;
          }
        } else if (finished) {
          const u = (now - (winT.current ?? now)) / 1000;
          sc = 1.12 + Math.sin(u * 3) * 0.015;
          dy = -Math.abs(Math.sin(u * 4)) * 8 * Math.min(1, u * 2);
        } else {
          const u = t / 1000;
          sc = 0.9 + 0.16 * easeOut(t / 140) - 0.04 * easeOut((t - 140) / 500);
          const sh = 7 * Math.exp(-u * 7);
          shakeX = Math.sin(u * 100) * sh;
          shakeY = Math.cos(u * 85) * sh * 0.6;
          burstOn = t > 100 && t < 800 ? clamp(1 - (t - 520) / 280, 0, 1) : 0;
        }
      }
      // The throw picture fades out at its end so the clinch comes back.
      if (key !== 'clinch' && !finished && t > THROW_MS - 150) {
        const el = picRefs.current[KEYS.indexOf(key)];
        if (el) el.style.opacity = String(clamp((THROW_MS - t) / 150, 0, 1));
      } else if (key !== 'clinch') {
        const el = picRefs.current[KEYS.indexOf(key)];
        if (el) el.style.opacity = '1';
      }

      KEYS.forEach((k, i) => {
        const el = picRefs.current[i];
        const art = wrestleArt[k];
        if (!el) return;
        const w = art.w * art.scale;
        const h = art.h * art.scale;
        el.style.transform = `translate(${CX - w / 2 + dx}px, ${GROUND - h + dy}px) rotate(${rot}deg) scale(${sc})`;
      });

      const stage = stageRef.current;
      if (stage) stage.style.translate = `${shakeX}px ${shakeY}px`;

      const burst = burstRef.current;
      if (burst) {
        burst.style.opacity = String(burstOn);
        const pop = 0.6 + 0.5 * easeOut((t - 100) / 140);
        burst.style.transform = `translate(${CX + (active.current?.who === 0 ? 150 : -150)}px, 62px) translate(-50%, -50%) rotate(${active.current?.who === 0 ? -6 : 6}deg) scale(${pop})`;
      }

      // Winner banner and confetti.
      const banner = bannerRef.current;
      if (banner) {
        banner.style.opacity = finished ? '1' : '0';
        banner.style.transform = `translate(${CX}px, 46px) translate(-50%, -50%) scale(${finished ? 1 : 0.5})`;
      }
      const u = winT.current === null ? -1 : (now - winT.current) / 1000;
      for (let i = 0; i < CONFETTI; i++) {
        const el = confettiRefs.current[i];
        if (!el) continue;
        if (u < 0 || !motion) {
          el.style.opacity = '0';
          continue;
        }
        const seed = (i * 9301 + 49297) % 233280;
        const rx = ((seed % 1000) / 1000) * W;
        const speed = 90 + ((seed >> 3) % 100);
        const yy = ((u * speed + i * 23) % (H + 40)) - 20;
        el.style.opacity = '1';
        el.style.transform = `translate(${rx + Math.sin(u * 3 + i) * 14}px, ${yy}px) rotate(${u * 240 + i * 40}deg)`;
      }
    }

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  const sides = [p1, p2];
  const winnerName = winner === 'p1' ? p1.name : winner === 'p2' ? p2.name : '';

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label={`${p1.name} ${p1.progress}/${total}, ${p2.name} ${p2.progress}/${total}`}
      style={{ position: 'relative', width: '100%', aspectRatio: `${W} / ${H}`, overflow: 'hidden', borderRadius: '14px', background: '#14122b' }}
    >
      <div ref={stageRef} style={{ position: 'absolute', left: 0, top: 0, width: W, height: H, transformOrigin: '0 0' }}>
        {/* backdrop and the wrestling mat */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 38%, #3b2a63 0%, #1d1840 55%, #100e24 100%)' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: GROUND - 14, bottom: 0, background: 'linear-gradient(#2a2147, #130f27)' }} />
        <div style={{ position: 'absolute', left: CX - 250, top: GROUND - 26, width: 500, height: 58, borderRadius: '50%', background: 'radial-gradient(ellipse, #3446b4 0%, #27338a 62%, rgba(39,51,138,0) 72%)', border: '3px solid rgba(255,201,60,0.75)', boxShadow: '0 0 26px rgba(80,110,255,0.35)' }} />

        {/* pictures: only the current one is visible */}
        {KEYS.map((k, i) => {
          const art = wrestleArt[k];
          return (
            <div
              key={k}
              ref={(el) => { picRefs.current[i] = el; }}
              style={{ position: 'absolute', left: 0, top: 0, width: art.w * art.scale, height: art.h * art.scale, transformOrigin: '50% 100%', opacity: k === 'clinch' ? 1 : 0, transition: 'opacity 110ms linear', willChange: 'transform, opacity' }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={art.file} alt="" draggable={false} style={{ display: 'block', width: '100%', height: '100%', userSelect: 'none' }} />
            </div>
          );
        })}

        {/* effects */}
        <div
          ref={burstRef}
          style={{ position: 'absolute', left: 0, top: 0, opacity: 0, padding: '2px 14px', fontFamily: 'var(--font-khand, Impact, sans-serif)', fontSize: 34, fontWeight: 700, letterSpacing: 1, color: '#fff3b0', background: '#d62828', border: '3px solid #fff3b0', borderRadius: 10, boxShadow: '0 4px 0 #7d1010', whiteSpace: 'nowrap', pointerEvents: 'none' }}
        />
        {Array.from({ length: CONFETTI }, (_, i) => (
          <div key={i} ref={(el) => { confettiRefs.current[i] = el; }} style={{ position: 'absolute', left: 0, top: 0, width: 8, height: 12, borderRadius: 2, background: COLORS[i % COLORS.length], opacity: 0, pointerEvents: 'none' }} />
        ))}
        <div
          ref={bannerRef}
          style={{ position: 'absolute', left: 0, top: 0, opacity: 0, padding: '4px 22px', fontFamily: 'var(--font-khand, Impact, sans-serif)', fontSize: 30, fontWeight: 700, color: '#2a1a00', background: 'linear-gradient(#ffe27a, #ffb71a)', border: '3px solid #fff3b0', borderRadius: 12, boxShadow: '0 4px 0 #8a5a00', whiteSpace: 'nowrap', pointerEvents: 'none' }}
        >
          {winnerName}
        </div>

        {/* names and score */}
        {sides.map((s, i) => (
          <div
            key={i}
            style={{ position: 'absolute', top: 12, [i === 0 ? 'left' : 'right']: 14, maxWidth: 200, padding: '6px 12px', borderRadius: 10, background: 'rgba(10,8,30,0.7)', border: `1px solid ${i === 0 ? '#ffc93c' : '#ff4f8b'}`, color: '#fff', fontSize: 14, lineHeight: 1.3, textAlign: i === 0 ? 'left' : 'right' }}
          >
            <div style={{ fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.name}</div>
            <div style={{ opacity: 0.85, fontSize: 12.5 }}>{s.progress}/{total}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

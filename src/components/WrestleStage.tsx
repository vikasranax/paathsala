'use client';

import { useEffect, useMemo, useRef } from 'react';
import { CHARACTER_COLORS, findPair, type CharId, type PairArt } from '@/data/arenaCast';
import { playSound } from '@/lib/arenaSound';

export type WrestleSide = { name: string; progress: number; wrong?: number };

type Props = {
  left?: CharId;
  right?: CharId;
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
const BOX = { clinch: [430, 335], throw: [520, 335], win: [540, 360] } as const;

type Ev = { kind: 'throw' | 'slip'; who: 0 | 1; t0: number };
type Slot = { key: string; art: PairArt; mirror: boolean; w: number; h: number };

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);

function fit(art: PairArt, box: readonly [number, number]) {
  const s = Math.min(box[0] / art.w, box[1] / art.h);
  return { w: art.w * s, h: art.h * s };
}

export default function WrestleStage({ left = 'yellow', right = 'white', total, p1, p2, winner = null, sound = true }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const burstRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const confettiRefs = useRef<(HTMLDivElement | null)[]>([]);

  const pair = useMemo(() => findPair(left, right), [left, right]);
  const slots = useMemo<Slot[]>(() => {
    if (!pair) return [];
    const list: Slot[] = [];
    list.push({ key: 'clinch', art: pair.clinch, mirror: pair.left !== left, ...fit(pair.clinch, BOX.clinch) });
    const sides = [left, right];
    sides.forEach((c, i) => {
      const th = pair.throws[c];
      if (th) list.push({ key: `throw${i}`, art: th, mirror: false, ...fit(th, BOX.throw) });
      const wn = pair.wins[c];
      if (wn) list.push({ key: `win${i}`, art: wn, mirror: false, ...fit(wn, BOX.win) });
    });
    return list;
  }, [pair, left, right]);

  const propsRef = useRef({ total, p1, p2, winner, sound });
  const slotsRef = useRef<Slot[]>(slots);
  const prev = useRef<{ a: number; b: number; wa: number; wb: number } | null>(null);
  const queue = useRef<Ev[]>([]);
  const active = useRef<Ev | null>(null);
  const slips = useRef<Ev[]>([]);
  const shownKey = useRef<string | null>(null);
  const winT = useRef<number | null>(null);
  const shift = useRef(0);

  useEffect(() => {
    propsRef.current = { total, p1, p2, winner, sound };
    slotsRef.current = slots;
  }, [total, p1, p2, winner, sound, slots]);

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
    const doFit = () => {
      stage.style.transform = `scale(${wrap.clientWidth / W})`;
    };
    doFit();
    const ro = new ResizeObserver(doFit);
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
      const S = slotsRef.current;
      const has = (k: string) => S.some((s) => s.key === k);
      const motion = !reduced;
      slips.current = slips.current.filter((s) => now - s.t0 < 800);

      // Next queued throw, one at a time.
      if (active.current && now - active.current.t0 > THROW_MS) active.current = null;
      if (!active.current && queue.current.length) {
        const ev = queue.current.shift()!;
        ev.t0 = now;
        active.current = ev;
        if (P.sound) window.setTimeout(() => playSound('thud'), 150);
        const burst = burstRef.current;
        if (burst) burst.textContent = Math.random() < 0.5 ? 'SLAM!' : 'धड़ाम!';
      }

      const finished = (P.winner === 'p1' || P.winner === 'p2') && !active.current && queue.current.length === 0;
      if (finished && winT.current === null) winT.current = now;
      if (!finished) winT.current = null;

      // Which picture is on show.
      let key = 'clinch';
      let t = 0;
      if (finished) {
        const k = P.winner === 'p1' ? 'win0' : 'win1';
        key = has(k) ? k : 'clinch';
      } else if (active.current) {
        const k = `throw${active.current.who}`;
        if (has(k)) {
          key = k;
          t = now - active.current.t0;
        }
      }
      if (shownKey.current !== key) {
        shownKey.current = key;
        S.forEach((s) => {
          const el = slotRefs.current[s.key];
          if (el) el.style.opacity = s.key === key ? '1' : '0';
        });
      }
      const isThrow = key.startsWith('throw');
      const isWin = key.startsWith('win');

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
        } else if (isThrow) {
          const u = t / 1000;
          sc = 0.9 + 0.16 * easeOut(t / 140) - 0.04 * easeOut((t - 140) / 500);
          const sh = 7 * Math.exp(-u * 7);
          shakeX = Math.sin(u * 100) * sh;
          shakeY = Math.cos(u * 85) * sh * 0.6;
          burstOn = t > 100 && t < 800 ? clamp(1 - (t - 520) / 280, 0, 1) : 0;
        } else if (isWin && winT.current !== null) {
          const u = (now - winT.current) / 1000;
          sc = 0.7 + 0.35 * easeOut(u / 0.35) + Math.sin(u * 3) * 0.01;
          dy = -Math.abs(Math.sin(u * 3)) * 5;
        }
      }
      if (isThrow && t > THROW_MS - 150) {
        const el = slotRefs.current[key];
        if (el) el.style.opacity = String(clamp((THROW_MS - t) / 150, 0, 1));
      } else if (isThrow) {
        const el = slotRefs.current[key];
        if (el) el.style.opacity = '1';
      }

      S.forEach((s) => {
        const el = slotRefs.current[s.key];
        if (!el || s.key !== key) return;
        el.style.transform = `translate(${CX - s.w / 2 + dx}px, ${GROUND - s.h + dy}px) rotate(${rot}deg) scale(${sc}) scaleX(${s.mirror ? -1 : 1})`;
      });

      const stage = stageRef.current;
      if (stage) stage.style.translate = `${shakeX}px ${shakeY}px`;

      const burst = burstRef.current;
      if (burst) {
        burst.style.opacity = String(burstOn);
        const pop = 0.6 + 0.5 * easeOut((t - 100) / 140);
        burst.style.transform = `translate(${CX + (active.current?.who === 0 ? 170 : -170)}px, 62px) translate(-50%, -50%) rotate(${active.current?.who === 0 ? -6 : 6}deg) scale(${pop})`;
      }

      // Winner banner and confetti.
      const u = winT.current === null ? -1 : (now - winT.current) / 1000;
      const banner = bannerRef.current;
      if (banner) {
        banner.style.opacity = finished ? '1' : '0';
        banner.style.transform = `translate(${CX}px, 352px) translate(-50%, -50%) scale(${finished ? 1 : 0.5})`;
      }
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
  const chars = [left, right];
  const winnerName = winner === 'p1' ? p1.name : winner === 'p2' ? p2.name : '';

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label={`${p1.name} ${p1.progress}/${total}, ${p2.name} ${p2.progress}/${total}`}
      style={{ position: 'relative', width: '100%', aspectRatio: `${W} / ${H}`, overflow: 'hidden', borderRadius: '14px', background: '#000' }}
    >
      <div ref={stageRef} style={{ position: 'absolute', left: 0, top: 0, width: W, height: H, transformOrigin: '0 0' }}>
        {/* backdrop: pure black with the wrestling mat */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 100%, rgba(70,110,255,0.2), rgba(0,0,0,0) 60%)' }} />
        <div style={{ position: 'absolute', left: CX - 260, top: GROUND - 26, width: 520, height: 58, borderRadius: '50%', background: 'radial-gradient(ellipse, #2a3a9c 0%, #1a2468 62%, rgba(26,36,104,0) 72%)', border: '3px solid rgba(255,201,60,0.75)', boxShadow: '0 0 26px rgba(80,110,255,0.4)' }} />

        {!pair && (
          <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', color: '#b9b4d8', fontSize: 15 }}>
            Wrestling pictures for this pair are not ready yet.
          </div>
        )}

        {/* pictures: only the current one is visible */}
        {slots.map((s) => (
          <div
            key={s.key}
            ref={(el) => { slotRefs.current[s.key] = el; }}
            style={{ position: 'absolute', left: 0, top: 0, width: s.w, height: s.h, transformOrigin: '50% 100%', opacity: s.key === 'clinch' ? 1 : 0, transition: 'opacity 110ms linear', willChange: 'transform, opacity' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.art.file} alt="" draggable={false} style={{ display: 'block', width: '100%', height: '100%', userSelect: 'none' }} />
          </div>
        ))}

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

        {sides.map((s, i) => (
          <div
            key={i}
            style={{ position: 'absolute', top: 12, [i === 0 ? 'left' : 'right']: 14, maxWidth: 200, padding: '6px 12px', borderRadius: 10, background: 'rgba(0,0,0,0.75)', border: `1px solid ${CHARACTER_COLORS[chars[i]]}`, color: '#fff', fontSize: 14, lineHeight: 1.3, textAlign: i === 0 ? 'left' : 'right' }}
          >
            <div style={{ fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.name}</div>
            <div style={{ opacity: 0.85, fontSize: 12.5 }}>{s.progress}/{total}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

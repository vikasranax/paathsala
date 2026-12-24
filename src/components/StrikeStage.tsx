'use client';

import { useEffect, useRef } from 'react';
import { CAST_SCALE, CHARACTER_COLORS, cast, type CharId, type PoseName } from '@/data/arenaCast';
import { playSound } from '@/lib/arenaSound';

export type StrikeSide = { name: string; progress: number; wrong?: number };

type Props = {
  mode: 'slap' | 'kick';
  left?: CharId;
  right?: CharId;
  total: number;
  p1: StrikeSide;
  p2: StrikeSide;
  winner?: 'p1' | 'p2' | 'draw' | null;
  sound?: boolean;
};

// The stage is drawn at a fixed size and scaled to fit the screen.
const W = 700;
const H = 400;
const GROUND = 372;
const PIVOT = [235, 465];
const READY: PoseName = 'slap_windup';
const MOUNT: Record<'slap' | 'kick', PoseName[]> = {
  slap: ['slap_windup', 'slap_swing', 'slapped', 'dizzy', 'win', 'lose'],
  kick: ['slap_windup', 'kick', 'knocked_back', 'fall', 'win', 'lose'],
};
const DURATION = { slap: 1700, kick: 2100 };
const IMPACT = { slap: 330, kick: 400 };

type Ev = { kind: 'hit' | 'cheer'; who: 0 | 1; t0: number };
type Look = { pose: PoseName; dx: number; dy: number; rot: number };

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
const easeIn = (t: number) => Math.pow(clamp(t, 0, 1), 2.2);

// How the two fighters look t milliseconds into a hit. dir is +1 when the attacker stands on the left.
function hitLooks(mode: 'slap' | 'kick', t: number, dir: number): { attacker: Look; defender: Look } {
  const atk: Look = { pose: READY, dx: 0, dy: 0, rot: 0 };
  const def: Look = { pose: READY, dx: 0, dy: 0, rot: 0 };
  if (mode === 'slap') {
    if (t < 240) {
      atk.dx = -dir * 8 * easeOut(t / 240);
    } else if (t < 720) {
      atk.pose = 'slap_swing';
      atk.dx = dir * lerp(-8, 30, easeIn((t - 240) / 110));
    } else {
      atk.dx = dir * 30 * (1 - easeOut((t - 720) / 600));
    }
    if (t >= 330 && t < 1050) {
      const u = (t - 330) / 720;
      def.pose = 'slapped';
      def.dx = dir * 18 * Math.exp(-u * 4);
      def.rot = dir * 9 * Math.exp(-u * 5) * Math.cos(u * 18);
    } else if (t >= 1050 && t < 1650) {
      const u = (t - 1050) / 600;
      def.pose = 'dizzy';
      def.dx = dir * 4 * Math.sin(u * 9);
    }
  } else {
    if (t < 260) {
      atk.dx = -dir * 6 * easeOut(t / 260);
    } else if (t < 950) {
      atk.pose = 'kick';
      atk.dx = dir * lerp(-6, 40, easeIn((t - 260) / 140));
    } else {
      atk.dx = dir * 40 * (1 - easeOut((t - 950) / 700));
    }
    if (t >= 400 && t < 800) {
      def.pose = 'knocked_back';
      def.dx = dir * lerp(0, 50, easeOut((t - 400) / 400));
    } else if (t >= 800 && t < 1300) {
      const u = (t - 800) / 500;
      def.pose = 'fall';
      def.dx = dir * lerp(50, 95, easeOut(u));
      def.dy = -55 * Math.sin(Math.PI * u);
    } else if (t >= 1300 && t < 1900) {
      def.pose = 'lose';
      def.dx = dir * 95;
    } else if (t >= 1900) {
      def.dx = dir * 95 * (1 - easeOut((t - 1900) / 200));
    }
  }
  return { attacker: atk, defender: def };
}

export default function StrikeStage({ mode, left = 'yellow', right = 'white', total, p1, p2, winner = null, sound = true }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const picRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const shadowRefs = useRef<(HTMLDivElement | null)[]>([null, null]);
  const burstRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  const chars = [left, right] as const;
  const propsRef = useRef({ mode, total, p1, p2, winner, sound, chars: [left, right] as CharId[] });
  const prev = useRef<{ a: number; b: number; wa: number; wb: number } | null>(null);
  const queue = useRef<Ev[]>([]);
  const active = useRef<Ev | null>(null);
  const cheers = useRef<Ev[]>([]);
  const shown = useRef<(PoseName | null)[]>([null, null]);
  const winT = useRef<number | null>(null);

  useEffect(() => {
    propsRef.current = { mode, total, p1, p2, winner, sound, chars: [left, right] };
  }, [mode, total, p1, p2, winner, sound, left, right]);

  // A wrong answer gets that player hit by the other one. A right answer is a small cheer.
  useEffect(() => {
    const now = performance.now();
    const cur = { a: p1.progress, b: p2.progress, wa: p1.wrong ?? 0, wb: p2.wrong ?? 0 };
    const before = prev.current;
    prev.current = cur;
    if (!before) return;
    if (cur.wa > before.wa) queue.current.push({ kind: 'hit', who: 0, t0: now });
    if (cur.wb > before.wb) queue.current.push({ kind: 'hit', who: 1, t0: now });
    if (cur.a > before.a) cheers.current.push({ kind: 'cheer', who: 0, t0: now });
    if (cur.b > before.b) cheers.current.push({ kind: 'cheer', who: 1, t0: now });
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

    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      const P = propsRef.current;
      const motion = !reduced;
      const dur = DURATION[P.mode];
      cheers.current = cheers.current.filter((c) => now - c.t0 < 650);

      if (active.current && now - active.current.t0 > dur) active.current = null;
      if (!active.current && queue.current.length) {
        const ev = queue.current.shift()!;
        ev.t0 = now;
        active.current = ev;
        if (P.sound) {
          playSound('whoosh');
          window.setTimeout(() => playSound(P.mode === 'slap' ? 'slap' : 'thud'), IMPACT[P.mode]);
        }
        const burst = burstRef.current;
        if (burst) burst.textContent = P.mode === 'slap' ? (Math.random() < 0.5 ? 'SLAP!' : 'चटाक!') : (Math.random() < 0.5 ? 'KICK!' : 'धड़ाम!');
      }

      const finished = (P.winner === 'p1' || P.winner === 'p2') && !active.current && queue.current.length === 0;
      if (finished && winT.current === null) winT.current = now;
      if (!finished) winT.current = null;

      // The look of each fighter this frame.
      const looks: Look[] = [
        { pose: READY, dx: 0, dy: 0, rot: 0 },
        { pose: READY, dx: 0, dy: 0, rot: 0 },
      ];
      let shakeX = 0;
      let shakeY = 0;
      let burstOn = 0;
      let burstAt = { x: W / 2, y: 90, r: 0 };
      if (motion) {
        looks.forEach((l, i) => {
          l.dy = Math.sin(now / 650 + i) * 1.5;
        });
      }
      for (const c of cheers.current) {
        if (active.current?.who === c.who || !motion) continue;
        const u = (now - c.t0) / 650;
        looks[c.who].dy -= Math.abs(Math.sin(clamp(u, 0, 1) * Math.PI)) * 16;
      }
      const ev = active.current;
      if (ev) {
        const t = now - ev.t0;
        const def = ev.who;
        const atk = 1 - def;
        const dir = atk === 0 ? 1 : -1;
        const r = hitLooks(P.mode, t, dir);
        Object.assign(looks[atk], r.attacker, { dy: looks[atk].dy + r.attacker.dy });
        Object.assign(looks[def], r.defender, { dy: looks[def].dy + r.defender.dy });
        const imp = IMPACT[P.mode];
        if (motion && t >= imp) {
          const u = (t - imp) / 1000;
          const sh = 6 * Math.exp(-u * 9);
          shakeX = Math.sin(u * 95) * sh;
          shakeY = Math.cos(u * 80) * sh * 0.6;
          burstOn = t < imp + 750 ? clamp(1 - (t - imp - 450) / 300, 0, 1) : 0;
          burstAt = { x: PIVOT[def] + (dir * 60), y: GROUND - 250, r: dir * 7 };
        }
      }
      if (finished) {
        const w = P.winner === 'p1' ? 0 : 1;
        looks[w].pose = 'win';
        looks[1 - w].pose = 'lose';
        if (winT.current !== null && motion) {
          const u = (now - winT.current) / 1000;
          looks[w].dy -= Math.abs(Math.sin(u * 5)) * 20 * Math.min(1, u * 2);
        }
      }

      // Write to the page.
      for (let i = 0; i < 2; i++) {
        const art = cast[P.chars[i]][looks[i].pose];
        const w = art.w * CAST_SCALE;
        const h = art.h * CAST_SCALE;
        const m = i === 0 ? 1 : -1;
        if (shown.current[i] !== looks[i].pose) {
          const old = shown.current[i];
          if (old) {
            const el = picRefs.current[`${i}-${old}`];
            if (el) el.style.opacity = '0';
          }
          shown.current[i] = looks[i].pose;
          const el = picRefs.current[`${i}-${looks[i].pose}`];
          if (el) el.style.opacity = '1';
        }
        const el = picRefs.current[`${i}-${looks[i].pose}`];
        if (el) el.style.transform = `translate(${PIVOT[i] + looks[i].dx - w / 2}px, ${GROUND - h + looks[i].dy}px) rotate(${looks[i].rot}deg) scaleX(${m})`;
        const sh = shadowRefs.current[i];
        if (sh) sh.style.transform = `translate(${PIVOT[i] + looks[i].dx - 80}px, ${GROUND - 9}px) scaleX(${clamp(1 + looks[i].dy / 160, 0.5, 1)})`;
      }
      const stage = stageRef.current;
      if (stage) stage.style.translate = `${shakeX}px ${shakeY}px`;
      const burst = burstRef.current;
      if (burst) {
        burst.style.opacity = String(burstOn);
        burst.style.transform = `translate(${burstAt.x}px, ${burstAt.y}px) translate(-50%, -50%) rotate(${burstAt.r}deg) scale(${0.7 + 0.4 * easeOut(((active.current ? now - active.current.t0 : 0) - IMPACT[P.mode]) / 160)})`;
      }
      const banner = bannerRef.current;
      if (banner) {
        banner.style.opacity = finished ? '1' : '0';
        banner.style.transform = `translate(${W / 2}px, 60px) translate(-50%, -50%) scale(${finished ? 1 : 0.5})`;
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
      style={{ position: 'relative', width: '100%', aspectRatio: `${W} / ${H}`, overflow: 'hidden', borderRadius: '14px', background: '#000' }}
    >
      <div ref={stageRef} style={{ position: 'absolute', left: 0, top: 0, width: W, height: H, transformOrigin: '0 0' }}>
        {/* backdrop: pure black with a coloured glow on the floor */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 100%, rgba(255,120,60,0.18), rgba(0,0,0,0) 62%)' }} />
        <div style={{ position: 'absolute', left: W / 2 - 290, top: GROUND - 18, width: 580, height: 44, borderRadius: '50%', border: '2px solid rgba(255,160,70,0.55)', boxShadow: '0 0 30px rgba(255,140,40,0.35), inset 0 0 24px rgba(255,140,40,0.2)' }} />

        {[0, 1].map((i) => (
          <div key={i}>
            <div ref={(el) => { shadowRefs.current[i] = el; }} style={{ position: 'absolute', left: 0, top: 0, width: 160, height: 18, borderRadius: '50%', background: 'rgba(255,255,255,0.12)', filter: 'blur(5px)' }} />
            {MOUNT[mode].map((pose) => {
              const art = cast[chars[i]][pose];
              return (
                <div
                  key={pose}
                  ref={(el) => { picRefs.current[`${i}-${pose}`] = el; }}
                  style={{ position: 'absolute', left: 0, top: 0, width: art.w * CAST_SCALE, height: art.h * CAST_SCALE, transformOrigin: '50% 100%', opacity: pose === READY ? 1 : 0, transition: 'opacity 70ms linear', willChange: 'transform, opacity' }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={art.file} alt="" draggable={false} style={{ display: 'block', width: '100%', height: '100%', userSelect: 'none' }} />
                </div>
              );
            })}
          </div>
        ))}

        <div
          ref={burstRef}
          style={{ position: 'absolute', left: 0, top: 0, opacity: 0, padding: '2px 14px', fontFamily: 'var(--font-khand, Impact, sans-serif)', fontSize: 34, fontWeight: 700, letterSpacing: 1, color: '#fff3b0', background: '#d62828', border: '3px solid #fff3b0', borderRadius: 10, boxShadow: '0 4px 0 #7d1010', whiteSpace: 'nowrap', pointerEvents: 'none' }}
        />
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

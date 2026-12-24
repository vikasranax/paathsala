'use client';

import { useEffect, useRef, useState } from 'react';
import { arenaCharacters } from '@/data/arenaCharacters';

export type StageSide = { name: string; progress: number; wrong?: number };

type Props = {
  mode: 'tug' | 'slap';
  total: number;
  p1: StageSide;
  p2: StageSide;
  winner?: 'p1' | 'p2' | 'draw' | null;
  sound?: boolean;
};

// The stage is drawn at a fixed size and scaled to fit the screen.
const W = 700;
const H = 400;
const GROUND = 372;
const FIG_H = 330;
const CHARS = [arenaCharacters.orange, arenaCharacters.white];

type Pose = { x: number; y: number; rot: number; sc: number };
type Ev = { kind: 'slap' | 'yank' | 'slip' | 'cheer'; who: 0 | 1; t0: number };

const SLAP_MS = 1050;
const IMPACT_MS = 350;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
const easeIn = (t: number) => Math.pow(clamp(t, 0, 1), 2.2);

function dims(i: number) {
  const c = CHARS[i];
  const h = FIG_H * c.rel;
  return { w: (h * c.imgW) / c.imgH, h };
}

function pivotX(mode: 'tug' | 'slap', i: number) {
  if (mode === 'tug') return i === 0 ? 205 : 495;
  return i === 0 ? 255 : 445;
}

// Where a point of the picture (as fractions) is on the stage, for a given pose.
function toStage(i: number, fx: number, fy: number, pose: Pose, baseX: number) {
  const { w, h } = dims(i);
  const m = i === 0 ? 1 : -1;
  const dx = (fx - 0.5) * w * m * pose.sc;
  const dy = -(1 - fy) * h * pose.sc;
  const r = (pose.rot * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  return { x: baseX + pose.x + dx * c - dy * s, y: GROUND + pose.y + dx * s + dy * c };
}

let audio: AudioContext | null = null;
function playSound(kind: 'slap' | 'whoosh' | 'tick') {
  try {
    audio = audio ?? new AudioContext();
    if (audio.state === 'suspended') void audio.resume();
    const t = audio.currentTime;
    const len = Math.floor(audio.sampleRate * 0.25);
    const buf = audio.createBuffer(1, len, audio.sampleRate);
    const data = buf.getChannelData(0);
    for (let k = 0; k < len; k++) data[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / len, 2);
    const src = audio.createBufferSource();
    src.buffer = buf;
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    if (kind === 'slap') {
      filter.type = 'bandpass';
      filter.frequency.value = 1700;
      filter.Q.value = 0.7;
      gain.gain.setValueAtTime(0.9, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      const thump = audio.createOscillator();
      const tg = audio.createGain();
      thump.frequency.setValueAtTime(170, t);
      thump.frequency.exponentialRampToValueAtTime(55, t + 0.12);
      tg.gain.setValueAtTime(0.5, t);
      tg.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      thump.connect(tg).connect(audio.destination);
      thump.start(t);
      thump.stop(t + 0.15);
    } else if (kind === 'whoosh') {
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(500, t);
      filter.frequency.exponentialRampToValueAtTime(2600, t + 0.14);
      gain.gain.setValueAtTime(0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    } else {
      filter.type = 'highpass';
      filter.frequency.value = 3000;
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    }
    src.connect(filter).connect(gain).connect(audio.destination);
    src.start(t);
  } catch {
    // No sound is fine.
  }
}

export default function ArenaStage({ mode, total, p1, p2, winner = null, sound = true }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const figRefs = useRef<(HTMLDivElement | null)[]>([null, null]);
  const handRefs = useRef<(HTMLDivElement | null)[]>([null, null]);
  const markRefs = useRef<(HTMLDivElement | null)[]>([null, null]);
  const ropeRef = useRef<SVGPathElement>(null);
  const ropeTwistRef = useRef<SVGPathElement>(null);
  const flagRef = useRef<SVGGElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<SVGGElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const [live, setLive] = useState('');

  const propsRef = useRef({ mode, total, p1, p2, winner, sound });
  const prev = useRef<{ a: number; b: number; wa: number; wb: number } | null>(null);
  const queue = useRef<Ev[]>([]);
  const effects = useRef<Ev[]>([]);
  const slapActive = useRef<Ev | null>(null);
  const markLevel = useRef([0, 0]);
  const markT = useRef([0, 0]);
  const smooth = useRef({ shift: 0, lean0: 0, lean1: 0 });
  const winT = useRef<number | null>(null);

  useEffect(() => {
    propsRef.current = { mode, total, p1, p2, winner, sound };
  }, [mode, total, p1, p2, winner, sound]);

  // New answers become events: a wrong answer is a slap, a right answer is a pull or a cheer.
  useEffect(() => {
    const now = performance.now();
    const cur = { a: p1.progress, b: p2.progress, wa: p1.wrong ?? 0, wb: p2.wrong ?? 0 };
    const before = prev.current;
    prev.current = cur;
    if (!before) return;
    const names = [p1.name, p2.name];
    if (mode === 'slap') {
      if (cur.wa > before.wa) {
        queue.current.push({ kind: 'slap', who: 1, t0: now }); // player 2 slaps player 1
        setLive(`${names[1]} slapped ${names[0]}`);
      }
      if (cur.wb > before.wb) {
        queue.current.push({ kind: 'slap', who: 0, t0: now });
        setLive(`${names[0]} slapped ${names[1]}`);
      }
      if (cur.a > before.a) effects.current.push({ kind: 'cheer', who: 0, t0: now });
      if (cur.b > before.b) effects.current.push({ kind: 'cheer', who: 1, t0: now });
    } else {
      if (cur.a > before.a) effects.current.push({ kind: 'yank', who: 0, t0: now });
      if (cur.b > before.b) effects.current.push({ kind: 'yank', who: 1, t0: now });
      if (cur.wa > before.wa) effects.current.push({ kind: 'slip', who: 0, t0: now });
      if (cur.wb > before.wb) effects.current.push({ kind: 'slip', who: 1, t0: now });
    }
  }, [mode, p1, p2]);

  useEffect(() => {
    if (winner) winT.current = performance.now();
    else winT.current = null;
  }, [winner]);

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

      // Start the next queued slap when the last one has finished.
      if (slapActive.current && now - slapActive.current.t0 > SLAP_MS) slapActive.current = null;
      if (!slapActive.current && queue.current.length) {
        const ev = queue.current.shift()!;
        ev.t0 = now;
        slapActive.current = ev;
        if (P.sound) {
          playSound('whoosh');
          window.setTimeout(() => playSound('slap'), IMPACT_MS);
        }
        const burst = burstRef.current;
        if (burst) burst.textContent = Math.random() < 0.5 ? 'SLAP!' : 'चटाक!';
      }
      effects.current = effects.current.filter((e) => now - e.t0 < 900);

      // Base pose from the score.
      const diff = clamp((P.p1.progress - P.p2.progress) / Math.max(1, P.total), -1, 1);
      const tug = P.mode === 'tug';
      const k = 1 - Math.exp(-dt * 7);
      smooth.current.shift += ((tug ? -diff * 74 : 0) - smooth.current.shift) * k;
      const lean0 = tug ? 5 + 5 * Math.max(diff, 0) - 9 * Math.max(-diff, 0) : 0;
      const lean1 = tug ? 5 + 5 * Math.max(-diff, 0) - 9 * Math.max(diff, 0) : 0;
      smooth.current.lean0 += (lean0 - smooth.current.lean0) * k;
      smooth.current.lean1 += (lean1 - smooth.current.lean1) * k;

      const strain = tug ? 0.5 + Math.abs(diff) : 0.15;
      const poses: Pose[] = [0, 1].map((i) => {
        const back = i === 0 ? -smooth.current.lean0 : smooth.current.lean1;
        const wob = motion ? Math.sin(now / (tug ? 85 : 700) + i * 2) * (tug ? 0.9 : 0.35) * strain : 0;
        return {
          x: smooth.current.shift,
          y: motion ? Math.sin(now / 650 + i) * (tug ? 0.8 : 1.4) : 0,
          rot: back + wob,
          sc: 1,
        };
      });

      let shakeX = 0;
      let shakeY = 0;
      const handExtra: { dx: number; dy: number; rot: number; sc: number; on: boolean; fly: { x: number; y: number } | null }[] = [
        { dx: 0, dy: 0, rot: 0, sc: 1, on: tug, fly: null },
        { dx: 0, dy: 0, rot: 0, sc: 1, on: tug, fly: null },
      ];
      let showStars = 0;
      let trail: { d: string; o: number } | null = null;
      let burstPos: { x: number; y: number; a: number; s: number } | null = null;

      // Small events: a pull, a slip, a cheer.
      for (const e of effects.current) {
        if (!motion) break;
        const u = (now - e.t0) / 900;
        const i = e.who;
        const dir = i === 0 ? 1 : -1;
        if (e.kind === 'yank') {
          const pulse = Math.sin(clamp(u * 2.4, 0, 1) * Math.PI);
          poses[i].rot += (i === 0 ? -1 : 1) * 6 * pulse;
          poses[i].x -= dir * 6 * pulse;
        } else if (e.kind === 'slip') {
          const d = Math.exp(-u * 5) * Math.cos(u * 22);
          poses[i].rot += dir * 8 * d;
          poses[i].x += dir * 8 * d;
        } else if (e.kind === 'cheer') {
          poses[i].y -= Math.abs(Math.sin(clamp(u * 1.6, 0, 1) * Math.PI)) * 16;
        }
      }

      // The slap.
      const sl = slapActive.current;
      if (sl) {
        const t = now - sl.t0;
        const a = sl.who;
        const d = 1 - a;
        const dir = a === 0 ? 1 : -1;
        const strikeStart = 230;
        if (motion) {
          // attacker
          let ax: number;
          let ar: number;
          if (t < strikeStart) {
            const w = easeOut(t / strikeStart);
            ax = -10 * w;
            ar = -7 * w;
          } else if (t < IMPACT_MS) {
            const s = easeIn((t - strikeStart) / (IMPACT_MS - strikeStart));
            ax = lerp(-10, 36, s);
            ar = lerp(-7, 11, s);
          } else {
            const r = easeOut((t - IMPACT_MS) / 600);
            ax = lerp(36, 0, r);
            ar = lerp(11, 0, r);
          }
          poses[a].x += dir * ax;
          poses[a].rot += dir * ar;

          // defender snaps away after the impact
          if (t >= IMPACT_MS) {
            const u = (t - IMPACT_MS) / 1000;
            const dec = Math.exp(-u * 4.5);
            poses[d].rot += dir * (17 * dec * Math.cos(u * 16));
            poses[d].x += dir * (18 * dec);
            const sh = 6 * Math.exp(-u * 9);
            shakeX = Math.sin(u * 95) * sh;
            shakeY = Math.cos(u * 80) * sh * 0.6;
            showStars = clamp(1 - u * 1.3, 0, 1);
          }

          // the hand
          const hp = CHARS[a].hand;
          const idleC = toStage(a, hp.x + hp.w / 2, hp.y + hp.h / 2, poses[a], pivotX(P.mode, a));
          const target = toStage(d, CHARS[d].cheek.x, CHARS[d].cheek.y, poses[d], pivotX(P.mode, d));
          const he = handExtra[a];
          he.on = true;
          if (t < strikeStart) {
            const w = easeOut(t / strikeStart);
            he.dx = -dir * 16 * w;
            he.dy = 8 * w;
            he.rot = dir * -28 * w;
          } else if (t < IMPACT_MS) {
            const s = easeIn((t - strikeStart) / (IMPACT_MS - strikeStart));
            const sx = idleC.x - dir * 16;
            const sy = idleC.y + 8;
            const cx = (sx + target.x) / 2;
            const cy = Math.min(sy, target.y) - 55;
            const bx = (1 - s) * (1 - s) * sx + 2 * (1 - s) * s * cx + s * s * target.x;
            const by = (1 - s) * (1 - s) * sy + 2 * (1 - s) * s * cy + s * s * target.y;
            he.fly = { x: bx, y: by };
            let dd = `M ${sx} ${sy}`;
            for (let q = 1; q <= 8; q++) {
              const sq = (s * q) / 8;
              dd += ` L ${(1 - sq) * (1 - sq) * sx + 2 * (1 - sq) * sq * cx + sq * sq * target.x} ${(1 - sq) * (1 - sq) * sy + 2 * (1 - sq) * sq * cy + sq * sq * target.y}`;
            }
            trail = { d: dd, o: 0.65 };
            he.rot = dir * lerp(-28, 38, s);
            he.sc = lerp(1, 1.9, s);
          } else if (t < IMPACT_MS + 70) {
            he.fly = { x: target.x, y: target.y };
            he.rot = dir * 38;
            he.sc = 1.9;
          } else if (t < IMPACT_MS + 520) {
            const r = easeOut((t - IMPACT_MS - 70) / 450);
            he.fly = { x: lerp(target.x, idleC.x, r), y: lerp(target.y, idleC.y, r) };
            he.rot = dir * lerp(38, 0, r);
            he.sc = lerp(1.9, 1, r);
          } else {
            he.on = false;
          }
          // red cheek and burst start at the impact
          if (t >= IMPACT_MS && t < IMPACT_MS + 40) {
            markLevel.current[d] = 1;
            markT.current[d] = now;
          }
          if (t >= IMPACT_MS) {
            const u = (t - IMPACT_MS) / 800;
            const head = toStage(d, CHARS[d].head.x, CHARS[d].head.y, poses[d], pivotX(P.mode, d));
            burstPos = { x: clamp(head.x + dir * 84, 75, W - 75), y: head.y + 2, a: dir * 7, s: u < 0.18 ? lerp(0.3, 1.25, u / 0.18) : lerp(1.25, 1, easeOut((u - 0.18) / 0.3)) };
            if (u > 0.7) burstPos.s *= clamp(1 - (u - 0.7) / 0.3, 0, 1);
            if (u >= 1) burstPos = null;
          }
        } else if (t >= IMPACT_MS && t < IMPACT_MS + 40) {
          markLevel.current[d] = 1;
          markT.current[d] = now;
          const head = toStage(d, CHARS[d].head.x, CHARS[d].head.y, poses[d], pivotX(P.mode, d));
          burstPos = { x: clamp(head.x + dir * 84, 75, W - 75), y: head.y + 2, a: 0, s: 1 };
        }
      }

      // The finish: the winner jumps, the other one sags.
      if (P.winner && winT.current !== null && motion) {
        const u = (now - winT.current) / 1000;
        if (P.winner === 'p1' || P.winner === 'p2') {
          const w = P.winner === 'p1' ? 0 : 1;
          const l = 1 - w;
          poses[w].y -= Math.abs(Math.sin(u * 5)) * 18 * Math.min(1, u * 2);
          poses[l].rot += (l === 0 ? 1 : -1) * 12 * easeOut(u / 0.6);
        }
      }

      // Write to the page.
      const stage = stageRef.current;
      if (stage) {
        // the scale is set by the fit effect, the shake is added to it through CSS translate
        stage.style.translate = `${shakeX}px ${shakeY}px`;
      }
      for (let i = 0; i < 2; i++) {
        const fig = figRefs.current[i];
        const { w, h } = dims(i);
        if (fig) {
          fig.style.transform = `translate(${pivotX(P.mode, i) - w / 2 + poses[i].x}px, ${GROUND - h + poses[i].y}px) rotate(${poses[i].rot}deg) scale(${poses[i].sc})`;
        }
        const hand = handRefs.current[i];
        if (hand) {
          const hp = CHARS[i].hand;
          const he = handExtra[i];
          const pw = hp.w * w;
          const ph = hp.h * h;
          const base = fig ? toStage(i, hp.x + hp.w / 2, hp.y + hp.h / 2, poses[i], pivotX(P.mode, i)) : { x: 0, y: 0 };
          const pos = he.fly ?? { x: base.x + he.dx, y: base.y + he.dy };
          const m = i === 0 ? 1 : -1;
          hand.style.opacity = he.on ? '1' : '0';
          hand.style.transform = `translate(${pos.x - pw / 2}px, ${pos.y - ph / 2}px) rotate(${poses[i].rot + he.rot}deg) scale(${he.sc * poses[i].sc}) scaleX(${m})`;
          hand.style.filter = he.fly ? 'drop-shadow(0 6px 5px rgba(0,0,0,0.45))' : 'none';
        }
        const mark = markRefs.current[i];
        if (mark) {
          const age = (now - markT.current[i]) / 1000;
          const lvl = markLevel.current[i] > 0 ? clamp(1 - Math.max(0, age - 2.5) / 2.5, 0, 1) : 0;
          mark.style.opacity = String(lvl);
        }
      }

      // The rope (tug of war only).
      const rope = ropeRef.current;
      const twist = ropeTwistRef.current;
      const flag = flagRef.current;
      if (rope && twist && flag) {
        if (tug) {
          const ha = CHARS[0].hand;
          const hb = CHARS[1].hand;
          const ga = toStage(0, ha.x + ha.w / 2, ha.y + ha.h / 2, poses[0], pivotX('tug', 0));
          const gb = toStage(1, hb.x + hb.w / 2, hb.y + hb.h / 2, poses[1], pivotX('tug', 1));
          const tension = clamp(Math.abs(diff), 0, 1);
          const wave = motion ? Math.sin(now / 110) * 2.2 * (0.3 + tension) : 0;
          const sag = 30 - 20 * tension + wave;
          const mx = (ga.x + gb.x) / 2;
          const my = (ga.y + gb.y) / 2 + sag;
          const d = `M ${ga.x} ${ga.y} Q ${mx} ${my} ${gb.x} ${gb.y}`;
          rope.setAttribute('d', d);
          twist.setAttribute('d', d);
          // the ribbon sits at the middle of the rope
          const px = 0.25 * ga.x + 0.5 * mx + 0.25 * gb.x;
          const py = 0.25 * ga.y + 0.5 * my + 0.25 * gb.y;
          flag.setAttribute('transform', `translate(${px} ${py})`);
          flag.style.opacity = '1';
          rope.style.opacity = '1';
          twist.style.opacity = '1';
        } else {
          rope.style.opacity = '0';
          twist.style.opacity = '0';
          flag.style.opacity = '0';
        }
      }

      const trailEl = trailRef.current;
      if (trailEl) {
        if (trail) {
          trailEl.setAttribute('d', trail.d);
          trailEl.style.opacity = String(trail.o);
        } else {
          trailEl.style.opacity = '0';
        }
      }

      // Burst text and stars.
      const burst = burstRef.current;
      if (burst) {
        if (burstPos) {
          burst.style.opacity = '1';
          burst.style.transform = `translate(${burstPos.x}px, ${burstPos.y}px) translate(-50%, -50%) rotate(${burstPos.a}deg) scale(${burstPos.s})`;
        } else {
          burst.style.opacity = '0';
        }
      }
      const stars = starsRef.current;
      if (stars) {
        const sl2 = slapActive.current;
        if (sl2 && showStars > 0) {
          const d = 1 - sl2.who;
          const head = toStage(d, CHARS[d].head.x, CHARS[d].head.y, poses[d], pivotX(P.mode, d));
          stars.setAttribute('transform', `translate(${head.x} ${head.y - 38})`);
          stars.style.opacity = String(showStars);
          [...stars.children].forEach((child, idx) => {
            const ang = now / 160 + (idx * Math.PI * 2) / 3;
            child.setAttribute('transform', `translate(${Math.cos(ang) * 34} ${Math.sin(ang) * 9}) rotate(${(now / 6) % 360})`);
          });
        } else {
          stars.style.opacity = '0';
        }
      }
    }

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  const starPath = 'M0,-9 L2.6,-2.8 L9,-2.8 L3.9,1.3 L5.8,8 L0,4 L-5.8,8 L-3.9,1.3 L-9,-2.8 L-2.6,-2.8 Z';
  const sides = [p1, p2];

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label={`${p1.name} ${p1.progress}/${total}, ${p2.name} ${p2.progress}/${total}`}
      style={{ position: 'relative', width: '100%', aspectRatio: `${W} / ${H}`, overflow: 'hidden', borderRadius: '14px', background: '#14122b' }}
    >
      <div ref={stageRef} style={{ position: 'absolute', left: 0, top: 0, width: W, height: H, transformOrigin: '0 0' }}>
        {/* backdrop */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 38%, #3b2a63 0%, #1d1840 55%, #100e24 100%)' }} />
        <div style={{ position: 'absolute', left: W / 2 - 230, top: 14, width: 460, height: 460, borderRadius: '50%', border: '3px solid rgba(255,150,60,0.35)', boxShadow: '0 0 40px rgba(255,140,40,0.25), inset 0 0 40px rgba(255,140,40,0.15)' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: GROUND - 14, bottom: 0, background: 'linear-gradient(#2a2147, #130f27)' }} />
        <div style={{ position: 'absolute', left: W / 2 - 280, top: GROUND - 16, width: 560, height: 30, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(255,160,70,0.5), rgba(255,160,70,0) 70%)' }} />
        {mode === 'tug' && (
          <>
            <div style={{ position: 'absolute', left: W / 2 - 1.5, top: GROUND - 18, width: 3, height: 40, background: 'rgba(255,255,255,0.55)' }} />
            <div style={{ position: 'absolute', left: 76, top: GROUND - 14, width: 3, height: 30, background: 'rgba(255,200,90,0.5)' }} />
            <div style={{ position: 'absolute', left: W - 79, top: GROUND - 14, width: 3, height: 30, background: 'rgba(255,200,90,0.5)' }} />
          </>
        )}

        {/* characters */}
        {[0, 1].map((i) => {
          const { w, h } = dims(i);
          const m = i === 0 ? 1 : -1;
          const c = CHARS[i];
          return (
            <div key={c.id}>
              <div style={{ position: 'absolute', left: pivotX(mode, i) - w * 0.5, top: GROUND - 8, width: w, height: 16, borderRadius: '50%', background: 'rgba(0,0,0,0.45)', filter: 'blur(4px)' }} />
              <div ref={(el) => { figRefs.current[i] = el; }} style={{ position: 'absolute', left: 0, top: 0, width: w, height: h, transformOrigin: '50% 100%', willChange: 'transform' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.image} alt="" draggable={false} width={w} height={h} style={{ display: 'block', width: '100%', height: '100%', transform: `scaleX(${m})`, userSelect: 'none' }} />
                <div
                  ref={(el) => { markRefs.current[i] = el; }}
                  style={{
                    position: 'absolute',
                    left: `${(m > 0 ? c.cheek.x : 1 - c.cheek.x) * 100}%`,
                    top: `${c.cheek.y * 100}%`,
                    width: 28,
                    height: 34,
                    marginLeft: -14,
                    marginTop: -17,
                    opacity: 0,
                    borderRadius: '50%',
                    background: 'radial-gradient(ellipse, rgba(225,35,35,0.95), rgba(225,35,35,0.55) 50%, rgba(225,35,35,0) 74%)',
                    mixBlendMode: 'multiply',
                    pointerEvents: 'none',
                  }}
                />
              </div>
            </div>
          );
        })}

        {/* rope */}
        <svg width={W} height={H} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none' }}>
          <path ref={ropeRef} d="M0 0" fill="none" stroke="#7a5a2b" strokeWidth={9} strokeLinecap="round" />
          <path ref={ropeTwistRef} d="M0 0" fill="none" stroke="#e0b878" strokeWidth={6} strokeLinecap="round" strokeDasharray="5 5" />
          <g ref={flagRef}>
            <rect x={-6} y={-6} width={12} height={34} rx={2} fill="#d62828" stroke="#7d1010" strokeWidth={1.5} />
          </g>
        </svg>

        {/* hands: they hold the rope, or swing in a slap */}
        {[0, 1].map((i) => {
          const { w, h } = dims(i);
          const hp = CHARS[i].hand;
          return (
            <div key={i} ref={(el) => { handRefs.current[i] = el; }} style={{ position: 'absolute', left: 0, top: 0, width: hp.w * w, height: hp.h * h, opacity: 0, willChange: 'transform', pointerEvents: 'none' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={hp.image} alt="" draggable={false} style={{ display: 'block', width: '100%', height: '100%' }} />
            </div>
          );
        })}

        {/* effects */}
        <svg width={W} height={H} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none' }}>
          <path ref={trailRef} d="M0 0" fill="none" stroke="#fff6d0" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0 }} />
          <g ref={starsRef} style={{ opacity: 0 }}>
            {[0, 1, 2].map((s) => (
              <path key={s} d={starPath} fill="#ffd23f" stroke="#a86a00" strokeWidth={1.2} />
            ))}
          </g>
        </svg>
        <div
          ref={burstRef}
          style={{ position: 'absolute', left: 0, top: 0, opacity: 0, padding: '2px 12px', fontFamily: 'var(--font-khand, Impact, sans-serif)', fontSize: 28, fontWeight: 700, letterSpacing: 1, color: '#fff3b0', background: '#d62828', border: '3px solid #fff3b0', borderRadius: 10, boxShadow: '0 4px 0 #7d1010', whiteSpace: 'nowrap', pointerEvents: 'none' }}
        />

        {/* names and score */}
        {sides.map((s, i) => (
          <div
            key={i}
            style={{ position: 'absolute', top: 12, [i === 0 ? 'left' : 'right']: 14, maxWidth: 250, padding: '6px 12px', borderRadius: 10, background: 'rgba(10,8,30,0.7)', border: `1px solid ${i === 0 ? '#ff9a3c' : '#ff4f8b'}`, color: '#fff', fontSize: 14, lineHeight: 1.3, textAlign: i === 0 ? 'left' : 'right' }}
          >
            <div style={{ fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.name}</div>
            <div style={{ opacity: 0.85, fontSize: 12.5 }}>
              {s.progress}/{total}
              {mode === 'slap' ? ` · slaps taken ${s.wrong ?? 0}` : ''}
            </div>
          </div>
        ))}
      </div>
      <span aria-live="polite" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
        {live}
      </span>
    </div>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import { CAST_SCALE, CHARACTER_COLORS, cast, type CharId, type PoseName } from '@/data/arenaCast';

export type TugSide = { name: string; progress: number; wrong?: number };

type Props = {
  left?: CharId;
  right?: CharId;
  total: number;
  p1: TugSide;
  p2: TugSide;
  winner?: 'p1' | 'p2' | 'draw' | null;
};

// The stage is drawn at a fixed size and scaled to fit the screen.
const W = 700;
const H = 400;
const GROUND = 372;
const PIVOT = [172, 528];
const MAX_SHIFT = 55;
const POSES: PoseName[] = ['pull', 'dragged', 'win', 'lose'];
const POSE_SCALE = CAST_SCALE;
const ROPE_COLOR = '#b98c5f';

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

type Burst = { kind: 'yank' | 'slip'; who: 0 | 1; t0: number };

export default function TugStage({ left = 'yellow', right = 'white', total, p1, p2, winner = null }: Props) {
  const SET = [cast[left], cast[right]];
  const setRef = useRef(SET);
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const spriteRefs = useRef<(HTMLDivElement | null)[][]>([[], []]);
  const shadowRefs = useRef<(HTMLDivElement | null)[]>([null, null]);
  const ropeRef = useRef<SVGPathElement>(null);
  const ropeTwistRef = useRef<SVGPathElement>(null);
  const flagRef = useRef<SVGGElement>(null);

  const propsRef = useRef({ total, p1, p2, winner });
  const prev = useRef<{ a: number; b: number; wa: number; wb: number } | null>(null);
  const bursts = useRef<Burst[]>([]);
  const smooth = useRef({ shift: 0, ax: 0, ay: 0, bx: 0, by: 0, ready: false });
  const dragged = useRef([false, false]);
  const shownPose = useRef<(PoseName | null)[]>([null, null]);
  const winT = useRef<number | null>(null);

  useEffect(() => {
    propsRef.current = { total, p1, p2, winner };
    setRef.current = [cast[left], cast[right]];
  }, [total, p1, p2, winner, left, right]);

  // A right answer is a yank on the rope, a wrong answer is a slip.
  useEffect(() => {
    const now = performance.now();
    const cur = { a: p1.progress, b: p2.progress, wa: p1.wrong ?? 0, wb: p2.wrong ?? 0 };
    const before = prev.current;
    prev.current = cur;
    if (!before) return;
    if (cur.a > before.a) bursts.current.push({ kind: 'yank', who: 0, t0: now });
    if (cur.b > before.b) bursts.current.push({ kind: 'yank', who: 1, t0: now });
    if (cur.wa > before.wa) bursts.current.push({ kind: 'slip', who: 0, t0: now });
    if (cur.wb > before.wb) bursts.current.push({ kind: 'slip', who: 1, t0: now });
  }, [p1, p2]);

  useEffect(() => {
    winT.current = winner ? performance.now() : null;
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
      const k = 1 - Math.exp(-dt * 7);

      bursts.current = bursts.current.filter((b) => now - b.t0 < 900);

      const diff = clamp((P.p1.progress - P.p2.progress) / Math.max(1, P.total), -1, 1);
      smooth.current.shift += (-diff * MAX_SHIFT - smooth.current.shift) * k;

      // Which picture each player shows.
      const finished = P.winner === 'p1' || P.winner === 'p2';
      const names: PoseName[] = [0, 1].map((i) => {
        if (finished) return (P.winner === 'p1') === (i === 0) ? 'win' : 'lose';
        const mine = i === 0 ? diff : -diff;
        if (mine <= -0.2) dragged.current[i] = true;
        else if (mine >= -0.1) dragged.current[i] = false;
        let pose: PoseName = dragged.current[i] ? 'dragged' : 'pull';
        for (const b of bursts.current) {
          const age = now - b.t0;
          // a slip makes you stumble; a pull from the other side drags you for a moment
          if (b.kind === 'slip' && b.who === i && age < 650) pose = 'dragged';
          if (b.kind === 'yank' && b.who !== i && age < 420) pose = 'dragged';
        }
        return pose;
      }) as PoseName[];

      // Swap pictures only when the pose changes.
      for (let i = 0; i < 2; i++) {
        if (shownPose.current[i] !== names[i]) {
          shownPose.current[i] = names[i];
          POSES.forEach((p, idx) => {
            const el = spriteRefs.current[i][idx];
            if (el) el.style.opacity = p === names[i] ? '1' : '0';
          });
        }
      }

      const ends: { x: number; y: number; w: number }[] = [];
      for (let i = 0; i < 2; i++) {
        const m = i === 0 ? 1 : -1;
        const art = setRef.current[i][names[i]];
        const w = art.w * POSE_SCALE;
        const h = art.h * POSE_SCALE;
        let dx = smooth.current.shift;
        let dy = 0;
        let rot = 0;
        if (motion) {
          const strain = names[i] === 'pull' || names[i] === 'dragged' ? 0.5 + Math.abs(diff) : 0;
          rot += Math.sin(now / 85 + i * 2) * 0.8 * strain;
          dy += Math.sin(now / 650 + i) * (strain > 0 ? 0.8 : 0);
          for (const b of bursts.current) {
            const u = (now - b.t0) / 900;
            if (b.who !== i) continue;
            if (b.kind === 'yank') {
              const pulse = Math.sin(clamp(u * 2.4, 0, 1) * Math.PI);
              dx -= m * 10 * pulse;
              rot -= m * 2.5 * pulse;
            } else {
              const d = Math.exp(-u * 5) * Math.cos(u * 22);
              dx += m * 8 * d;
              rot += m * 3 * d;
            }
          }
          if (names[i] === 'win' && winT.current !== null) {
            const u = (now - winT.current) / 1000;
            dy -= Math.abs(Math.sin(u * 5)) * 22 * Math.min(1, u * 2);
          }
        }
        const sprites = POSES.map((_, idx) => spriteRefs.current[i][idx]);
        POSES.forEach((p, idx) => {
          const el = sprites[idx];
          if (!el) return;
          const a = setRef.current[i][p];
          const sw = a.w * POSE_SCALE;
          const sh = a.h * POSE_SCALE;
          el.style.transform = `translate(${PIVOT[i] + dx - sw / 2}px, ${GROUND - sh + dy}px) rotate(${rot}deg) scaleX(${m})`;
        });
        const shadow = shadowRefs.current[i];
        if (shadow) shadow.style.transform = `translate(${PIVOT[i] + dx - 80}px, ${GROUND - 9}px)`;

        // where the rope piece of this picture ends, on the stage
        if (art.rope) {
          const lx = 0.5 * w * m;
          const ly = -(1 - art.rope.y) * h;
          const r = (rot * Math.PI) / 180;
          ends.push({
            x: PIVOT[i] + dx + lx * Math.cos(r) - ly * Math.sin(r),
            y: GROUND + dy + lx * Math.sin(r) + ly * Math.cos(r),
            w: art.rope.w,
          });
        } else {
          ends.push({ x: NaN, y: NaN, w: 9 });
        }
      }

      // The live rope joins the two rope pieces.
      const rope = ropeRef.current;
      const twist = ropeTwistRef.current;
      const flag = flagRef.current;
      if (rope && twist && flag) {
        const ok = !finished && Number.isFinite(ends[0].x) && Number.isFinite(ends[1].x);
        if (ok) {
          const s = smooth.current;
          if (!s.ready) {
            s.ax = ends[0].x; s.ay = ends[0].y; s.bx = ends[1].x; s.by = ends[1].y; s.ready = true;
          }
          const kk = 1 - Math.exp(-dt * 22);
          s.ax += (ends[0].x - s.ax) * kk;
          s.ay += (ends[0].y - s.ay) * kk;
          s.bx += (ends[1].x - s.bx) * kk;
          s.by += (ends[1].y - s.by) * kk;
          const tension = clamp(Math.abs(diff), 0, 1);
          const wave = motion ? Math.sin(now / 110) * 2.2 * (0.3 + tension) : 0;
          const sag = 22 - 14 * tension + wave;
          const mx = (s.ax + s.bx) / 2;
          const my = (s.ay + s.by) / 2 + sag;
          const d = `M ${s.ax} ${s.ay} Q ${mx} ${my} ${s.bx} ${s.by}`;
          const width = (ends[0].w + ends[1].w) / 2;
          rope.setAttribute('d', d);
          rope.setAttribute('stroke-width', String(width));
          twist.setAttribute('d', d);
          twist.setAttribute('stroke-width', String(width * 0.62));
          const px = 0.25 * s.ax + 0.5 * mx + 0.25 * s.bx;
          const py = 0.25 * s.ay + 0.5 * my + 0.25 * s.by;
          flag.setAttribute('transform', `translate(${px} ${py})`);
          rope.style.opacity = '1';
          twist.style.opacity = '1';
          flag.style.opacity = '1';
        } else {
          rope.style.opacity = '0';
          twist.style.opacity = '0';
          flag.style.opacity = '0';
          smooth.current.ready = false;
        }
      }
    }

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  const sides = [p1, p2];

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label={`${p1.name} ${p1.progress}/${total}, ${p2.name} ${p2.progress}/${total}`}
      style={{ position: 'relative', width: '100%', aspectRatio: `${W} / ${H}`, overflow: 'hidden', borderRadius: '14px', background: '#000' }}
    >
      <div ref={stageRef} style={{ position: 'absolute', left: 0, top: 0, width: W, height: H, transformOrigin: '0 0' }}>
        {/* backdrop */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 100%, rgba(255,150,60,0.16), rgba(0,0,0,0) 62%)' }} />
        <div style={{ position: 'absolute', left: W / 2 - 230, top: 14, width: 460, height: 460, borderRadius: '50%', border: '2px solid rgba(255,150,60,0.28)', boxShadow: '0 0 40px rgba(255,140,40,0.2), inset 0 0 40px rgba(255,140,40,0.1)' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: GROUND - 14, bottom: 0, background: '#050505' }} />
        <div style={{ position: 'absolute', left: W / 2 - 280, top: GROUND - 16, width: 560, height: 30, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(255,160,70,0.5), rgba(255,160,70,0) 70%)' }} />
        <div style={{ position: 'absolute', left: W / 2 - 1.5, top: GROUND - 18, width: 3, height: 40, background: 'rgba(255,255,255,0.55)' }} />

        {/* rope, behind the players so that their own rope pieces cover its ends */}
        <svg width={W} height={H} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none' }}>
          <path ref={ropeRef} d="M0 0" fill="none" stroke="#7a5a2b" strokeWidth={9} strokeLinecap="butt" />
          <path ref={ropeTwistRef} d="M0 0" fill="none" stroke={ROPE_COLOR} strokeWidth={6} strokeLinecap="butt" strokeDasharray="5 4" />
          <g ref={flagRef}>
            <rect x={-6} y={-6} width={12} height={34} rx={2} fill="#d62828" stroke="#7d1010" strokeWidth={1.5} />
          </g>
        </svg>

        {/* players: every pose picture is on the stage, only the current one is visible */}
        {[0, 1].map((i) => (
          <div key={i}>
            <div ref={(el) => { shadowRefs.current[i] = el; }} style={{ position: 'absolute', left: 0, top: 0, width: 160, height: 18, borderRadius: '50%', background: 'rgba(0,0,0,0.45)', filter: 'blur(4px)' }} />
            {POSES.map((p, idx) => {
              const art = SET[i][p];
              return (
                <div
                  key={p}
                  ref={(el) => { spriteRefs.current[i][idx] = el; }}
                  style={{ position: 'absolute', left: 0, top: 0, width: art.w * POSE_SCALE, height: art.h * POSE_SCALE, transformOrigin: '50% 100%', opacity: p === 'pull' ? 1 : 0, transition: 'opacity 90ms linear', willChange: 'transform, opacity' }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={art.file} alt="" draggable={false} style={{ display: 'block', width: '100%', height: '100%', userSelect: 'none' }} />
                </div>
              );
            })}
          </div>
        ))}

        {/* names and score */}
        {sides.map((s, i) => (
          <div
            key={i}
            style={{ position: 'absolute', top: 12, [i === 0 ? 'left' : 'right']: 14, maxWidth: 250, padding: '6px 12px', borderRadius: 10, background: 'rgba(0,0,0,0.75)', border: `1px solid ${CHARACTER_COLORS[i === 0 ? left : right]}`, color: '#fff', fontSize: 14, lineHeight: 1.3, textAlign: i === 0 ? 'left' : 'right' }}
          >
            <div style={{ fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.name}</div>
            <div style={{ opacity: 0.85, fontSize: 12.5 }}>{s.progress}/{total}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

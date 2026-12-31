'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { fieldDirection, projectile } from '@/lib/physicsSim';

type Mode = 'projectile' | 'orbit' | 'field';

const MODES: Record<Mode, { title: string; a: [string, number, number, number]; b: [string, number, number, number] }> = {
  projectile: { title: 'Projectile motion', a: ['Speed (m/s)', 5, 30, 20], b: ['Angle (degrees)', 5, 85, 45] },
  orbit: { title: 'Orbits', a: ['Orbit radius', 3, 10, 5], b: ['Tilt (degrees)', 0, 90, 20] },
  field: { title: 'Electric field', a: ['Separation', 2, 10, 6], b: ['Second charge: 1 is positive, -1 is negative', -1, 1, -1] },
};

export default function PhysicsLab() {
  const box = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>('projectile');
  const [a, setA] = useState(20);
  const [b, setB] = useState(45);
  const [failed, setFailed] = useState(false);
  const params = useRef({ mode, a, b });

  useEffect(() => {
    params.current = { mode, a, b };
  }, [mode, a, b]);

  useEffect(() => {
    let stop = () => {};
    let gone = false;
    // three.js is loaded only when this page is opened.
    Promise.all([import('three'), import('three/examples/jsm/controls/OrbitControls.js')]).then(([THREE, { OrbitControls }]) => {
      const el = box.current;
      if (gone || !el) return;
      const renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      el.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      scene.background = new THREE.Color('#0d0d1a');
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 500);
      camera.position.set(0, 9, 24);
      const controls = new OrbitControls(camera, renderer.domElement);
      let group = new THREE.Group();
      scene.add(group);
      let mover: InstanceType<typeof THREE.Mesh> | null = null;
      let key = '';
      let frame = 0;
      let clock = 0;
      let last = performance.now();

      const ball = (r: number, color: string) => new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshBasicMaterial({ color }));
      const line = (points: [number, number, number][], color: string) =>
        new THREE.Line(new THREE.BufferGeometry().setFromPoints(points.map((p) => new THREE.Vector3(...p))), new THREE.LineBasicMaterial({ color }));
      const clear = () =>
        group.traverse((o) => {
          const mesh = o as InstanceType<typeof THREE.Mesh>;
          mesh.geometry?.dispose();
          (mesh.material as InstanceType<typeof THREE.Material> | undefined)?.dispose();
        });

      function build(m: Mode, va: number, vb: number) {
        clear();
        scene.remove(group);
        group = new THREE.Group();
        scene.add(group);
        mover = null;
        if (m === 'projectile') {
          const { range } = projectile(va, vb);
          const s = 0.2;
          const tan = Math.tan((vb * Math.PI) / 180);
          const path = Array.from({ length: 61 }, (_, i): [number, number, number] => {
            const x = (range * i) / 60;
            return [(x - range / 2) * s, x * tan * (1 - x / range) * s, 0];
          });
          group.add(line(path, '#ffb703'), new THREE.GridHelper(24, 24, '#444466', '#222244'));
          mover = ball(0.35, '#ff5d8f');
          group.add(mover);
        } else if (m === 'orbit') {
          const tilt = (vb * Math.PI) / 180;
          const ring = Array.from({ length: 121 }, (_, i): [number, number, number] => {
            const t = (i / 120) * Math.PI * 2;
            return [va * Math.cos(t), va * Math.sin(t) * Math.sin(tilt), va * Math.sin(t) * Math.cos(tilt)];
          });
          group.add(ball(1.6, '#3a86ff'), line(ring, '#8888aa'));
          mover = ball(0.35, '#ffffff');
          group.add(mover);
        } else {
          const charges = [{ x: -va / 2, q: 1 }, { x: va / 2, q: vb < 0 ? -1 : 1 }];
          charges.forEach((c) => {
            const s = ball(0.5, c.q > 0 ? '#ff4d4d' : '#4d79ff');
            s.position.x = c.x;
            group.add(s);
          });
          // field lines start around each positive charge
          charges.filter((c) => c.q > 0).forEach((c) => {
            for (let i = 0; i < 26; i++) {
              const y = 1 - (2 * (i + 0.5)) / 26;
              const rad = Math.sqrt(1 - y * y);
              const turn = i * 2.4;
              let p: [number, number, number] = [c.x + 0.6 * rad * Math.cos(turn), 0.6 * y, 0.6 * rad * Math.sin(turn)];
              const points = [p];
              for (let n = 0; n < 220; n++) {
                const d = fieldDirection(p, charges);
                p = [p[0] + d[0] * 0.15, p[1] + d[1] * 0.15, p[2] + d[2] * 0.15];
                points.push(p);
                if (Math.hypot(...p) > 14 || charges.some((o) => o.q < 0 && Math.hypot(p[0] - o.x, p[1], p[2]) < 0.5)) break;
              }
              group.add(line(points, '#ffd166'));
            }
          });
        }
      }

      function draw(now: number) {
        const { mode: m, a: va, b: vb } = params.current;
        const next = `${m}|${va}|${vb}`;
        if (next !== key) {
          key = next;
          clock = 0;
          build(m, va, vb);
        }
        clock += Math.min(now - last, 100) / 1000;
        last = now;
        if (mover && m === 'projectile') {
          const { time, range } = projectile(va, vb);
          const x = (range * (clock % time)) / time;
          mover.position.set((x - range / 2) * 0.2, x * Math.tan((vb * Math.PI) / 180) * (1 - x / range) * 0.2, 0);
        } else if (mover) {
          const t = clock * 14 * va ** -1.5; // Kepler: period grows as radius^1.5
          const tilt = (vb * Math.PI) / 180;
          mover.position.set(va * Math.cos(t), va * Math.sin(t) * Math.sin(tilt), va * Math.sin(t) * Math.cos(tilt));
        }
        const width = el!.clientWidth;
        const height = el!.clientHeight;
        if (renderer.domElement.width !== Math.floor(width * renderer.getPixelRatio())) {
          renderer.setSize(width, height);
          camera.aspect = width / height;
          camera.position.set(0, 9, 24).multiplyScalar(Math.max(1, 1.3 / camera.aspect));
          camera.updateProjectionMatrix();
        }
        controls.update();
        renderer.render(scene, camera);
        frame = requestAnimationFrame(draw);
      }
      frame = requestAnimationFrame(draw);

      stop = () => {
        cancelAnimationFrame(frame);
        clear();
        controls.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    }).catch((e) => {
      console.error('3D failed:', e);
      setFailed(true);
    });
    return () => {
      gone = true;
      stop();
    };
  }, []);

  function choose(m: Mode) {
    setMode(m);
    setA(MODES[m].a[3]);
    setB(MODES[m].b[3]);
  }

  const info = MODES[mode];
  const p = projectile(a, b);
  const slider = ([label, min, max]: [string, number, number, number], value: number, set: (n: number) => void, step: number) => (
    <label style={{ display: 'block', fontSize: 13, color: 'var(--ink)', marginTop: 10 }}>
      {label}: <strong>{value}</strong>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} style={{ width: '100%' }} />
    </label>
  );

  return (
    <main style={{ maxWidth: 900, margin: '0 auto', padding: 'clamp(14px, 4vw, 36px)' }}>
      <h1 className="font-display text-2xl" style={{ color: 'var(--indigo)' }}>Physics lab</h1>
      <Link href="/tools/periodic-table" style={{ fontSize: 13, textDecoration: 'underline' }}>Periodic table</Link>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '12px 0' }}>
        {(Object.keys(MODES) as Mode[]).map((m) => (
          <button key={m} onClick={() => choose(m)} aria-pressed={mode === m}
            style={{ padding: '8px 14px', borderRadius: 20, border: '1px solid var(--border)', background: mode === m ? 'var(--marigold)' : 'var(--surface)', color: 'var(--ink)', cursor: 'pointer' }}>
            {MODES[m].title}
          </button>
        ))}
      </div>
      <div ref={box} style={{ height: 'min(60vh, 480px)', borderRadius: 14, overflow: 'hidden', background: '#0d0d1a' }} />
      {failed && <p role="alert">3D could not start on this device.</p>}
      {slider(info.a, a, setA, 1)}
      {slider(info.b, b, setB, mode === 'field' ? 2 : 1)}
      <p style={{ marginTop: 12, fontSize: 14, color: 'var(--ink)' }}>
        {mode === 'projectile' && `Time ${p.time.toFixed(2)} s · range ${p.range.toFixed(1)} m · height ${p.height.toFixed(1)} m. Range = u² sin 2θ / g.`}
        {mode === 'orbit' && `T² ∝ r³: a wider orbit is slower. Relative period ${((a / 5) ** 1.5).toFixed(2)}× that of radius 5.`}
        {mode === 'field' && 'Field lines leave positive charges and end on negative ones. Like charges push the lines apart. Drag to rotate.'}
      </p>
    </main>
  );
}

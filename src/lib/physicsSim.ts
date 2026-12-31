export const G = 9.8;

/** Projectile from level ground, no air resistance. */
export function projectile(u: number, degrees: number) {
  const a = (degrees * Math.PI) / 180;
  const time = (2 * u * Math.sin(a)) / G;
  return { time, range: u * Math.cos(a) * time, height: (u * Math.sin(a)) ** 2 / (2 * G) };
}

export type Charge = { x: number; q: number };

/** Direction of the electric field (unit vector) at a point, for charges on the x axis. */
export function fieldDirection(p: [number, number, number], charges: Charge[]): [number, number, number] {
  const e: [number, number, number] = [0, 0, 0];
  for (const c of charges) {
    const d = [p[0] - c.x, p[1], p[2]];
    const r = Math.hypot(d[0], d[1], d[2]) || 1e-6;
    for (let i = 0; i < 3; i++) e[i] += (c.q * d[i]) / r ** 3;
  }
  const size = Math.hypot(...e) || 1;
  return [e[0] / size, e[1] / size, e[2] / size];
}

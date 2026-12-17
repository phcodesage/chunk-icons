// Small geometry helpers used while drawing icons on the 24px grid.
const f = (n) => +n.toFixed(2);

/** Rotate (and optionally scale) a "x y x y ..." point list around 12,12. */
export function rp(points, deg, s = 1) {
  const n = points.trim().split(/[\s,]+/).map(Number);
  const r = (deg * Math.PI) / 180;
  const c = Math.cos(r), si = Math.sin(r);
  const out = [];
  for (let i = 0; i < n.length; i += 2) {
    const x = (n[i] - 12) * s, y = (n[i + 1] - 12) * s;
    out.push(f(12 + x * c - y * si), f(12 + x * si + y * c));
  }
  return out.join(' ');
}

/** Mirror a point list horizontally (x -> 24 - x). */
export function mx(points) {
  const n = points.trim().split(/[\s,]+/).map(Number);
  return n.map((v, i) => (i % 2 ? v : f(24 - v))).join(' ');
}

/** n-point star polygon. */
export function star(cx, cy, R, r, n = 5, rot = -90) {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const a = ((rot + (i * 180) / n) * Math.PI) / 180;
    const rad = i % 2 ? r : R;
    pts.push(f(cx + rad * Math.cos(a)), f(cy + rad * Math.sin(a)));
  }
  return pts.join(' ');
}

/** Blocky gear: square teeth around a ring. */
export function gear(cx, cy, ro, ri, teeth = 8, toothFrac = 0.42) {
  const pts = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step - Math.PI / 2;
    const h = (step * toothFrac) / 2;
    // tooth: two outer corners, then valley corners
    const p = (ang, rad) => pts.push(f(cx + rad * Math.cos(ang)), f(cy + rad * Math.sin(ang)));
    p(a - h * 1.15, ri);
    p(a - h * 0.8, ro);
    p(a + h * 0.8, ro);
    p(a + h * 1.15, ri);
  }
  return pts.join(' ');
}

/** Regular polygon. */
export function ngon(cx, cy, r, n, rot = -90) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = ((rot + (i * 360) / n) * Math.PI) / 180;
    pts.push(f(cx + r * Math.cos(a)), f(cy + r * Math.sin(a)));
  }
  return pts.join(' ');
}

// Corner badge (bottom-right, 13..21) used by the *-plus / *-minus / *-check / *-x families.
export const BADGE = 'aR 12.5 12.5 9 9 2.5';
export const GLYPH = {
  plus: 'kL 17 15.1 17 18.9; kL 15.1 17 18.9 17',
  minus: 'kL 15.1 17 18.9 17',
  check: 'kL 15.2 17.1 16.5 18.4 18.8 15.7',
  x: 'kL 15.6 15.6 18.4 18.4; kL 18.4 15.6 15.6 18.4',
};

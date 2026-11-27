// Pose helpers for the stick-figure animations (side view, person faces right).
// Coordinates are SVG units. The floor contact line is y = 170.

export type P = [number, number];

export type Pose = {
  f: P; // foot (ankle)
  k: P; // knee
  hip: P;
  s: P; // shoulder
  e: P; // elbow
  h: P; // hand
  head?: P; // head centre (default: along the torso)
  m?: P; // middle of the spine (for arching)
  k2?: P; // second leg, drawn dimmer behind
  f2?: P;
  t?: P; // toe
};

export type Frame = { pose: Pose; ms: number; label: string };
export type Rect = { x: number; y: number; w: number; h: number };
export type AnimSpec = { frames: Frame[]; props?: Rect[]; viewBox?: string; tip?: string };

export const FLOOR = 170;
const rad = (d: number) => (d * Math.PI) / 180;
const go = (p: P, len: number, deg: number): P => [p[0] + len * Math.cos(rad(deg)), p[1] + len * Math.sin(rad(deg))];

// ---------- Forward kinematics ----------
// Angles are absolute directions in degrees: 0 = right, 90 = down, -90 = up, 180 = left.
export type Ang = {
  torso: number; // hip -> shoulder
  thigh: number; // hip -> knee
  shin: number; // knee -> foot
  upper: number; // shoulder -> elbow
  fore: number; // elbow -> hand
  thigh2?: number;
  shin2?: number;
  foot?: number; // ankle -> toe (default 0)
  neck?: number; // head direction relative to the torso
};
export type Opts = {
  anchor?: 'f' | 'k' | 'hip' | 's' | 'e' | 'h' | 't';
  x?: number; // x position of the anchor joint
  lift?: number; // lift the whole body off the floor (jumps)
  head?: P; // head offset
};

const KEYS = ['f', 'k', 'hip', 's', 'e', 'h', 'head', 'm', 'k2', 'f2', 't'] as const;

export function fk(a: Ang, o: Opts = {}): Pose {
  const hip: P = [0, 0];
  const s = go(hip, 55, a.torso);
  const k = go(hip, 40, a.thigh);
  const f = go(k, 40, a.shin);
  const e = go(s, 38, a.upper);
  const h = go(e, 38, a.fore);
  const t = go(f, 14, a.foot ?? 0);
  let head = go(s, 26, a.torso + (a.neck ?? 0));
  if (o.head) head = [head[0] + o.head[0], head[1] + o.head[1]];
  const p: Pose = { f, k, hip, s, e, h, t, head };
  if (a.thigh2 !== undefined) {
    p.k2 = go(hip, 40, a.thigh2);
    p.f2 = go(p.k2, 40, a.shin2 ?? a.thigh2);
  }
  const pts = [f, k, hip, s, e, h, t, p.k2, p.f2].filter(Boolean) as P[];
  const lowest = Math.max(...pts.map(q => q[1]));
  const dy = FLOOR - lowest - (o.lift ?? 0);
  const dx = (o.x ?? 150) - p[o.anchor ?? 'hip']![0];
  KEYS.forEach(key => {
    const q = p[key];
    if (q) p[key] = [q[0] + dx, q[1] + dy];
  });
  return p;
}

// ---------- Plank family (hands planted, body pivots from the toes) ----------
const PB = 185; // toe to shoulder
const PA = 40; // upper arm and forearm

function armIK(H: P, S: P, len: number): P {
  const vx = S[0] - H[0];
  const vy = S[1] - H[1];
  const d = Math.hypot(vx, vy) || 1;
  const he = Math.sqrt(Math.max(len * len - (d / 2) * (d / 2), 0));
  return [(H[0] + S[0]) / 2 + (vy / d) * he, (H[1] + S[1]) / 2 - (vx / d) * he];
}

const headAlong = (from: P, to: P): P => {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const L = Math.hypot(dx, dy) || 1;
  return [to[0] + (dx / L) * 26, to[1] + (dy / L) * 26];
};

// h = shoulder height above the hands
export function plank(o: { handX: number; handY: number; toeX: number; toeY: number; h: number }): Pose {
  const H: P = [o.handX, o.handY];
  const T: P = [o.toeX, o.toeY];
  const sy = o.handY - o.h;
  const S: P = [o.toeX + Math.sqrt(PB * PB - (o.toeY - sy) ** 2), sy];
  const hip: P = [T[0] + (S[0] - T[0]) * 0.55, T[1] + (S[1] - T[1]) * 0.55];
  const k: P = [(T[0] + hip[0]) / 2, (T[1] + hip[1]) / 2];
  return { f: T, k, hip, s: S, e: armIK(H, S, PA), h: H, head: headAlong(hip, S) };
}

// toe x so that the arms are straight and vertical at the top (shoulder height `top`)
export const plankToe = (handX: number, handY: number, toeY: number, top = 2 * PA) =>
  handX - Math.sqrt(PB * PB - (toeY - (handY - top)) ** 2);

// Knee push-up: knees on the floor
const KL = 134;
const KX = 215 - Math.sqrt(KL * KL - 80 * 80);
export function kneePlank(h: number): Pose {
  const H: P = [215, FLOOR];
  const K: P = [KX, FLOOR];
  const sy = FLOOR - h;
  const S: P = [KX + Math.sqrt(KL * KL - (FLOOR - sy) ** 2), sy];
  const hip: P = [K[0] + (S[0] - K[0]) * 0.38, K[1] + (S[1] - K[1]) * 0.38];
  return { f: [K[0] - 44, K[1] - 26], k: K, hip, s: S, e: armIK(H, S, PA), h: H, head: headAlong(hip, S) };
}

// ---------- Two-bone helpers ----------
// Joint (elbow or knee) between a and b for a limb with segment lengths l1 and l2.
// side flips which way it bends (perpendicular to the a -> b direction).
export function bend(a: P, b: P, l1 = 38, l2 = 38, side: 1 | -1 = 1): P {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const raw = Math.hypot(dx, dy) || 1;
  const d = Math.min(raw, l1 + l2 - 0.01);
  const x = (d * d + l1 * l1 - l2 * l2) / (2 * d);
  const y = Math.sqrt(Math.max(l1 * l1 - x * x, 0));
  const ux = dx / raw;
  const uy = dy / raw;
  return [a[0] + ux * x - uy * y * side, a[1] + uy * x + ux * y * side];
}

// Put the hand on a target point and re-solve the elbow, so the arm keeps its length.
// If the target is out of reach the hand stops at full stretch toward it.
export function handTo(p: Pose, target: P, side: 1 | -1 = 1): Pose {
  const dx = target[0] - p.s[0];
  const dy = target[1] - p.s[1];
  const raw = Math.hypot(dx, dy) || 1;
  const d = Math.min(raw, 75.99);
  const h: P = [p.s[0] + (dx / raw) * d, p.s[1] + (dy / raw) * d];
  return { ...p, h, e: bend(p.s, h, 38, 38, side) };
}

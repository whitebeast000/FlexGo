import { SLOW } from './speed';
import { bend } from './poseKit';

// Front view: the camera looks at the person head-on, so hand width is visible.
// Coordinates are SVG units, the floor is y = 170 and the body is centred on x = 150.
export type P = [number, number];
export type FPose = {
  head: P;
  sL: P; sR: P; // shoulders (left / right on screen)
  eL: P; eR: P; // elbows
  hL: P; hR: P; // hands
  hipL: P; hipR: P; // hips (push-ups: far away, drawn faint)
  fL: P; fR: P; // feet
  kL?: P; kR?: P; // knees (only the standing and seated poses have them)
};
export type FFrame = { pose: FPose; ms: number; label: string };
export type FProp = { x: number; y: number; w: number; h: number; faint?: boolean };
// solid = a normal upright/seated body (solid legs, torso and neck); otherwise the push-up style, with the body receding behind the arms.
export type FrontSpec = { frames: FFrame[]; props?: FProp[]; diamond?: boolean; solid?: boolean; viewBox?: string; tip?: string };

const CX = 150;
const SW = 28; // half shoulder width
const ARM = 76; // upper arm + forearm

type PoseOpts = { hy?: number; feetY?: number };

// sy = shoulder height, hand = hand distance from the centre line, (ex, ey) = elbow offset from the centre line and its height.
// hy = height of the hands (170 = floor), feetY = height of the far-away feet (160 = on the floor, smaller = raised).
const pose = (sy: number, hand: number, ex: number, ey: number, o: PoseOpts = {}): FPose => {
  const hy = o.hy ?? 170;
  const feetY = o.feetY ?? 160;
  const hipY = sy + (feetY - sy) * 0.45;
  return {
    head: [CX, sy - 6],
    sL: [CX - SW, sy], sR: [CX + SW, sy],
    eL: [CX - ex, ey], eR: [CX + ex, ey],
    hL: [CX - hand, hy], hR: [CX + hand, hy],
    hipL: [CX - 13, hipY], hipR: [CX + 13, hipY],
    fL: [CX - 15, feetY], fR: [CX + 15, feetY],
  };
};

// A push-up variant as a top pose (arms straight) and a bottom pose (forearms upright).
// exBot / eyBot place the elbow at the bottom (eyBot is its height above the hands).
const variant = (o: { hand: number; exBot: number; eyBot?: number } & PoseOpts) => {
  const hy = o.hy ?? 170;
  const dx = Math.abs(SW - o.hand);
  const syTop = hy - Math.sqrt(ARM * ARM - dx * dx);
  const syBot = hy - 38;
  return {
    top: pose(syTop, o.hand, (SW + o.hand) / 2, (syTop + hy) / 2, o),
    bot: pose(syBot, o.hand, o.exBot, hy - (o.eyBot ?? 38), o),
  };
};

const f = (p: FPose, ms: number, label: string): FFrame => ({ pose: p, ms: Math.round(ms * SLOW), label });
const cyc = (A: FPose, B: FPose, l: [string, string, string, string]): FFrame[] => [
  f(A, 500, l[0]), f(A, 1500, l[1]), f(B, 500, l[2]), f(B, 1500, l[3]),
];

// ---------- Hand-position variants ----------
const std = variant({ hand: 34, exBot: 42, eyBot: 34 }); // hands a little wider than the shoulders
const wide = variant({ hand: 66, exBot: 66 }); // upper arms level, forearms upright
const close = variant({ hand: 16, exBot: 36, eyBot: 28 }); // narrower than the shoulders
const diamond = variant({ hand: 8, exBot: 36, eyBot: 24 }); // hands together under the chest

// ---------- Shoulder taps: one hand crosses to the opposite shoulder ----------
const tapTop = std.top;
const tapPose = (hand: 'R' | 'L'): FPose => {
  const p = { ...tapTop };
  const sx = hand === 'R' ? p.sR : p.sL;
  const target: P = hand === 'R' ? [p.sL[0] + 4, p.sL[1] + 10] : [p.sR[0] - 4, p.sR[1] + 10];
  const dx = target[0] - sx[0];
  const dy = target[1] - sx[1];
  const len = Math.hypot(dx, dy) || 1;
  const reach = Math.min(len, ARM - 0.01);
  const h: P = [sx[0] + (dx / len) * reach, sx[1] + (dy / len) * reach];
  const e = bend(sx, h, 38, 38, hand === 'R' ? -1 : 1) as P; // elbow dips down and across
  if (hand === 'R') { p.hR = h; p.eR = e; } else { p.hL = h; p.eL = e; }
  return p;
};
const tapR = tapPose('R');
const tapL = tapPose('L');


// ---------- Standing body, front view ----------
// Angles are screen directions: 0 = right, 90 = down, 180 = left, -90 = up.
// A limb describes the RIGHT side of the screen; the left side is its mirror unless given.
const rad = (d: number) => (d * Math.PI) / 180;
const go = (p: P, len: number, deg: number): P => [p[0] + len * Math.cos(rad(deg)), p[1] + len * Math.sin(rad(deg))];
type Limb = { ua: number; fa: number; th: number; sh: number }; // upper arm, forearm, thigh, shin
const mirror = (l: Limb): Limb => ({ ua: 180 - l.ua, fa: 180 - l.fa, th: 180 - l.th, sh: 180 - l.sh });
const REST: Limb = { ua: 82, fa: 84, th: 88, sh: 88 };

const standFront = (R: Limb, L: Limb = mirror(R), o: { lift?: number; head?: P; armScale?: number } = {}): FPose => {
  const k = o.armScale ?? 1; // < 1 foreshortens the arms (used for arm circles)
  const hipR: P = [10, 0];
  const hipL: P = [-10, 0];
  const sR: P = [22, -55];
  const sL: P = [-22, -55];
  const arm = (s: P, l: Limb): [P, P] => {
    const e = go(s, 38 * k, l.ua);
    return [e, go(e, 38 * k, l.fa)];
  };
  const leg = (h: P, l: Limb): [P, P] => {
    const kn = go(h, 40, l.th);
    return [kn, go(kn, 40, l.sh)];
  };
  const [eR, hR] = arm(sR, R);
  const [eL, hL] = arm(sL, L);
  const [kR, fR] = leg(hipR, R);
  const [kL, fL] = leg(hipL, L);
  const head: P = [(o.head?.[0] ?? 0), -55 - 26 + (o.head?.[1] ?? 0)];
  const dy = 170 - (o.lift ?? 0) - Math.max(fR[1], fL[1], kR[1], kL[1]);
  const m = (p: P): P => [Math.round((p[0] + 150) * 10) / 10, Math.round((p[1] + dy) * 10) / 10];
  return { head: m(head), sL: m(sL), sR: m(sR), eL: m(eL), eR: m(eR), hL: m(hL), hR: m(hR), hipL: m(hipL), hipR: m(hipR), kL: m(kL), kR: m(kR), fL: m(fL), fR: m(fR) };
};

// ---------- Jumping jacks ----------
const jjRest = standFront(REST);
const jjMid = standFront({ ua: 8, fa: 6, th: 78, sh: 80 }, undefined, { lift: 14 });
const jjOut = standFront({ ua: -62, fa: -66, th: 66, sh: 68 }, undefined, { lift: 6 });

// ---------- Step jacks: one leg steps out, both arms go overhead ----------
const sjUp: Limb = { ua: -62, fa: -66, th: 88, sh: 88 };
const sjHalf: Limb = { ua: 8, fa: 6, th: 88, sh: 88 };
const stepOut = (side: 'R' | 'L', arms: Limb, leg: { th: number; sh: number }): FPose => {
  const R: Limb = side === 'R' ? { ...arms, ...leg } : arms;
  const L: Limb = side === 'L' ? { ...mirror(arms), th: 180 - leg.th, sh: 180 - leg.sh } : mirror(arms);
  return standFront(R, L);
};
const sjA = standFront(REST);
const sjMR = stepOut('R', sjHalf, { th: 76, sh: 78 });
const sjBR = stepOut('R', sjUp, { th: 62, sh: 66 });
const sjML = stepOut('L', sjHalf, { th: 76, sh: 78 });
const sjBL = stepOut('L', sjUp, { th: 62, sh: 66 });

// ---------- Arm circles: arms out to the sides, the hands trace small circles ----------
const circlePose = (deg: number): FPose => {
  const a = 15 * Math.sin(rad(deg)); // hand goes up and down
  const k = 1 + 0.1 * Math.cos(rad(deg)); // and forward and back (looks like a longer / shorter arm)
  return standFront({ ua: -a, fa: -a, th: 88, sh: 88 }, undefined, { armScale: k });
};
const CIRCLE = [0, 45, 90, 135, 180, 225, 270, 315].map(circlePose);

// ---------- Neck rolls: chin down -> one ear to the shoulder -> head back -> other ear ----------
const neckPose = (deg: number): FPose =>
  standFront(REST, undefined, { head: [Math.round(20 * Math.sin(rad(deg))), Math.round(2 + 6 * Math.cos(rad(deg)))] });
const NECK = [0, 45, 90, 135, 180, 225, 270, 315].map(neckPose);

// ---------- Shoulder stretch: one arm across the chest, the other arm pulls it in ----------
const ssRest = standFront(REST);
const ssMid = standFront({ ...REST, ua: 128, fa: 130 }, mirror(REST)); // right arm swings across, left arm stays down
const ssCross = (() => {
  const p = standFront(REST);
  // the right arm points across the chest (shorter on screen because it also points toward the camera)
  const eR: P = [p.sR[0] - 24, p.sR[1] + 4];
  const hR: P = [p.sR[0] - 48, p.sR[1] + 7];
  const hL: P = [eR[0] + 2, eR[1] - 2]; // left hand holds the right upper arm
  return { ...p, eR, hR, hL, eL: bend(p.sL, hL, 38, 38, 1) as P };
})();

// ---------- Butterfly stretch: seated, soles together, knees open out to the sides ----------
const bfPose = (kneeX: number, kneeY: number, shoulderY: number): FPose => {
  const hipY = 164;
  const sR: P = [172, shoulderY];
  const sL: P = [128, shoulderY];
  const hR: P = [163, 170]; // hands hold the feet
  const hL: P = [137, 170];
  return {
    head: [150, shoulderY - 22],
    sL, sR,
    eR: bend(sR, hR, 38, 38, -1) as P, hR,
    eL: bend(sL, hL, 38, 38, 1) as P, hL,
    hipL: [140, hipY], hipR: [160, hipY],
    kL: [150 - kneeX, kneeY], kR: [150 + kneeX, kneeY],
    fL: [140, 170], fR: [160, 170],
  };
};
const bfUp = bfPose(42, 148, 109); // sit tall, knees lifted
const bfDown = bfPose(50, 166, 124); // knees dropped, lean in a little

// ---------- Side plank (seen from the front: chest toward the camera, head on the left) ----------
const SP_S: P = [110, 132]; // bottom shoulder, directly over the elbow on the floor
const SP_F: P = [239.5, 170]; // feet
const spPose = (hip: P): FPose => {
  const toHead = (() => {
    const dx = SP_S[0] - hip[0];
    const dy = SP_S[1] - hip[1];
    const len = Math.hypot(dx, dy) || 1;
    return [SP_S[0] + (dx / len) * 26, SP_S[1] + (dy / len) * 26] as P;
  })();
  const knee = bend(hip, SP_F, 40, 40, -1) as P;
  const up: P = [3, -12]; // the top leg sits just above the bottom leg
  const sR: P = [116, 107]; // top shoulder, stacked above the bottom shoulder
  return {
    head: toHead,
    sL: SP_S, sR,
    eL: [110, 170], hL: [96, 170], // forearm lies on the floor, pointing toward the camera
    eR: [116, 69], hR: [116, 31], // top arm reaches up
    hipL: hip, hipR: [hip[0] + up[0], hip[1] + up[1]],
    kL: knee, kR: [knee[0] + up[0], knee[1] + up[1]],
    fL: SP_F, fR: [SP_F[0] + up[0], SP_F[1] + up[1]],
  };
};
const spDown = spPose([158, 165]); // hips low
const spUp = spPose([162.8, 147.5]); // straight line from head to feet

export const FRONT_DATA: Record<string, FrontSpec> = {
  'standard-pushup': {
    frames: cyc(std.top, std.bot, ['Start in a straight plank', 'Lower your chest', 'Elbows at about 90 degrees', 'Press back up']),
    viewBox: '0 60 300 130', tip: 'Front view',
  },
  'wide-pushup': {
    frames: cyc(wide.top, wide.bot, ['Hands wider than your shoulders', 'Lower your chest', 'Keep your back flat', 'Press up and squeeze your chest']),
    viewBox: '0 60 300 130', tip: 'Front view',
  },
  'close-pushup': {
    frames: cyc(close.top, close.bot, ['Hands slightly narrower than shoulders', 'Lower with elbows tucked', 'Elbows brush your sides', 'Press back up']),
    viewBox: '0 60 300 130', tip: 'Front view',
  },
  'diamond-pushup': {
    frames: cyc(diamond.top, diamond.bot, ['Thumbs and fingers form a diamond', 'Lower your chest to your hands', 'Elbows stay close', 'Press back up']),
    diamond: true, viewBox: '0 60 300 130', tip: 'Front view',
  },
  'shoulder-taps': {
    frames: [
      f(tapTop, 600, 'Hold a high plank'), f(tapTop, 900, 'Tap your shoulder'),
      f(tapR, 700, 'Keep your hips still'), f(tapR, 900, 'Hand back down'),
      f(tapTop, 600, 'Hold a high plank'), f(tapTop, 900, 'Tap your other shoulder'),
      f(tapL, 700, 'Keep your hips still'), f(tapL, 900, 'Hand back down'),
    ],
    viewBox: '0 60 300 130', tip: 'Front view',
  },
  // ----- Not push-ups: these are about what happens sideways -----
  'jumping-jacks': {
    frames: [
      f(jjRest, 350, 'Feet together, arms down'), f(jjMid, 300, 'Jump out, arms up'),
      f(jjOut, 350, 'Land softly'), f(jjMid, 300, 'Jump back to start'),
    ],
    solid: true, viewBox: '0 -70 300 270', tip: 'Front view',
  },
  'step-jacks': {
    frames: [
      f(sjA, 400, 'Feet together'), f(sjMR, 350, 'Step out, arms up'), f(sjBR, 450, 'Reach overhead'), f(sjMR, 350, 'Step back, arms down'),
      f(sjA, 400, 'Feet together'), f(sjML, 350, 'Step out, arms up'), f(sjBL, 450, 'Reach overhead'), f(sjML, 350, 'Step back, arms down'),
    ],
    solid: true, viewBox: '0 -70 300 270', tip: 'Front view',
  },
  'arm-circles': {
    frames: CIRCLE.map(p => f(p, 250, 'Make small circles')),
    solid: true, viewBox: '0 -30 300 230', tip: 'Front view',
  },
  'neck-rolls': {
    frames: NECK.map(p => f(p, 380, 'Roll your head slowly')),
    solid: true, viewBox: '0 -30 300 230', tip: 'Front view',
  },
  'shoulder-stretch': {
    frames: [
      f(ssRest, 900, 'Stand tall'), f(ssRest, 450, 'Bring one arm across your chest'),
      f(ssMid, 500, 'Bring one arm across your chest'), f(ssCross, 1000, 'Hold, press gently with the other arm'),
      f(ssCross, 500, 'Release'), f(ssMid, 450, 'Release'),
    ],
    solid: true, viewBox: '0 -30 300 230', tip: 'Front view',
  },
  'butterfly-stretch': {
    frames: [
      f(bfUp, 900, 'Soles of your feet together'), f(bfUp, 1400, 'Let your knees drop'),
      f(bfDown, 900, 'Hold and breathe'), f(bfDown, 1400, 'Lift your knees'),
    ],
    solid: true, viewBox: '0 70 300 130', tip: 'Front view',
  },
  'side-plank': {
    frames: [
      f(spDown, 900, 'Lie on your side'), f(spDown, 1500, 'Press up and lift your hips'),
      f(spUp, 900, 'Hold in one straight line'), f(spUp, 1500, 'Lower with control'),
    ],
    solid: true, viewBox: '0 15 300 170', tip: 'Front view',
  },
};

import { slow } from './speed';
import { AnimSpec, Frame, Pose, Ang, Opts, P, fk, plank, plankToe, kneePlank, handTo } from './poseKit';

// A frame = a pose + how long (ms) it takes to move on to the NEXT frame.
const f = (pose: Pose, ms: number, label: string): Frame => ({ pose, ms, label });

// A -> B -> A, with a short hold at both ends.
type L4 = [string, string, string, string];
const cyc = (A: Pose, B: Pose, l: L4, ms = 1400, hold = 500): Frame[] => [
  f(A, hold, l[0]), f(A, ms, l[1]), f(B, hold, l[2]), f(B, ms, l[3]),
];

// Standing figure, arms hanging a little forward. Foot (toe) is the anchor.
const ST: Ang = { torso: -90, thigh: 90, shin: 90, upper: 80, fore: 78 };
const stand = (a: Partial<Ang> = {}, o: Opts = {}) => fk({ ...ST, ...a }, { anchor: 't', x: 150, ...o });
const lie = { head: [0, -6] as [number, number] };

const VB_STAND = '0 -30 300 230';
const VB_JUMP = '0 -70 300 270';
const VB_FLOOR = '0 40 300 160';
const VB_LOW = '0 70 300 130';

// ---------- Push-up family ----------
const TX = plankToe(215, 170, 170, 80);
const pTop = plank({ handX: 215, handY: 170, toeX: TX, toeY: 170, h: 80 });
const pBot = plank({ handX: 215, handY: 170, toeX: TX, toeY: 170, h: 55.7 });
const pushup = (l: L4): AnimSpec => ({ frames: cyc(pTop, pBot, l, 1500, 400), viewBox: '0 40 300 160' });

const TXi = plankToe(215, 130, 170, 80);
const iTop = plank({ handX: 215, handY: 130, toeX: TXi, toeY: 170, h: 80 });
const iBot = plank({ handX: 215, handY: 130, toeX: TXi, toeY: 170, h: 55.7 });

const TXd = plankToe(215, 170, 110, 80);
const dTop = plank({ handX: 215, handY: 170, toeX: TXd, toeY: 110, h: 80 });
const dBot = plank({ handX: 215, handY: 170, toeX: TXd, toeY: 110, h: 55 });

const kTop = kneePlank(80);
const kBot = kneePlank(55);

// Pike push-up (hips high)
const pikeUp: Pose = { f: [60, 170], k: [78.5, 122.5], hip: [97, 75], s: [172, 95], e: [188.5, 132.5], h: [205, 170], head: [154, 118] };
const pikeDown: Pose = { f: [60, 170], k: [90, 126], hip: [120, 82], s: [200, 114], e: [174, 145], h: [205, 170], head: [212, 134] };

// Shoulder taps
const tap: Pose = { ...pTop, e: [236, 104], h: [219, 97] };

// Mountain climbers
const climbA: Pose = { ...pTop, k2: [176, 150], f2: [150, 170] };
const climbB: Pose = { ...pTop, f: [150, 170], k: [176, 150], k2: pTop.k, f2: pTop.f };

// Bench dips
const dipTop: Pose = { f: [195, 170], k: [148, 128], hip: [100, 104], s: [80, 54], e: [77, 86], h: [75, 118], head: [86, 28] };
const dipBot: Pose = { f: [190, 170], k: [150, 140], hip: [104, 132], s: [84, 82], e: [47, 92], h: [75, 118], head: [94, 56] };

// ---------- Abs and floor ----------
const crDown = fk({ torso: 0, thigh: -120, shin: 120, upper: 200, fore: 200 }, { ...lie, x: 100 });
const crUp = fk({ torso: -38, thigh: -120, shin: 120, upper: 200, fore: 200 }, { x: 100 });

const lrDown = fk({ torso: 0, thigh: 180, shin: 180, upper: 180, fore: 180 }, { ...lie, x: 190 });
const lrMid = fk({ torso: 0, thigh: 225, shin: 225, upper: 180, fore: 180 }, { ...lie, x: 190 });
const lrUp = fk({ torso: 0, thigh: 270, shin: 270, upper: 180, fore: 180 }, { ...lie, x: 190 });

const bcA = fk({ torso: -35, thigh: -70, shin: 160, thigh2: 190, shin2: 192, upper: 200, fore: -20 }, { x: 150 });
const bcB = fk({ torso: -35, thigh: 190, shin: 192, thigh2: -70, shin2: 160, upper: -100, fore: 20 }, { x: 150 });

const plA = fk({ torso: -19, thigh: 170, shin: 158, upper: 90, fore: 0 }, { anchor: 'f', x: 60 }); // hips a little low
const plB = fk({ torso: -17, thigh: 163, shin: 163, upper: 90, fore: 0 }, { anchor: 'f', x: 60 }); // straight line

const spA = fk({ torso: 0, thigh: 180, shin: 180, upper: 0, fore: 180 }, { ...lie, anchor: 'f', x: 60 });
const spB = fk({ torso: -34, thigh: 146, shin: 146, upper: 90, fore: 90 }, { anchor: 'f', x: 60 });

// ---------- Legs ----------
const sqDown = stand({ torso: -62, thigh: 12, shin: 100, upper: -10, fore: -10 });
const lgDown = fk({ ...ST, thigh: 0, shin: 90, thigh2: 90, shin2: 175 }, { anchor: 'f', x: 170 });
const lgUp = fk({ ...ST, thigh2: 90, shin2: 90 }, { anchor: 'f', x: 170 });

const gbDown = fk({ torso: 0, thigh: -120, shin: 120, upper: 180, fore: 180 }, { ...lie, anchor: 'f', x: 100 });
const gbUp = fk({ torso: 31, thigh: 195, shin: 72, upper: 180, fore: 180 }, { ...lie, anchor: 'f', x: 100 });

const wsStand = stand({ upper: -5, fore: -5 }, { anchor: 'hip', x: 100 });
const wsSit = fk({ torso: -90, thigh: 0, shin: 90, upper: 30, fore: 0 }, { anchor: 'hip', x: 100 });

const crStand = stand();
const crRaise = stand({ foot: 55 });

// ---------- Back ----------
const suDown = fk({ torso: 0, thigh: 180, shin: 180, upper: 0, fore: 0 }, { ...lie, x: 140 });
const suUp = fk({ torso: -14, thigh: 195, shin: 195, upper: -12, fore: -12, neck: -6 }, { x: 140 });
const rsa = (deg: number) => fk({ torso: -10, thigh: 180, shin: 180, upper: deg, fore: deg }, { x: 140 });

// ---------- Cardio ----------
const upDown = fk({ ...ST, thigh: 0, shin: 90, thigh2: 90, shin2: 90, upper: 40, fore: -20 }, { anchor: 'hip', x: 150 });
const upDown2 = fk({ ...ST, thigh: 90, shin: 90, thigh2: 0, shin2: 90, upper: 120, fore: 100 }, { anchor: 'hip', x: 150 });
const hk1 = fk({ ...ST, thigh: -5, shin: 90, thigh2: 90, shin2: 90, upper: 40, fore: -30 }, { anchor: 'hip', x: 150, lift: 10 });
const hk2 = fk({ ...ST, thigh: 90, shin: 90, thigh2: -5, shin2: 90, upper: 120, fore: 100 }, { anchor: 'hip', x: 150, lift: 10 });
const hkMid = fk({ ...ST, thigh2: 90, shin2: 90, upper: 80, fore: 60 }, { anchor: 'hip', x: 150 });

const guard = fk({ ...ST, thigh: 75, shin: 100, thigh2: 105, shin2: 95, upper: 60, fore: -65 }, { anchor: 'hip', x: 150 });
const punch = fk({ ...ST, torso: -80, thigh: 75, shin: 100, thigh2: 105, shin2: 95, upper: -5, fore: -5 }, { anchor: 'hip', x: 150 });

const stepA = fk({ ...ST, thigh2: 90, shin2: 90 }, { anchor: 't', x: 150 });
const stepB = fk({ ...ST, thigh2: 62, shin2: 92, upper: -70, fore: -80 }, { anchor: 't', x: 150 });

const jjA = fk({ ...ST, thigh2: 90, shin2: 90 }, { anchor: 'hip', x: 150 });
const jjB = fk({ ...ST, thigh: 65, shin: 80, thigh2: 115, shin2: 100, upper: -70, fore: -80 }, { anchor: 'hip', x: 150, lift: 20 });

const jrA = stand({ upper: 100, fore: 20 });
const jrB = stand({ upper: 100, fore: 45 }, { lift: 14 });

// Burpee
const bStand: Pose = { f: [120, 170], k: [120, 130], hip: [120, 90], s: [120, 35], e: [121, 73], h: [122, 111] };
const bSquat: Pose = { f: [120, 170], k: [140, 136], hip: [100, 140], s: [132, 94], e: [146, 128], h: [152, 168] };
const bPlank: Pose = { f: [40.4, 170], k: [73.4, 147.5], hip: [106.5, 125], s: [152, 94], e: [152, 132], h: [152, 170] };
const bPush: Pose = { f: [34.6, 170], k: [71.7, 155.2], hip: [108.9, 140.4], s: [160, 120], e: [128, 140.5], h: [152, 170] };
const bJump: Pose = { f: [120, 152], k: [120, 112], hip: [120, 72], s: [120, 17], e: [128, -15], h: [134, -52] };

// ---------- Flexibility ----------
const arm = (deg: number) => stand({ upper: deg, fore: deg });
const nr = (dx: number, dy: number) => stand({}, { head: [dx, dy] as [number, number] });
// head path for neck rolls: an oval, chin forward -> down -> back -> up
const NECK_PATH: [number, number][] = [0, 45, 90, 135, 180, 225, 270, 315].map(d => [Math.round(11 * Math.cos((d * Math.PI) / 180)), Math.round(4 + 7 * Math.sin((d * Math.PI) / 180))]);

const ssStretch = stand({ upper: -5, fore: -5 });
const tsStretch = stand({ upper: -135, fore: 100 }); // elbow up behind the head, hand down the back
const tsMid = stand({ upper: 175, fore: 175 });
const coStretch = stand({ torso: -96, upper: 130, fore: 120 });

const hsLegs = { thigh: 0, shin: 0, foot: -80, thigh2: -55, shin2: 125 }; // one leg straight, the other foot tucked in
const hsSit = fk({ ...hsLegs, torso: -90, upper: 80, fore: 80 }, { anchor: 'hip', x: 90 });
const hsFold = fk({ ...hsLegs, torso: -24, neck: 8, upper: 30, fore: 30 }, { anchor: 'hip', x: 90 });
const hsReach = handTo(hsFold, hsFold.t!, -1); // hands on the toes

const qsStand = fk({ ...ST, thigh2: 90, shin2: 90 }, { anchor: 'hip', x: 150 });
const qsRaised = fk({ ...ST, thigh: 95, shin: -125, foot: 180, thigh2: 90, shin2: 90 }, { anchor: 'hip', x: 150 }); // toes point away from the hips
const qsPull = handTo(qsRaised, qsRaised.f, 1); // hand holds the ankle
const qsSwing = (shin: number, foot: number, arm: number) => fk({ ...ST, thigh: 94, shin, foot, thigh2: 90, shin2: 90, upper: arm, fore: arm + 10 }, { anchor: 'hip', x: 150 });
const qsM1 = qsSwing(150, 60, 100); // the foot turns with the shin
const qsM2 = qsSwing(208, 120, 115);

const hfKneel = fk({ torso: -90, thigh: 0, shin: 90, thigh2: 118, shin2: 172, upper: 70, fore: 120 }, { anchor: 'f', x: 190 });
const hfPush = fk({ torso: -98, thigh: 8, shin: 90, thigh2: 128, shin2: 172, upper: 70, fore: 120 }, { anchor: 'f', x: 190 });

// Soles together: the heels stay at the groin (shin = 180 - knee rise), only the knees move.
const bfLegs = (rise: number) => ({ thigh: -rise, shin: 180 - rise, thigh2: -rise - 6, shin2: 174 - rise });
const bfRaw = (rise: number, torso: number) => fk({ ...bfLegs(rise), torso, upper: 60, fore: 60 }, { anchor: 'hip', x: 110 });
const bfUp = handTo(bfRaw(32, -90), bfRaw(32, -90).f, -1); // sit tall, hands on the feet
const bfDown = handTo(bfRaw(6, -72), bfRaw(6, -72).f, -1); // knees dropped, lean in a little

const clStand = fk({ ...ST, upper: -15, fore: -10, thigh2: 90, shin2: 90 }, { anchor: 'h', x: 250 });
const clLean = fk({ ...ST, torso: -62, thigh: 50, shin: 85, thigh2: 125, shin2: 125, upper: -25, fore: -20 }, { anchor: 'h', x: 250 });

// Cat-cow (all fours)
const cc = (m: [number, number], head: [number, number]): Pose => ({
  f: [35, 170], k: [75, 170], hip: [75, 130], s: [150, 94], e: [150, 132], h: [150, 170], m, head, t: [49, 170],
});
const ccN = cc([112, 112], [176, 100]);
const ccCat = cc([112, 90], [168, 116]);
const ccCow = cc([112, 128], [174, 78]);

// Child's pose
const cpKneel: Pose = { f: [50, 170], k: [90, 170], hip: [65, 140], s: [65, 85], e: [68, 122], h: [72, 158], head: [65, 59] };
// Torso is always 55 long, pivoting on the hips; arms reach toward a point on the floor.
const cpPose = (torso: number, reach: P, neck: number): Pose => {
  const hip: P = [65, 140];
  const r = (d: number) => (d * Math.PI) / 180;
  const sh: P = [hip[0] + 55 * Math.cos(r(torso)), hip[1] + 55 * Math.sin(r(torso))];
  const head: P = [sh[0] + 26 * Math.cos(r(torso + neck)), sh[1] + 26 * Math.sin(r(torso + neck))];
  return handTo({ f: [50, 170], k: [90, 170], hip, s: sh, e: sh, h: sh, head }, reach, -1);
};
const cpMid = cpPose(-38, [190, 168], 12);
const cpFold = cpPose(6, [200, 170], 22);

// Cobra / sphinx
const cbDown = fk({ torso: 0, thigh: 180, shin: 180, upper: 0, fore: 0 }, { ...lie, x: 100 });
const cbUp = fk({ torso: -25, thigh: 180, shin: 180, upper: 37, fore: 0 }, { x: 100 });

const bench = (x: number, y: number, w: number, h: number) => ({ x, y, w, h });
const wall = (x: number) => bench(x, -30, 10, 200);

const RAW: Record<string, AnimSpec> = {
  // ----- Chest -----
  'standard-pushup': pushup(['Start in a straight plank', 'Lower your chest', 'Elbows at about 90 degrees', 'Press back up']),
  'knee-pushup': { frames: cyc(kTop, kBot, ['Kneel, hands under shoulders', 'Lower your chest', 'Straight line from head to knees', 'Press back up'], 1500, 400), viewBox: '0 40 300 160' },
  'incline-pushup': { frames: cyc(iTop, iBot, ['Hands on a sturdy bench', 'Lower your chest to the edge', 'Keep your body straight', 'Press back up'], 1500, 400), props: [bench(190, 130, 80, 40)], viewBox: '0 20 300 180' },
  'wide-pushup': pushup(['Hands wider than your shoulders', 'Lower your chest', 'Keep your back flat', 'Press up and squeeze your chest']),
  'decline-pushup': { frames: cyc(dTop, dBot, ['Feet on a sturdy bench', 'Lower your chest', 'Core tight', 'Press back up'], 1500, 400), props: [bench(0, 110, 70, 60)], viewBox: '0 30 300 170' },
  // ----- Shoulders -----
  'pike-pushup': { frames: cyc(pikeUp, pikeDown, ['Hips high, arms straight', 'Bend your elbows, head toward the floor', 'Head close to the floor', 'Press back up'], 1500, 400), viewBox: '0 40 300 160' },
  'shoulder-taps': { frames: [f(pTop, 300, 'Hold a high plank'), f(pTop, 450, 'Tap your shoulder'), f(tap, 350, 'Keep your hips still'), f(tap, 450, 'Hand back down')], viewBox: '0 40 300 160' },
  'arm-circles': { frames: [-90, -30, 30, 90, 150, 210].map(d => f(arm(d), 250, 'Make small circles')), viewBox: VB_STAND },
  // ----- Triceps -----
  'diamond-pushup': pushup(['Thumbs and fingers form a diamond', 'Lower your chest to your hands', 'Elbows stay close', 'Press back up']),
  'close-pushup': pushup(['Hands slightly narrower than shoulders', 'Lower with elbows tucked', 'Elbows brush your sides', 'Press back up']),
  'bench-dips': { frames: cyc(dipTop, dipBot, ['Hands on the bench edge', 'Bend your elbows to 90 degrees', 'Elbows point back', 'Press up through your palms'], 1300, 400), props: [bench(40, 118, 50, 52)], viewBox: '0 20 300 180' },
  // ----- Abs and core -----
  crunches: { frames: cyc(crDown, crUp, ['Knees bent, arms reaching', 'Lift your shoulders off the floor', 'Squeeze your abs', 'Lower slowly'], 1100, 400), viewBox: VB_LOW },
  plank: { frames: cyc(plA, plB, ['Forearms down, elbows under shoulders', 'Lift your hips into line', 'Hold, body in a straight line', 'Breathe and stay tight'], 1800, 600), viewBox: VB_LOW },
  'side-plank': { frames: cyc(spA, spB, ['Lie on your side', 'Press up and lift your hips', 'Hold in one straight line', 'Lower with control'], 1500, 600), viewBox: VB_FLOOR },
  'leg-raises': { frames: [f(lrDown, 400, 'Lie flat, legs straight'), f(lrDown, 750, 'Raise your legs'), f(lrMid, 750, 'Keep your legs straight'), f(lrUp, 400, 'Pause at the top'), f(lrUp, 750, 'Lower slowly'), f(lrMid, 750, 'Do not touch the floor')], viewBox: VB_FLOOR },
  'bicycle-crunches': { frames: [f(bcA, 450, 'Elbow to the opposite knee'), f(bcB, 450, 'Switch sides')], viewBox: VB_LOW },
  // ----- Legs -----
  squats: { frames: cyc(stand(), sqDown, ['Feet shoulder-width apart', 'Push your hips back and down', 'Chest up, thighs parallel', 'Push through your heels to stand']), viewBox: VB_STAND },
  lunges: { frames: cyc(lgUp, lgDown, ['Stand tall', 'Step back and lower', 'Both knees at about 90 degrees', 'Push back up']), viewBox: VB_STAND },
  'glute-bridge': { frames: cyc(gbDown, gbUp, ['Knees bent, feet flat', 'Push through your heels to lift', 'Squeeze your glutes', 'Lower slowly'], 1300, 500), viewBox: VB_LOW },
  'wall-sit': { frames: cyc(wsStand, wsSit, ['Back against the wall', 'Slide down until knees reach 90 degrees', 'Hold, weight in your heels', 'Slide back up'], 1500, 900), props: [wall(82)], viewBox: VB_STAND },
  'calf-raises': { frames: cyc(crStand, crRaise, ['Stand tall', 'Rise onto your toes', 'Squeeze your calves', 'Lower slowly'], 800, 400), viewBox: VB_STAND },
  // ----- Back -----
  superman: { frames: cyc(suDown, suUp, ['Lie face down, arms forward', 'Lift arms, chest and legs', 'Hold for one second', 'Lower slowly'], 1100, 500), viewBox: VB_LOW },
  'reverse-snow-angels': { frames: [180, 225, 270, 315, 360, 315, 270, 225].map((d, i) => f(rsa(d), 260, i < 4 ? 'Sweep your arms overhead' : 'Return slowly')), viewBox: VB_LOW },
  // ----- Cardio: low impact -----
  'march-in-place': { frames: [f(upDown, 350, 'Lift your knee'), f(upDown2, 350, 'Swap legs')], viewBox: VB_STAND },
  'shadow-boxing': { frames: cyc(guard, punch, ['Hands up, stay light', 'Punch forward', 'Extend your arm', 'Pull back to guard'], 280, 250), viewBox: VB_STAND },
  'step-jacks': { frames: cyc(stepA, stepB, ['Feet together', 'Step out, arms up', 'Reach overhead', 'Step back, arms down'], 450, 150), viewBox: '0 -50 300 250' },
  // ----- Cardio: high intensity -----
  'jumping-jacks': { frames: cyc(jjA, jjB, ['Feet together, arms down', 'Jump out, arms up', 'Land softly', 'Jump back to start'], 320, 100), viewBox: VB_JUMP },
  'high-knees': { frames: [f(hk1, 220, 'Drive your knee high'), f(hkMid, 180, 'Quick feet'), f(hk2, 220, 'Switch legs'), f(hkMid, 180, 'Pump your arms')], viewBox: VB_STAND },
  'jump-rope': { frames: [f(jrA, 220, 'Small hops'), f(jrB, 220, 'Turn the rope with your wrists')], viewBox: '0 -40 300 240' },
  'mountain-climbers': { frames: [f(climbA, 260, 'Drive one knee forward'), f(climbB, 260, 'Switch legs quickly')], viewBox: '0 40 300 160' },
  burpees: {
    frames: [
      f(bStand, 500, 'Stand tall'), f(bStand, 600, 'Squat down, hands to the floor'), f(bSquat, 300, 'Jump your feet back'),
      f(bPlank, 550, 'Lower your chest'), f(bPush, 550, 'Press back up'), f(bPlank, 300, 'Jump your feet in'),
      f(bSquat, 450, 'Jump up, arms overhead'), f(bJump, 400, 'Land softly'),
    ],
    viewBox: VB_JUMP,
  },
  // ----- Flexibility: upper body -----
  'neck-rolls': { frames: NECK_PATH.map(([x, y]) => f(nr(x, y), 380, 'Roll your head slowly')), viewBox: VB_STAND },
  'shoulder-stretch': { frames: cyc(stand(), ssStretch, ['Stand tall', 'Bring one arm across your chest', 'Hold, press gently with the other arm', 'Release'], 1000, 900), viewBox: VB_STAND },
  'triceps-stretch': {
    frames: [
      f(stand(), 900, 'Stand tall'), f(stand(), 450, 'Raise your arm, elbow behind your head'),
      f(tsMid, 550, 'Raise your arm, elbow behind your head'), f(tsStretch, 900, 'Hold, press gently on the elbow'),
      f(tsStretch, 550, 'Release'), f(tsMid, 450, 'Release'),
    ],
    viewBox: VB_STAND,
  },
  'chest-opener': { frames: cyc(stand(), coStretch, ['Stand tall', 'Clasp your hands behind your back', 'Open your chest and breathe', 'Release'], 1000, 900), viewBox: VB_STAND },
  // ----- Flexibility: lower body -----
  'hamstring-stretch': { frames: cyc(hsSit, hsReach, ['Sit with one leg straight', 'Reach toward your toes', 'Hold, keep your back flat', 'Sit back up'], 1400, 900), viewBox: VB_LOW },
  'quad-stretch': {
    frames: [
      f(qsStand, 900, 'Stand tall'), f(qsStand, 350, 'Pull your heel toward your glutes'),
      f(qsM1, 350, 'Pull your heel toward your glutes'), f(qsM2, 350, 'Pull your heel toward your glutes'),
      f(qsPull, 900, 'Hold, knees close together'), f(qsPull, 350, 'Release'),
      f(qsM2, 350, 'Release'), f(qsM1, 350, 'Release'),
    ],
    viewBox: VB_STAND,
  },
  'hip-flexor-stretch': { frames: cyc(hfKneel, hfPush, ['Kneel on one knee', 'Push your hips gently forward', 'Hold, chest tall', 'Ease back'], 1200, 900), viewBox: VB_STAND },
  'butterfly-stretch': { frames: cyc(bfUp, bfDown, ['Soles of your feet together', 'Let your knees drop', 'Hold and breathe', 'Lift your knees'], 1400, 900), viewBox: VB_LOW },
  'calf-stretch': { frames: cyc(clStand, clLean, ['Hands on the wall', 'Step one foot back, lean in', 'Hold, back heel on the floor', 'Step in'], 1200, 900), props: [wall(252)], viewBox: VB_STAND },
  // ----- Flexibility: full body -----
  'cat-cow': {
    frames: [
      f(ccN, 400, 'Hands under shoulders, knees under hips'), f(ccN, 1000, 'Round your back, tuck your chin'),
      f(ccCat, 500, 'Hold the arch'), f(ccCat, 1000, 'Come back to neutral'),
      f(ccN, 300, 'Neutral'), f(ccN, 1000, 'Arch your back, look up'),
      f(ccCow, 500, 'Open your chest'), f(ccCow, 1000, 'Return to neutral'),
    ],
    viewBox: VB_FLOOR,
  },
  'childs-pose': {
    frames: [
      f(cpKneel, 900, 'Kneel, sit back on your heels'), f(cpKneel, 800, 'Fold forward, reach your arms out'),
      f(cpMid, 800, 'Fold forward, reach your arms out'), f(cpFold, 1100, 'Rest your forehead and breathe'),
      f(cpFold, 800, 'Roll back up slowly'), f(cpMid, 800, 'Roll back up slowly'),
    ],
    viewBox: '0 20 300 180',
  },
  'cobra-stretch': { frames: cyc(cbDown, cbUp, ['Lie face down', 'Press up, lift your chest', 'Hips stay down, relax your shoulders', 'Lower slowly'], 1400, 800), viewBox: VB_LOW },
};

// Slow every side-view animation by the factor in speed.ts.
export const ANIM_DATA: Record<string, AnimSpec> = Object.fromEntries(
  Object.entries(RAW).map(([id, spec]) => [id, { ...spec, frames: slow(spec.frames) }]),
);

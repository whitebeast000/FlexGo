import React, { useEffect, useState } from 'react';
import { Text, View, useWindowDimensions } from 'react-native';
import Svg, { Circle, Line, Polygon, Rect } from 'react-native-svg';
import { s } from './shared';
import { FPose, FrontSpec, P } from './frontData';

const KEYS = ['head', 'sL', 'sR', 'eL', 'eR', 'hL', 'hR', 'hipL', 'hipR', 'kL', 'kR', 'fL', 'fR'] as const;
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const ease = (u: number) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);

function mix(a: FPose, b: FPose, u: number): FPose {
  const out: any = {};
  KEYS.forEach(k => {
    const p = a[k];
    const q = b[k];
    if (p && q) out[k] = [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
    else if (p || q) out[k] = p ?? q;
  });
  return out;
}

const ICE = '#EAF6F3';
const TEAL = '#2DD4BF';
const FAINT = 'rgba(45,212,191,0.28)';
const FAINT_LEG = 'rgba(234,246,243,0.28)';

const seg = (a: P, b: P, color: string, w: number, key: string) => (
  <Line key={key} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={w} strokeLinecap="round" />
);

export default function FrontAnimation({ frames, props, diamond, solid, tip, viewBox = '0 60 300 130' }: FrontSpec) {
  const { width } = useWindowDimensions();
  const [pose, setPose] = useState<FPose>(frames[0].pose);
  const [label, setLabel] = useState(frames[0].label);

  useEffect(() => {
    const total = frames.reduce((a, fr) => a + fr.ms, 0);
    const start = Date.now();
    let raf = 0;
    let last = -1;

    const tick = () => {
      let t = (Date.now() - start) % total;
      let i = 0;
      while (t > frames[i].ms) {
        t -= frames[i].ms;
        i++;
      }
      const next = frames[(i + 1) % frames.length];
      setPose(mix(frames[i].pose, next.pose, ease(t / frames[i].ms)));
      if (i !== last) {
        last = i;
        setLabel(frames[i].label);
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [frames]);

  const [, , vw, vh] = viewBox.split(' ').map(Number);
  const height = Math.min(((width - 72) * vh) / vw, 320);
  const { head, sL, sR, eL, eR, hL, hR, hipL, hipR, kL, kR, fL, fR } = pose;
  const sMid: P = [(sL[0] + sR[0]) / 2, (sL[1] + sR[1]) / 2];
  const hMid: P = [(hipL[0] + hipR[0]) / 2, (hipL[1] + hipR[1]) / 2];
  const legColor = solid ? ICE : FAINT_LEG;
  const legW = solid ? 11 : 10;

  return (
    <View style={[s.glass, { paddingVertical: 12, alignItems: 'center' }]}>
      <Svg width="100%" height={height} viewBox={viewBox}>
        <Line x1={10} y1={176} x2={290} y2={176} stroke="rgba(255,255,255,0.25)" strokeWidth={2} />
        {props?.map((r, i) => (
          <Rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} rx={6} fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.3)" strokeWidth={1} opacity={r.faint ? 0.6 : 1} />
        ))}
        {/* legs (with knees when the pose has them), then torso */}
        {kL ? [seg(hipL, kL, legColor, legW, 'tL'), seg(kL, fL, legColor, legW, 'sL2')] : seg(hipL, fL, legColor, legW, 'legL')}
        {kR ? [seg(hipR, kR, legColor, legW, 'tR'), seg(kR, fR, legColor, legW, 'sR2')] : seg(hipR, fR, legColor, legW, 'legR')}
        {solid ? seg(sMid, hMid, TEAL, 12, 'torso') : seg(sMid, hMid, FAINT, 36, 'torso')}
        {/* diamond made by the thumbs and index fingers */}
        {diamond ? (
          <Polygon points="138,170 150,162 162,170 150,177" fill="none" stroke={ICE} strokeWidth={2.5} strokeLinejoin="round" />
        ) : null}
        {/* arms */}
        {seg(sL, eL, ICE, 9, 'uL')}
        {seg(eL, hL, ICE, 9, 'fL2')}
        {seg(sR, eR, ICE, 9, 'uR')}
        {seg(eR, hR, ICE, 9, 'fR2')}
        <Circle cx={hL[0]} cy={hL[1]} r={5.5} fill={ICE} />
        <Circle cx={hR[0]} cy={hR[1]} r={5.5} fill={ICE} />
        {/* shoulders, neck and head */}
        {seg(sL, sR, TEAL, 12, 'sh')}
        {solid ? seg(sMid, head, ICE, 8, 'neck') : null}
        <Circle cx={head[0]} cy={head[1]} r={13} fill={ICE} />
      </Svg>
      <View style={{ minHeight: 52, justifyContent: 'center' }}>
        <Text style={{ color: ICE, fontWeight: '600', fontSize: 18, lineHeight: 24, textAlign: 'center', paddingHorizontal: 12 }}>{label}</Text>
      </View>
      {tip ? <Text style={[s.muted, { fontSize: 12, marginTop: 2 }]}>{tip}</Text> : null}
    </View>
  );
}

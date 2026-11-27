import React, { useEffect, useState } from 'react';
import { Text, View, useWindowDimensions } from 'react-native';
import Svg, { Circle, Line, Rect } from 'react-native-svg';
import { s } from './shared';
import { AnimSpec, P, Pose } from './poseKit';

export type { Frame, Pose } from './poseKit';

const KEYS = ['f', 'k', 'hip', 's', 'e', 'h', 'head', 'm', 'k2', 'f2', 't'] as const;
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const ease = (u: number) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);

// Blend two poses. A joint that only one pose has is kept as it is.
function mix(a: Pose, b: Pose, u: number): Pose {
  const out: any = {};
  KEYS.forEach(j => {
    const p = a[j];
    const q = b[j];
    if (p && q) out[j] = [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
    else if (p || q) out[j] = p ?? q;
  });
  return out;
}

const ICE = '#EAF6F3';
const DIM = 'rgba(234,246,243,0.5)';

const seg = (a: P | undefined, b: P | undefined, color: string, w: number, key: string) =>
  a && b ? (
    <Line key={key} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={w} strokeLinecap="round" />
  ) : null;

export default function SkeletonAnimation({ frames, props, tip, viewBox = '0 -30 300 230' }: AnimSpec) {
  const { width } = useWindowDimensions();
  const [pose, setPose] = useState<Pose>(frames[0].pose);
  const [label, setLabel] = useState(frames[0].label);

  useEffect(() => {
    const total = frames.reduce((a, f) => a + f.ms, 0);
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
  const height = Math.min(((width - 72) * vh) / vw, 300);

  const { f, k, hip, s: sh, e, h, m, k2, f2, t } = pose;
  let head = pose.head;
  if (!head) {
    const from = m ?? hip;
    const dx = sh[0] - from[0];
    const dy = sh[1] - from[1];
    const len = Math.hypot(dx, dy) || 1;
    head = [sh[0] + (dx / len) * 26, sh[1] + (dy / len) * 26];
  }

  return (
    <View style={[s.glass, { paddingVertical: 12, alignItems: 'center' }]}>
      <Svg width="100%" height={height} viewBox={viewBox}>
        <Line x1={10} y1={176} x2={290} y2={176} stroke="rgba(255,255,255,0.25)" strokeWidth={2} />
        {props?.map((r, i) => (
          <Rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} rx={6} fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.3)" strokeWidth={1} />
        ))}
        {seg(f2, k2, DIM, 12, 'l2a')}
        {seg(k2, hip, DIM, 12, 'l2b')}
        {seg(f, k, ICE, 12, 'l1a')}
        {seg(k, hip, ICE, 12, 'l1b')}
        {seg(f, t, ICE, 8, 'ft')}
        {m ? seg(hip, m, '#2DD4BF', 12, 'tr1') : null}
        {m ? seg(m, sh, '#2DD4BF', 12, 'tr2') : seg(hip, sh, '#2DD4BF', 12, 'tr')}
        {seg(sh, e, ICE, 9, 'a1')}
        {seg(e, h, ICE, 9, 'a2')}
        <Circle cx={head[0]} cy={head[1]} r={13} fill={ICE} />
      </Svg>
      <View style={{ minHeight: 52, justifyContent: 'center' }}>
        <Text style={{ color: ICE, fontWeight: '600', fontSize: 18, lineHeight: 24, textAlign: 'center', paddingHorizontal: 12 }}>{label}</Text>
      </View>
      {tip ? <Text style={[s.muted, { fontSize: 12, marginTop: 2 }]}>{tip}</Text> : null}
    </View>
  );
}

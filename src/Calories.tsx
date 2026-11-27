import React, { useCallback, useState } from 'react';
import { Text, View, StatusBar, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Svg, { Circle } from 'react-native-svg';
import Background from './background';
import { s } from './shared';
import { getHistory, getTarget, isToday } from './storage';

const R = 100;
const C = 2 * Math.PI * R;

export default function Calories({ navigation }: any) {
  const [burned, setBurned] = useState(0);
  const [target, setTarget] = useState(500);

  useFocusEffect(
    useCallback(() => {
      (async () => {
        const h = await getHistory();
        setBurned(h.filter(x => isToday(x.date)).reduce((a, x) => a + x.calories, 0));
        setTarget(await getTarget());
      })();
    }, []),
  );

  const pct = Math.min(burned / target, 1);

  return (
    <View style={s.container}>
      <StatusBar barStyle="light-content" />
      <Background />
      <Text style={s.heading}>Calories</Text>

      <View style={[s.glass, { alignItems: 'center', padding: 20, marginTop: 16 }]}>
        <Svg width={240} height={240} viewBox="0 0 240 240">
          <Circle cx={120} cy={120} r={R} stroke="rgba(255,255,255,0.15)" strokeWidth={18} fill="none" />
          <Circle
            cx={120} cy={120} r={R} stroke="#F59E0B" strokeWidth={18} fill="none"
            strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - pct)}
            rotation="-90" origin="120,120"
          />
        </Svg>
        <Text style={{ color: 'white', fontSize: 30, fontWeight: 'bold', marginTop: 12 }}>{burned} kcal</Text>
        <Text style={s.muted}>of {target} daily target</Text>
      </View>

      <View style={{ flexDirection: 'row', gap: 12, marginTop: 16 }}>
        <View style={[s.glass, s.card, { flex: 1 }]}>
          <Text style={s.muted}>Burned</Text>
          <Text style={s.title}>{burned}</Text>
        </View>
        <View style={[s.glass, s.card, { flex: 1 }]}>
          <Text style={s.muted}>Remaining</Text>
          <Text style={s.title}>{Math.max(target - burned, 0)}</Text>
        </View>
      </View>

      <TouchableOpacity style={[s.btnGhost, { marginTop: 16 }]} onPress={() => navigation.navigate('EditTarget')}>
        <Text style={s.btnGhostText}>Edit daily target</Text>
      </TouchableOpacity>

      <Text style={[s.muted, { textAlign: 'center', marginTop: 16, fontSize: 12 }]}>
        Calories are estimates, not medical advice.
      </Text>
    </View>
  );
}
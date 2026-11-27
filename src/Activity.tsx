import React, { useCallback, useState } from 'react';
import { Text, View, StatusBar } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Background from './background';
import { s } from './shared';
import { getHistory } from './storage';

export default function Activity() {
  const [days, setDays] = useState<{ label: string; cal: number }[]>([]);
  const [stats, setStats] = useState({ workouts: 0, minutes: 0, reps: 0, calories: 0 });

  useFocusEffect(
    useCallback(() => {
      (async () => {
        const h = await getHistory();
        const out = [];
        for (let i = 6; i >= 0; i--) {
          const d = new Date();
          d.setDate(d.getDate() - i);
          out.push({
            label: d.toLocaleDateString('en', { weekday: 'short' }).slice(0, 1),
            cal: h.filter(x => new Date(x.date).toDateString() === d.toDateString()).reduce((a, x) => a + x.calories, 0),
          });
        }
        setDays(out);
        setStats({
          workouts: h.length,
          minutes: Math.round(h.reduce((a, x) => a + x.seconds, 0) / 60),
          reps: h.reduce((a, x) => a + x.reps, 0),
          calories: h.reduce((a, x) => a + x.calories, 0),
        });
      })();
    }, []),
  );

  const max = Math.max(...days.map(d => d.cal), 1);

  return (
    <View style={s.container}>
      <StatusBar barStyle="light-content" />
      <Background />
      <Text style={s.heading}>Activity</Text>

      <View style={{ flexDirection: 'row', gap: 12, marginTop: 16 }}>
        <View style={[s.glass, s.card, { flex: 1 }]}>
          <Text style={s.muted}>Workouts</Text>
          <Text style={s.heading}>{stats.workouts}</Text>
        </View>
        <View style={[s.glass, s.card, { flex: 1 }]}>
          <Text style={s.muted}>Minutes</Text>
          <Text style={s.heading}>{stats.minutes}</Text>
        </View>
      </View>

      <View style={[s.glass, { marginTop: 12, padding: 20, height: 170, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }]}>
        {days.map((d, i) => (
          <View key={i} style={{ alignItems: 'center', gap: 6 }}>
            <View
              style={{
                width: 28,
                height: 8 + (d.cal / max) * 90,
                borderRadius: 8,
                backgroundColor: i === days.length - 1 ? '#2DD4BF' : 'rgba(45,212,191,0.45)',
              }}
            />
            <Text style={s.muted}>{d.label}</Text>
          </View>
        ))}
      </View>

      <View style={[s.glass, s.card, s.row, { marginTop: 12 }]}>
        <Text style={s.title}>Total reps</Text>
        <Text style={s.muted}>{stats.reps}</Text>
      </View>
      <View style={[s.glass, s.card, s.row, { marginTop: 12 }]}>
        <Text style={s.title}>Calories burned</Text>
        <Text style={s.muted}>{stats.calories} kcal</Text>
      </View>
    </View>
  );
}
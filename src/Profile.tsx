import React, { useCallback, useState } from 'react';
import { Text, View, StatusBar, Pressable, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Background from './background';
import { s } from './shared';

const GOAL_NAMES: any = {
  'lose-weight': 'Lose weight',
  'build-muscle': 'Build muscle',
  'stay-active': 'Stay active',
  flexibility: 'Improve flexibility',
};

export default function Profile({ navigation }: any) {
  const [p, setP] = useState<any>({});
  const [goal, setGoal] = useState('');

  useFocusEffect(
    useCallback(() => {
      (async () => {
        const raw = await AsyncStorage.getItem('profile');
        setP(raw ? JSON.parse(raw) : {});
        setGoal((await AsyncStorage.getItem('goal')) ?? '');
      })();
    }, []),
  );

  const reset = () =>
    Alert.alert('Reset all data?', 'Your history and settings will be deleted.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Reset',
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.clear();
          navigation.reset({ index: 0, routes: [{ name: 'FitnessGoal' }] });
        },
      },
    ]);

  const Row = ({ label, onPress }: any) => (
    <Pressable style={[s.glass, s.card, s.row, { marginTop: 12 }]} onPress={onPress}>
      <Text style={s.title}>{label}</Text>
      <Text style={s.muted}>›</Text>
    </Pressable>
  );

  return (
    <View style={s.container}>
      <StatusBar  barStyle="light-content" />
      <Background />
      <Text style={s.heading}>Profile</Text>

      <Pressable
        style={[s.glass, s.card, { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 16 }]}
        onPress={() => navigation.navigate('EditProfile')}>
        <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: '#2DD4BF', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 22, fontWeight: 'bold' }}>{(p.name || '?').charAt(0).toUpperCase()}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={s.title}>{p.name || 'Your name'}</Text>
          <Text style={{ color: '#2DD4BF', fontSize: 13, marginTop: 2 }}>Tap to edit your profile</Text>
        </View>
        <Text style={s.muted}>›</Text>
      </Pressable>

      <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
        {[['Weight', p.weight, 'kg'], ['Height', p.height, 'cm'], ['Age', p.age, '']].map(([l, v, u]) => (
          <View key={l} style={[s.glass, s.card, { flex: 1, alignItems: 'center' }]}>
            <Text style={[s.title, {fontSize:18}]}>{v ? `${v} ${u}` : '-'}</Text>
            <Text style={s.muted}>{l}</Text>
          </View>
        ))}
      </View>

      <View style={[s.glass, s.card, s.row, { marginTop: 12 ,flexDirection:'column', alignItems:"flex-start" }]}>
        <Text style={[s.title]}>Your Goal</Text>
        <Text style={[s.muted,{fontSize:14, fontWeight:'400'}]}>{GOAL_NAMES[goal] ?? 'No goal set'}</Text>
      </View>

      <Row label="Workout history" onPress={() => navigation.navigate('History')} />
      <Row label="Edit daily target" onPress={() => navigation.navigate('EditTarget')} />
      <Row label="About and privacy" onPress={() => navigation.navigate('About')} />
      <Row label="Reset all data" onPress={reset} />
    </View>
  );
}
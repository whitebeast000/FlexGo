import React, { useEffect, useState } from 'react';
import { Text, View, StatusBar, ScrollView, TextInput, TouchableOpacity, Pressable } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Background from './background';
import BackButton from './BackButton';
import { s } from './shared';
import { checkProfile } from './profileLimits';

const GOALS = [
  ['lose-weight', 'Lose weight'],
  ['build-muscle', 'Build muscle'],
  ['stay-active', 'Stay active'],
  ['flexibility', 'Improve flexibility'],
];

const inputStyle = {
  color: '#EAF6F3',
  borderWidth: 1,
  borderColor: 'rgba(255,255,255,0.16)',
  backgroundColor: 'rgba(255,255,255,0.16)',
  borderRadius: 10,
  paddingVertical: 12,
  paddingHorizontal: 12,
  marginBottom: 12,
};

export default function EditProfile({ navigation }: any) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [goal, setGoal] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem('profile');
      const p = raw ? JSON.parse(raw) : {};
      setName(p.name ?? '');
      setAge(p.age ?? '');
      setWeight(p.weight ?? '');
      setHeight(p.height ?? '');
      setGoal((await AsyncStorage.getItem('goal')) ?? '');
    })();
  }, []);

  const save = async () => {
    const errs = checkProfile({ name, age, weight, height });
    const first = errs.name || errs.age || errs.weight || errs.height;
    if (first) return setError(first);
    await AsyncStorage.setItem('profile', JSON.stringify({ name: name.trim(), age, weight, height }));
    if (goal) await AsyncStorage.setItem('goal', goal);
    navigation.goBack();
  };

  const field = (label: string, value: string, set: (v: string) => void, kb: any, ph: string) => (
    <>
      <Text style={[s.muted, { marginBottom: 6, color: '#EAF6F3' }]}>{label}</Text>
      <TextInput
        style={inputStyle}
        value={value}
        onChangeText={t => { set(t); setError(''); }}
        keyboardType={kb}
        maxLength={kb === 'default' ? 30 : 3}
        placeholder={ph}
        placeholderTextColor="#9DB2B8"
      />
    </>
  );

  return (
    <View style={[s.container, { justifyContent: 'space-between' }]}>
      <StatusBar  barStyle="light-content" />
      <Background />
      <View style={{ flex: 1 }}>
        <BackButton navigation={navigation} />
        <Text style={s.heading}>Edit profile</Text>
        <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingVertical: 16 }}>
          <View style={[s.glass, { padding: 20 }]}>
            {field('Name', name, setName, 'default', 'Your name')}
            {field('Age', age, setAge, 'number-pad', '18')}
            {field('Weight (kg)', weight, setWeight, 'decimal-pad', '60')}
            {field('Height (cm)', height, setHeight, 'decimal-pad', '170')}
          </View>

          <Text style={[s.subHeading, { marginTop: 16 }]}>Fitness goal</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {GOALS.map(([id, label]) => (
              <Pressable
                key={id}
                onPress={() => setGoal(id)}
                style={[s.glass, { paddingVertical: 10, paddingHorizontal: 14 }, goal === id && { borderColor: '#2DD4BF', backgroundColor: 'rgba(45,212,191,0.15)' }]}>
                <Text style={{ color: 'white', fontWeight: '600' }}>{label}</Text>
              </Pressable>
            ))}
          </View>
          {error ? <Text style={{ color: '#FCA5A5', marginTop: 14 }}>{error}</Text> : null}
        </ScrollView>
      </View>
      <TouchableOpacity style={[s.btn, { backgroundColor: '#2DD4BF' }]} onPress={save}>
        <Text style={s.btnText}>Save changes</Text>
      </TouchableOpacity>
    </View>
  );
}

import React, { useEffect, useState } from 'react';
import { Text, View, StatusBar, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Background from './background';
import BackButton from './BackButton';

import { s } from './shared';
import { fmtTime } from './storage';
import { getExercise } from './exercises';

type Phase = 'ready' | 'active' | 'confirm' | 'rest';

export default function WorkoutTracking({ navigation, route }: any) {
  const ex = getExercise(route.params.id)!;
  const isTime = ex.type === 'time';

  const [phase, setPhase] = useState<Phase>('ready');
  const [set, setSet] = useState(1);
  const [started, setStarted] = useState(false);
  const [left, setLeft] = useState(ex.target); // countdown for timed sets
  const [restLeft, setRestLeft] = useState(ex.rest);
  const [done, setDone] = useState(ex.target); // reps the user confirms
  const [total, setTotal] = useState(0); // total reps or seconds completed
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const [weight, setWeight] = useState(70);

  // body weight from the saved profile, used for the calorie estimate
  useEffect(() => {
    AsyncStorage.getItem('profile').then(raw => {
      const w = parseFloat(raw ? JSON.parse(raw).weight : '');
      if (w >= 30 && w <= 250) setWeight(w);
    });
  }, []);

  // workout clock
  useEffect(() => {
    if (!started || paused) return;
    const t = setInterval(() => setElapsed(x => x + 1), 1000);
    return () => clearInterval(t);
  }, [started, paused]);

  // countdown for timed sets
  useEffect(() => {
    if (phase !== 'active' || !isTime || paused) return;
    if (left <= 0) {
      completeSet(ex.target);
      return;
    }
    const t = setTimeout(() => setLeft(x => x - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, left, paused]);

  // rest countdown
  useEffect(() => {
    if (phase !== 'rest' || paused) return;
    if (restLeft <= 0) {
      nextSet();
      return;
    }
    const t = setTimeout(() => setRestLeft(x => x - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, restLeft, paused]);

  function startSet() {
    setStarted(true);
    setLeft(ex.target);
    setDone(ex.target);
    setPhase('active');
  }

  function completeSet(amount: number) {
    const newTotal = total + amount;
    setTotal(newTotal);
    if (set >= ex.sets) {
      finish(newTotal);
    } else {
      setRestLeft(ex.rest);
      setPhase('rest');
    }
  }

  function nextSet() {
    setSet(x => x + 1);
    setPhase('ready');
  }

  function finish(amount: number) {
    const calories = Math.max(1, Math.round((ex.met * weight * elapsed) / 3600));
    navigation.replace('WorkoutCompleted', { name: ex.name, calories, seconds: elapsed, type: ex.type, amount });
  }

  function endWorkout() {
    Alert.alert('End workout?', 'Your finished sets will still be saved.', [
      { text: 'Keep going', style: 'cancel' },
      { text: 'End', style: 'destructive', onPress: () => (total > 0 ? finish(total) : navigation.goBack()) },
    ]);
  }

  const big =
    phase === 'rest' ? restLeft : phase === 'confirm' ? done : isTime && phase === 'active' ? left : ex.target;
  const label =
    phase === 'rest'
      ? 'seconds rest'
      : phase === 'confirm'
      ? 'reps completed'
      : isTime
      ? phase === 'active' ? 'seconds left' : 'seconds'
      : phase === 'active' ? 'target reps' : 'reps';

  return (
    <View style={[s.container, { justifyContent: 'space-between' }]}>
      <StatusBar barStyle="light-content" />
      <Background />

      <View>
      <BackButton onPress={endWorkout} />
      <View style={s.row}>
        <View>
          <Text style={s.subHeading}>{ex.name}</Text>
          <Text style={s.heading}>{phase === 'rest' ? 'Rest' : `Set ${set} of ${ex.sets}`}</Text>
        </View>
        <View style={[s.glass, { paddingHorizontal: 16, paddingVertical: 8 }]}>
          <Text style={{ color: 'white', fontWeight: '700' }}>{fmtTime(elapsed)}</Text>
        </View>
      </View>
      </View>

      <View style={{ alignItems: 'center' }}>
        <View
          style={[
            s.glass,
            { width: 230, height: 230, borderRadius: 115, borderWidth: 3, borderColor: '#2DD4BF', alignItems: 'center', justifyContent: 'center' },
          ]}>
          <Text style={{ color: 'white', fontSize: 72, fontWeight: 'bold' }}>{big}</Text>
          <Text style={s.muted}>{label}</Text>
        </View>

        {phase === 'confirm' && (
          <View style={{ flexDirection: 'row', gap: 12, marginTop: 20 }}>
            <TouchableOpacity style={[s.btnGhost, { width: 90 }]} onPress={() => setDone(d => Math.max(d - 1, 1))}>
              <Text style={s.btnGhostText}>− 1</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[s.btnGhost, { width: 90 }]} onPress={() => setDone(d => Math.min(d + 1, 99))}>
              <Text style={s.btnGhostText}>+ 1</Text>
            </TouchableOpacity>
          </View>
        )}

        <Text style={[s.subHeading, { marginTop: 16, textAlign: 'center' }]}>
          {phase === 'ready' && (isTime ? 'Get in position, then tap Start set.' : 'Get in position, then tap Start set.')}
          {phase === 'active' && !isTime && 'Do your reps at your own pace, then tap Finish set.'}
          {phase === 'active' && isTime && 'Hold the position until the timer ends.'}
          {phase === 'confirm' && 'Adjust the number if you did more or fewer.'}
          {phase === 'rest' && 'Breathe. Your next set starts when you are ready.'}
        </Text>
      </View>

      <View style={{ gap: 12 }}>
        {phase === 'ready' && (
          <TouchableOpacity style={[s.btn, { backgroundColor: '#2DD4BF' }]} onPress={startSet}>
            <Text style={s.btnText}>Start set</Text>
          </TouchableOpacity>
        )}

        {phase === 'active' && !isTime && (
          <TouchableOpacity style={[s.btn, { backgroundColor: '#2DD4BF' }]} onPress={() => setPhase('confirm')}>
            <Text style={s.btnText}>Finish set</Text>
          </TouchableOpacity>
        )}

        {phase === 'confirm' && (
          <TouchableOpacity style={[s.btn, { backgroundColor: '#2DD4BF' }]} onPress={() => completeSet(done)}>
            <Text style={s.btnText}>Confirm reps</Text>
          </TouchableOpacity>
        )}

        {((phase === 'active' && isTime) || phase === 'rest') && (
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <TouchableOpacity style={[s.btnGhost, { flex: 1 }]} onPress={() => setPaused(p => !p)}>
              <Text style={s.btnGhostText}>{paused ? 'Resume' : 'Pause'}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[s.btn, { flex: 1, backgroundColor: '#2DD4BF' }]}
              onPress={phase === 'rest' ? nextSet : () => completeSet(ex.target - left)}>
              <Text style={s.btnText}>{phase === 'rest' ? 'Skip rest' : 'Finish early'}</Text>
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity onPress={endWorkout}>
          <Text style={{ color: 'rgba(255,255,255,0.5)', textAlign: 'center', padding: 6 }}>End workout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

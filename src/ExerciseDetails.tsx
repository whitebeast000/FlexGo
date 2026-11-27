import React from 'react';
import { Text, View, StatusBar, ScrollView, TouchableOpacity } from 'react-native';
import Background from './background';
import BackButton from './BackButton';

import { s } from './shared';
import { getExercise, getGroup } from './exercises';
import { ANIMATIONS } from './animations';          // 1. new import


export default function ExerciseDetails({ navigation, route }: any) {
  const ex = getExercise(route.params.id)!;
  const group = getGroup(ex.group)!;
  const isTime = ex.type === 'time';
  const Animation = ANIMATIONS[ex.id];                 // 2. inside the component, after isTime


  const Stat = ({ value, label }: { value: string | number; label: string }) => (
    <View style={[s.glass, { flex: 1, alignItems: 'center', paddingVertical: 10 }]}>
      <Text style={{ color: 'white', fontSize: 22, fontWeight: 'bold' }}>{value}</Text>
      <Text style={s.muted}>{label}</Text>
    </View>
  );

  return (
    <View style={[s.container, { justifyContent: 'space-between' }]}>
      <StatusBar barStyle="light-content" />
      <Background />

      <View style={{ flex: 1 }}>
      <BackButton navigation={navigation} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: 16, paddingBottom: 16 }}>
        <View>
          <Text style={s.subHeading}>{group.title}</Text>
          <Text style={s.heading}>{ex.name}</Text>
        </View>

        {Animation ? <Animation /> : null}                  
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Stat value={ex.sets} label="Sets" />
          <Stat value={isTime ? `${ex.target}s` : ex.target} label={isTime ? 'Time' : 'Reps'} />
          <Stat value={`${ex.rest}s`} label="Rest" />
        </View>

        <View style={[s.glass, { padding: 20 }]}>
          <View style={s.row}>
            <Text style={s.muted}>Target muscles</Text>
            <Text style={s.muted}>Difficulty</Text>
          </View>
          <View style={[s.row, { marginTop: 4 }]}>
            <Text style={{ color: 'white', fontSize: 16, flex: 1 }}>{ex.muscles}</Text>
            <Text style={{ color: 'white', fontSize: 16 }}>{ex.level}</Text>
          </View>
        </View>

        {ex.needs && (
          <View style={[s.glass, { padding: 20 }]}>
            <Text style={s.muted}>You will need</Text>
            <Text style={{ color: 'white', fontSize: 16, marginTop: 4 }}>{ex.needs}</Text>
          </View>
        )}

        <View style={[s.glass, { padding: 20 }]}>
          <Text style={{ color: 'white', fontSize: 16, fontWeight: '700', marginBottom: 8 }}>Instructions</Text>
          {ex.steps.map((t, i) => (
            <Text key={i} style={{ color: 'white', marginVertical: 5 }}>
              {i + 1}. {t}
            </Text>
          ))}
        </View>
      </ScrollView>
      </View>

      <TouchableOpacity style={s.btn} onPress={() => navigation.navigate('WorkoutTracking', { id: ex.id })}>
        <Text style={[s.btnText, { letterSpacing: 0.5 }]}>Start workout</Text>
      </TouchableOpacity>
    </View>
  );
}

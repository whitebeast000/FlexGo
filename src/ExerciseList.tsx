import React from 'react';
import { Text, View, StatusBar, ScrollView, Pressable } from 'react-native';
import Background from './background';
import BackButton from './BackButton';

import { s } from './shared';
import { CATEGORIES, getGroup, exercisesOf } from './exercises';

export default function ExerciseList({ navigation, route }: any) {
  const group = getGroup(route.params.group)!;
  const cat = CATEGORIES.find(c => c.id === group.category)!;

  return (
    <View style={s.container}>
      <StatusBar  barStyle="light-content" />
      <Background />
      <BackButton navigation={navigation} />
      <Text style={s.subHeading}>{cat.title}</Text>
      <Text style={s.heading}>{group.title}</Text>
      <Text style={s.subHeading}>Pick an exercise to see the details.</Text>

      <ScrollView contentContainerStyle={{ gap: 12, paddingBottom: 20 }} showsVerticalScrollIndicator={false}>
        {exercisesOf(group.id).map(e => (
          <Pressable
            key={e.id}
            style={[s.glass, s.card, s.row]}
            onPress={() => navigation.navigate('ExerciseDetails', { id: e.id })}>
            <Text style={[s.title, { flex: 1 }]}>{e.name}</Text>
            <Text style={s.muted}>{e.level}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

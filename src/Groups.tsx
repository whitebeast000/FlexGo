import React from 'react';
import { Text, View, StatusBar, ScrollView, Pressable } from 'react-native';
import Background from './background';
import BackButton from './BackButton';

import { s } from './shared';
import { CATEGORIES, groupsOf, exercisesOf } from './exercises';

export default function Groups({ navigation, route }: any) {
  const cat = CATEGORIES.find(c => c.id === route.params.category)!;

  return (
    <View style={s.container}>
      <StatusBar barStyle="light-content" />
      <Background />
      <BackButton navigation={navigation} />
      <Text style={s.subHeading}>Workout</Text>
      <Text style={s.heading}>{cat.title}</Text>
      <Text style={s.subHeading}>Pick a group to see the exercises.</Text>

      <ScrollView contentContainerStyle={{ gap: 12, paddingBottom: 20 }} showsVerticalScrollIndicator={false}>
        {groupsOf(cat.id).map(g => (
          <Pressable
            key={g.id}
            style={[s.glass, s.card, s.row]}
            onPress={() => navigation.navigate('ExerciseList', { group: g.id })}>
            <View style={{ flex: 1 }}>
              <Text style={s.title}>{g.title}</Text>
              <Text style={s.muted}>{g.desc}</Text>
            </View>
            <Text style={s.muted}>{exercisesOf(g.id).length} exercises</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

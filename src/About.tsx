import React from 'react';
import { Text, View, StatusBar, ScrollView } from 'react-native';
import Background from './background';
import BackButton from './BackButton';

import { s } from './shared';

const SECTIONS = [
  ['Your data', 'FlexGo works fully offline. Your profile, goals and workout history are stored only on this device. We do not collect, upload or share any data, and there is no account.'],
  ['Calorie estimates', 'Calories are estimated from the exercise type, your weight and your workout time. They are approximate, not exact.'],
  ['Health notice', 'FlexGo is not medical advice. Talk to a doctor before starting a new exercise routine, and stop if you feel pain or dizziness.'],
  ['Deleting your data', 'Go to Profile, then Reset all data. Uninstalling the app also removes everything.'],
];

export default function About({ navigation }: any) {
  return (
    <View style={s.container}>
      <StatusBar barStyle="light-content" />
      <Background />
      <BackButton navigation={navigation} />
      <Text style={s.heading}>About and privacy</Text>
      <Text style={s.subHeading}>FlexGo version 1.0.0</Text>

      <ScrollView contentContainerStyle={{ gap: 12, paddingBottom: 20 }} showsVerticalScrollIndicator={false}>
        {SECTIONS.map(([t, body]) => (
          <View key={t} style={[s.glass, s.card]}>
            <Text style={s.title}>{t}</Text>
            <Text style={[s.muted, { marginTop: 6, lineHeight: 20 }]}>{body}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

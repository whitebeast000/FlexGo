import React, { useCallback, useState } from 'react';
import { Text, View, StatusBar, FlatList } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Background from './background';
import BackButton from './BackButton';

import { s } from './shared';
import { getHistory, fmtTime, Session } from './storage';

export default function History({ navigation }: any) {
  const [list, setList] = useState<Session[]>([]);

  useFocusEffect(
    useCallback(() => {
      getHistory().then(setList);
    }, []),
  );

  return (
    <View style={s.container}>
      <StatusBar barStyle="light-content" />
      <Background />
      <BackButton navigation={navigation} />
      <Text style={s.heading}>History</Text>

      <FlatList
        style={{ marginTop: 12 }}
        data={list}
        keyExtractor={i => i.id}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        ListEmptyComponent={<Text style={s.subHeading}>No workouts yet. Finish one to see it here.</Text>}
        renderItem={({ item }) => (
          <View style={[s.glass, s.card, s.row]}>
            <View>
              <Text style={s.title}>{item.name}</Text>
              <Text style={s.muted}>{new Date(item.date).toLocaleDateString()}</Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={s.title}>{item.calories} kcal</Text>
              <Text style={s.muted}>{fmtTime(item.seconds)} · {item.detail ?? `${item.reps} reps`}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

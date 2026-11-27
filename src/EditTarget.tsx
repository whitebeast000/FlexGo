import React, { useEffect, useState } from 'react';
import { Text, View, StatusBar, TouchableOpacity } from 'react-native';
import Background from './background';
import BackButton from './BackButton';

import { s } from './shared';
import { getTarget, setTarget, TARGET_MIN, TARGET_MAX } from './storage';

export default function EditTarget({ navigation }: any) {
  const [value, setValue] = useState(500);

  useEffect(() => {
    getTarget().then(setValue);
  }, []);

  const save = async () => {
    await setTarget(value);
    navigation.goBack();
  };

  return (
    <View style={[s.container, { justifyContent: 'space-between' }]}>
      <StatusBar  barStyle="light-content" />
      <Background />

      <View>
        <BackButton navigation={navigation} />
        <Text style={s.heading}>Daily target</Text>
        <Text style={s.subHeading}>How many calories do you want to burn each day?</Text>

        <View style={[s.glass, { alignItems: 'center', paddingVertical: 32, marginTop: 8 }]}>
          <Text style={{ color: 'white', fontSize: 64, fontWeight: 'bold' }}>{value}</Text>
          <Text style={s.muted}>kcal per day</Text>
        </View>

        <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
          <TouchableOpacity style={[s.btnGhost, { flex: 1, opacity: value <= TARGET_MIN ? 0.4 : 1 }]} disabled={value <= TARGET_MIN} onPress={() => setValue(v => Math.max(v - 50, TARGET_MIN))}>
            <Text style={s.btnGhostText}>− 50</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.btnGhost, { flex: 1, opacity: value >= TARGET_MAX ? 0.4 : 1 }]} disabled={value >= TARGET_MAX} onPress={() => setValue(v => Math.min(v + 50, TARGET_MAX))}>
            <Text style={s.btnGhostText}>+ 50</Text>
          </TouchableOpacity>
        </View>
        <Text style={[s.muted, { textAlign: 'center', marginTop: 12, fontSize: 12 }]}>
          Between {TARGET_MIN} and {TARGET_MAX} kcal per day
        </Text>
      </View>

      <TouchableOpacity style={[s.btn, { backgroundColor: '#2DD4BF' }]} onPress={save}>
        <Text style={s.btnText}>Save target</Text>
      </TouchableOpacity>
    </View>
  );
}
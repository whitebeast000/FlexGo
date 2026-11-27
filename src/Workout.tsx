import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Background from './background'
import { CardioArt, FlexibilityArt, StrengthArt } from './WorkoutArt'
import { CATEGORIES } from './exercises'

const ART: any = { strength: StrengthArt, cardio: CardioArt, flexibility: FlexibilityArt }

export default function Workout({ navigation }: any) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Background />

      <View>
        <Text style={styles.heading}>Workout</Text>
        <Text style={styles.subHeading}>Choose a category</Text>
      </View>

      <View style={styles.workoutContainer}>
        {CATEGORIES.map(c => {
          const Art = ART[c.id]
          return (
            <Pressable
              key={c.id}
              style={[styles.glass, styles.workoutPressableContainer]}
              onPress={() => navigation.navigate('Groups', { category: c.id })}>
              <View style={styles.art}><Art /></View>
              <Text style={styles.excerciseName}>{c.title}</Text>
              <Text style={styles.excerciseDescription}>{c.desc}</Text>
            </Pressable>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08151C',
    paddingVertical: 50,
    paddingHorizontal: 24,
  },
  glass: {
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.09)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
  },
  workoutPressableContainer: {
    flex: 0,
    justifyContent: 'flex-end',
    padding: 16,
    height: '25%',
    overflow: 'hidden',
  },
  art: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 70,
    overflow: 'hidden',
    borderTopLeftRadius: 19,
    borderTopRightRadius: 19,
  },
  heading: { color: 'white', fontSize: 28, fontWeight: 'bold' },
  subHeading: { color: 'rgba(255,255,255,0.5)', marginVertical: 12, fontSize: 14, fontWeight: '400' },
  workoutContainer: { flex: 1, gap: 12 },
  excerciseName: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  excerciseDescription: { color: 'rgba(255,255,255,0.5)', fontWeight: '400' },
})

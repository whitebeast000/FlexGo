import { StyleSheet, StatusBar, TouchableOpacity, Text, View, Alert } from 'react-native'
import React from 'react'
import Background from './background'
import BackButton from './BackButton'
import { addSession, fmtTime } from './storage'

export default function WorkoutCompletedPage({ navigation, route }: any) {
  const { name = 'Workout', calories = 0, seconds = 0, type = 'reps', amount = 0 } = route?.params ?? {}
  const isTime = type === 'time'

  const discard = () =>
    Alert.alert('Leave without saving?', 'This workout will not be added to your history.', [
      { text: 'Stay', style: 'cancel' },
      { text: 'Discard', style: 'destructive', onPress: () => navigation.pop(2) },
    ])

  const save = async () => {
    await addSession({
      id: String(Date.now()),
      name,
      date: new Date().toISOString(),
      calories,
      seconds,
      reps: isTime ? 0 : amount,
      detail: isTime ? `${fmtTime(amount)} active` : `${amount} reps`,
    })
    navigation.pop(2) // back to the exercise list
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Background />
      <BackButton onPress={discard} absolute />
      <View style={[styles.glass, styles.checkCircle]}>
        <Text style={styles.checkMark}>✓</Text>
      </View>
      <View>
        <Text style={styles.heading}>Workout completed</Text>
        <Text style={styles.subHeading}>{name}</Text>
      </View>

      <View style={styles.WorkoutCompletionDetails}>
        <View style={[styles.glass, styles.DetailsContainers]}>
          <Text style={[styles.heading, styles.detailsText]}>{calories}</Text>
          <Text style={[styles.subHeading, styles.detailsText2]}>Calories</Text>
        </View>
        <View style={[styles.glass, styles.DetailsContainers]}>
          <Text style={[styles.heading, styles.detailsText]}>{fmtTime(seconds)}</Text>
          <Text style={[styles.subHeading, styles.detailsText2]}>Time</Text>
        </View>
        <View style={[styles.glass, styles.DetailsContainers]}>
          <Text style={[styles.heading, styles.detailsText]}>{isTime ? fmtTime(amount) : amount}</Text>
          <Text style={[styles.subHeading, styles.detailsText2]}>{isTime ? 'Active' : 'Reps'}</Text>
        </View>
      </View>

      <Text style={styles.note}>Calories are an estimate based on your weight and workout time.</Text>

      <TouchableOpacity style={styles.saveBtn} onPress={save}>
        <Text style={styles.saveBtnText}>Save to history</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08151C',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: 80,
    paddingBottom: 130,
  },
  glass: {
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.09)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
  },
  checkMark: { color: '#29D3BD', fontSize: 55, fontWeight: '400' },
  checkCircle: {
    width: 130,
    height: 130,
    borderRadius: 65,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  heading: { color: 'white', fontSize: 28, fontWeight: 'bold', textAlign: 'center' },
  subHeading: { color: 'white', marginVertical: 12, fontSize: 14, fontWeight: '300', textAlign: 'center' },
  WorkoutCompletionDetails: { flexDirection: 'row', gap: 10 },
  DetailsContainers: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 0, paddingVertical: 12 },
  detailsText: { fontSize: 20 },
  detailsText2: { fontSize: 16, marginVertical: 0, paddingVertical: 0 },
  note: { color: 'rgba(255,255,255,0.5)', fontSize: 12, textAlign: 'center', marginTop: 12 },
  saveBtn: { width: '100%', backgroundColor: 'white', borderRadius: 15, marginVertical: 12 },
  saveBtnText: { width: '100%', color: 'black', fontWeight: '600', textAlign: 'center', padding: 12 },
})

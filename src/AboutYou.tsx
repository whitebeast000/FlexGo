import { StyleSheet, Text, View, StatusBar, TextInput, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { Formik } from 'formik'
import Background from './background'
import BackButton from './BackButton'
import { checkProfile } from './profileLimits'

const FIELDS: [string, string, any, string, number][] = [
  ['name', 'Name', 'default', 'Your Name', 30],
  ['age', 'Age', 'number-pad', '18', 3],
  ['weight', 'Weight (kg)', 'decimal-pad', '60', 3],
  ['height', 'Height (cm)', 'number-pad', '170', 3],
]

export default function AboutYou({ navigation }: any) {
  return (
    <View style={styles.container}>
      <StatusBar  barStyle="light-content" />
      <Background />
      <BackButton navigation={navigation} />

      <Text style={styles.heading}>About You</Text>
      <Text style={styles.subHeading}>Used to estimate calories. You can edit it later.</Text>

      <Formik
        initialValues={{ name: '', age: '', weight: '', height: '' }}
        validate={checkProfile}
        onSubmit={async values => {
          await AsyncStorage.setItem(
            'profile',
            JSON.stringify({ name: values.name.trim(), age: values.age, weight: values.weight, height: values.height }),
          )
          await AsyncStorage.setItem('onboarded', 'true')
          navigation.replace('Main')
        }}>
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched, submitCount }) => (
          <View style={{ flex: 1 }}>
            <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
              <View style={styles.glass}>
                {FIELDS.map(([key, label, kb, ph, max]) => {
                  const err = (errors as any)[key]
                  const show = err && (submitCount > 0 || (touched as any)[key])
                  return (
                    <View key={key}>
                      <Text style={[styles.subHeading, styles.inputLabel]}>{label}</Text>
                      <TextInput
                        style={[styles.inputText, show && styles.inputError]}
                        placeholder={ph}
                        placeholderTextColor="#9DB2B8"
                        keyboardType={kb}
                        maxLength={max}
                        value={(values as any)[key]}
                        onChangeText={handleChange(key)}
                        onBlur={handleBlur(key)}
                      />
                      {show ? <Text style={styles.errorText}>{err}</Text> : null}
                    </View>
                  )
                })}
              </View>
            </ScrollView>

            <TouchableOpacity style={styles.AboutSubmitBtn} onPress={() => handleSubmit()}>
              <Text style={styles.AboutSubmitText}>Continue</Text>
            </TouchableOpacity>
          </View>
        )}
      </Formik>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08151C',
    paddingHorizontal: 24,
    paddingTop: 50,
    paddingBottom: 34,
  },
  glass: {
    borderRadius: 20,
    padding: 24,
    backgroundColor: 'rgba(255,255,255,0.09)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
  },
  heading: { color: 'white', fontSize: 28, fontWeight: 'bold' },
  subHeading: { color: 'white', marginVertical: 12, fontSize: 14, fontWeight: '300' },
  inputText: {
    color: '#EAF6F3',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    backgroundColor: 'rgba(255,255,255,0.16)',
    marginBottom: 12,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  inputError: { borderColor: '#FCA5A5', marginBottom: 4 },
  errorText: { color: '#FCA5A5', fontSize: 12, marginBottom: 10 },
  inputLabel: { color: '#EAF6F3', paddingBottom: 0, fontSize: 14, fontWeight: '500', marginBottom: 6, marginTop: 0 },
  AboutSubmitBtn: { backgroundColor: 'white', borderRadius: 15, marginTop: 16 },
  AboutSubmitText: { color: 'black', textAlign: 'center', padding: 14, fontWeight: '500' },
})

import { StyleSheet, Text, Pressable, StatusBar, View, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import Background from './background'

const GOALS = [
    { id: 'lose-weight', name: 'Lose weight', desc: 'Burn fat with cardio-led plans' },
    { id: 'build-muscle', name: 'Build muscle', desc: 'Progressive strength training' },
    { id: 'stay-active', name: 'Stay active', desc: 'Keep a steady daily routine' },
    { id: 'flexibility', name: 'Improve flexibility', desc: 'Mobility and stretching' },
]

export default function FitnessGoal({ navigation }: any) {
    const [selected, setSelected] = useState<string | null>(null)

    const onContinue = async () => {
        if (!selected) return
        await AsyncStorage.setItem('goal', selected)
        navigation.navigate('AboutYou')
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <Background />
            <View>
                <Text style={styles.heading}>Your fitness goal</Text>
                <Text style={styles.subHeading}>Choose one to start. You can change it later.</Text>
            </View>

            <View style={styles.fitnessGoalContainer}>
                {GOALS.map(g => (
                    <Pressable
                        key={g.id}
                        style={[styles.glass, styles.pressableContainer, selected === g.id && styles.selectedCard]}
                        onPress={() => setSelected(g.id)}>
                        <Text style={styles.fitnessGoalName}>{g.name}</Text>
                        <Text style={styles.fitnessGoalDescription}>{g.desc}</Text>
                    </Pressable>
                ))}
            </View>

            <TouchableOpacity
                style={[styles.continueBtn, !selected && { opacity: 0.4 }]}
                disabled={!selected}
                onPress={onContinue}>
                <Text style={styles.continueText}>Continue</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#08151C',
        // alignItems:'center',
        paddingVertical: 50,
        paddingHorizontal: 24,
        // justifyContent:'center',

    },
    glass: {
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.09)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.16)'
    },
    pressableContainer: {
        flex: 0,
        justifyContent: 'flex-start',
        padding: 16,
    },
    heading: {
        color: 'white',
        fontSize: 28,
        fontWeight: 'bold'
    },

    subHeading: {
        color: 'rgba(255,255,255,0.5)',
        marginVertical: 12,
        fontSize: 14,
        fontWeight: "400"
    },
    fitnessGoalName: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold'
    },
    fitnessGoalDescription: {
        color: 'rgba(255,255,255,0.5)',
        fontWeight: "400"
    },
    fitnessGoalContainer:
    {
        flex: 1,
        gap: 12,
    },
        selectedCard: {
        borderColor: '#2DD4BF',
        backgroundColor: 'rgba(45,212,191,0.15)',
    },
    continueBtn: {
        backgroundColor: 'white',
        borderRadius: 15,
        paddingVertical: 15,
    },
    continueText: {
        textAlign: 'center',
        fontSize: 16,
        fontWeight: '500',
    },


})
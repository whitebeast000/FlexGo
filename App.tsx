
import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Splash from './src/splash';
import FitnessGoal from './src/FitnessGoal';
import AboutYou from './src/AboutYou';
import Workout from './src/Workout';
import Activity from './src/Activity';
import Calories from './src/Calories';
import Profile from './src/Profile';
import Groups from './src/Groups';
import ExerciseList from './src/ExerciseList';
import ExerciseDetails from './src/ExerciseDetails';
import WorkoutTracking from './src/WorkoutTracking';
import WorkoutCompletedPage from './src/WorkoutCompletedPage';
import History from './src/History';
import EditTarget from './src/EditTarget';
import About from './src/About';
import GlassTabBar from './src/GlassTabBar';
import EditProfile from './src/EditProfile';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const BASE_COLOR = '#08151C';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: BASE_COLOR,
    card: BASE_COLOR,
  },
};

function Tabs() {
  return (
    <Tab.Navigator
      tabBar={props => <GlassTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: {
          backgroundColor: BASE_COLOR,
        },
      }}
    >
      <Tab.Screen name="Workout" component={Workout} />
      <Tab.Screen name="Activity" component={Activity} />
      <Tab.Screen name="Calories" component={Calories} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,

          // Solid background during every screen transition
          contentStyle: {
            backgroundColor: BASE_COLOR,
          },

          // Use a smooth fade instead of sliding screens
          animation: 'fade',
        }}
      >
        <Stack.Screen name="Splash" component={Splash} />
        <Stack.Screen name="FitnessGoal" component={FitnessGoal} />
        <Stack.Screen name="AboutYou" component={AboutYou} />
        <Stack.Screen name="Main" component={Tabs} />
        <Stack.Screen name="Groups" component={Groups} />
        <Stack.Screen name="ExerciseList" component={ExerciseList} />
        <Stack.Screen name="ExerciseDetails" component={ExerciseDetails} />
        <Stack.Screen name="WorkoutTracking" component={WorkoutTracking} />
        <Stack.Screen name="WorkoutCompleted" component={WorkoutCompletedPage} />
        <Stack.Screen name="History" component={History} />
        <Stack.Screen name="EditTarget" component={EditTarget} />
        <Stack.Screen name="About" component={About} />
        <Stack.Screen name="EditProfile" component={EditProfile} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';

import useThemeStore from '../store/useThemeStore';
import useUserStore from '../store/useUserStore';

// Screens
import HomeScreen from '../screens/Home/HomeScreen';
import DashboardScreen from '../screens/Dashboard/DashboardScreen';
import WaterScreen from '../screens/Water/WaterScreen';
import SleepScreen from '../screens/Sleep/SleepScreen';
import WorkoutScreen from '../screens/Workout/WorkoutScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import OnboardingScreen from '../screens/Onboarding/OnboardingScreen';
import NutritionScreen from '../screens/Nutrition/NutritionScreen';
import MoodScreen from '../screens/Mood/MoodScreen';
import BMIScreen from '../screens/BMI/BMIScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const TAB_ICONS = {
  Home: '🏠', Dashboard: '📊', Water: '💧',
  Sleep: '🌙', Workout: '💪', Profile: '👤',
};

function MainTabs() {
  const { colors } = useThemeStore();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: () => <Text style={{ fontSize: 20 }}>{TAB_ICONS[route.name] || '●'}</Text>,
        tabBarActiveTintColor: colors.tabBarActive,
        tabBarInactiveTintColor: colors.tabBarInactive,
        tabBarStyle: {
          backgroundColor: colors.tabBar,
          borderTopWidth: 0,
          borderTopLeftRadius: 32,
          borderTopRightRadius: 32,
          position: 'absolute',
          elevation: 0,
          shadowColor: colors.text,
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.04,
          shadowRadius: 24,
          paddingTop: 8,
          height: 72,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
          letterSpacing: 0.5,
          textTransform: 'uppercase',
          marginBottom: 6,
        },
        headerStyle: { backgroundColor: colors.surface, shadowOpacity: 0, elevation: 0 },
        headerTintColor: colors.text,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Water" component={WaterScreen} />
      <Tab.Screen name="Sleep" component={SleepScreen} />
      <Tab.Screen name="Workout" component={WorkoutScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function MainStack() {
  const { colors } = useThemeStore();
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
      }}
    >
      <Stack.Screen name="Tabs" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen name="Nutrition" component={NutritionScreen} options={{ title: '🥗 Nutrition' }} />
      <Stack.Screen name="Mood" component={MoodScreen} options={{ title: '😊 Mood' }} />
      <Stack.Screen name="BMI" component={BMIScreen} options={{ title: '⚖️ BMI Tracker' }} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const { isOnboarded } = useUserStore();

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isOnboarded ? (
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        ) : (
          <Stack.Screen name="Main" component={MainStack} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

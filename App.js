import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';
import useThemeStore from './src/store/useThemeStore';
import useUserStore from './src/store/useUserStore';
import useWaterStore from './src/store/useWaterStore';
import useSleepStore from './src/store/useSleepStore';
import useWorkoutStore from './src/store/useWorkoutStore';
import useMoodStore from './src/store/useMoodStore';
import useBMIStore from './src/store/useBMIStore';
import useNutritionStore from './src/store/useNutritionStore';
import useStreakStore from './src/store/useStreakStore';
import { notificationService } from './src/services/notifications/notificationService';

export default function App() {
  const { loadTheme, isDark } = useThemeStore();
  const { loadUser } = useUserStore();
  const { loadWater } = useWaterStore();
  const { loadSleep } = useSleepStore();
  const { loadWorkouts } = useWorkoutStore();
  const { loadMood } = useMoodStore();
  const { loadBMI } = useBMIStore();
  const { loadNutrition } = useNutritionStore();
  const { loadStreaks } = useStreakStore();

  useEffect(() => {
    // Load all persisted data on app start
    Promise.all([
      loadTheme(),
      loadUser(),
      loadWater(),
      loadSleep(),
      loadWorkouts(),
      loadMood(),
      loadBMI(),
      loadNutrition(),
      loadStreaks(),
    ]);

    // Request notification permission and set up daily reminders
    notificationService.requestPermission().then((granted) => {
      if (granted) {
        notificationService.scheduleWaterReminder(2);    // every 2 hours
        notificationService.scheduleSleepReminder(22, 0); // 10:00 PM
        notificationService.scheduleWorkoutReminder(7, 0); // 7:00 AM
        notificationService.scheduleMoodReminder(20, 0);  // 8:00 PM
      }
    });
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <AppNavigator />
    </GestureHandlerRootView>
  );
}

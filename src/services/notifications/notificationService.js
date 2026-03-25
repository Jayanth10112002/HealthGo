import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';

// Configure how notifications appear when app is in foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export const notificationService = {
  async requestPermission() {
    if (!Device.isDevice) return false; // simulators don't support push
    const { status: existing } = await Notifications.getPermissionsAsync();
    if (existing === 'granted') return true;
    const { status } = await Notifications.requestPermissionsAsync();
    return status === 'granted';
  },

  async scheduleWaterReminder(intervalHours = 2) {
    await Notifications.cancelScheduledNotificationAsync('water-reminder').catch(() => {});
    await Notifications.scheduleNotificationAsync({
      identifier: 'water-reminder',
      content: {
        title: '💧 Hydration Reminder',
        body: "Don't forget to drink water! Stay hydrated.",
        sound: true,
      },
      trigger: {
        seconds: intervalHours * 60 * 60,
        repeats: true,
      },
    });
  },

  async scheduleSleepReminder(bedtimeHour = 22, bedtimeMinute = 0) {
    await Notifications.cancelScheduledNotificationAsync('sleep-reminder').catch(() => {});
    await Notifications.scheduleNotificationAsync({
      identifier: 'sleep-reminder',
      content: {
        title: '🌙 Bedtime Reminder',
        body: "It's time to wind down. Good sleep = good health!",
        sound: true,
      },
      trigger: {
        hour: bedtimeHour,
        minute: bedtimeMinute,
        repeats: true,
      },
    });
  },

  async scheduleWorkoutReminder(hour = 7, minute = 0) {
    await Notifications.cancelScheduledNotificationAsync('workout-reminder').catch(() => {});
    await Notifications.scheduleNotificationAsync({
      identifier: 'workout-reminder',
      content: {
        title: '💪 Workout Reminder',
        body: "Time to move! Your body will thank you.",
        sound: true,
      },
      trigger: {
        hour,
        minute,
        repeats: true,
      },
    });
  },

  async scheduleMoodReminder(hour = 20, minute = 0) {
    await Notifications.cancelScheduledNotificationAsync('mood-reminder').catch(() => {});
    await Notifications.scheduleNotificationAsync({
      identifier: 'mood-reminder',
      content: {
        title: '😊 How are you feeling?',
        body: 'Take a moment to log your mood for today.',
        sound: true,
      },
      trigger: {
        hour,
        minute,
        repeats: true,
      },
    });
  },

  async cancelAll() {
    await Notifications.cancelAllScheduledNotificationsAsync();
  },

  async getScheduled() {
    return Notifications.getAllScheduledNotificationsAsync();
  },
};

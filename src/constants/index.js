export { Colors, FeatureColors } from './colors';
export { FontSize, FontWeight, LineHeight } from './typography';
export { Spacing, BorderRadius } from './spacing';

export const APP_NAME = 'HealthyGo';
export const APP_VERSION = '0.1.0';

export const STORAGE_KEYS = {
  THEME: '@healthapp_theme',
  USER_PROFILE: '@healthapp_user_profile',
  WATER_LOGS: '@healthapp_water_logs',
  SLEEP_LOGS: '@healthapp_sleep_logs',
  WORKOUT_LOGS: '@healthapp_workout_logs',
  NUTRITION_LOGS: '@healthapp_nutrition_logs',
  MOOD_LOGS: '@healthapp_mood_logs',
  BMI_LOGS: '@healthapp_bmi_logs',
  STREAKS: '@healthapp_streaks',
  SETTINGS: '@healthapp_settings',
};

export const DEFAULT_GOALS = {
  water: 8,        // glasses per day
  sleep: 8,        // hours per day
  steps: 10000,    // steps per day
  calories: 2000,  // kcal per day
  workouts: 3,     // per week
};

# HealthApp — Product Manual

**Version:** 1.0.0
**Platform:** iOS & Android (React Native / Expo)
**Target Audience:** Individual users tracking daily health & wellness

---

## 1. Overview

HealthApp is a comprehensive mobile health & wellness application that allows users to track water intake, sleep, workouts, nutrition, BMI, mood, and daily streaks — all stored locally on the device for privacy.

---

## 2. Features

### 2.1 Water Tracker
- Log water intake in ml (quick-add: 150ml, 250ml, 350ml, 500ml)
- Visual progress circle showing daily goal vs. actual intake
- Daily log with timestamps and ability to delete entries
- Default goal: 8 glasses (2000ml) per day

### 2.2 Sleep Tracker
- Log sleep sessions with quality rating (1–5)
- View sleep duration history (last 7 days)
- Summary card showing last sleep duration and date

### 2.3 Workout Planner
- Start named workout sessions (Strength, Cardio, Flexibility, HIIT, Sports)
- Add exercises with sets and reps during active workout
- Finish workout to record duration and estimated calories burned
- View recent workout history

### 2.4 Nutrition Tracker
- Log meals by type: Breakfast, Lunch, Dinner, Snack
- Track calories, protein, carbs, and fats
- View daily macro totals on Dashboard

### 2.5 BMI Calculator
- Auto-calculates BMI from profile height and weight
- Categories: Underweight / Normal / Overweight / Obese
- Record and track BMI history over time

### 2.6 Mood Tracker
- Log daily mood on a 1–5 scale
- Add notes and tags to mood entries
- View today's mood on Dashboard and Home

### 2.7 Dashboard
- Progress bars for all daily goals (water, sleep, calories, workouts)
- Stat cards: BMI, mood, protein, weekly workouts
- Single-screen summary of entire health status

### 2.8 Profile
- User info: name, age, gender, height, weight
- Customizable daily goals
- Dark mode toggle
- BMI record button

### 2.9 Onboarding
- First-launch setup screen collecting basic user profile data
- Redirects to main app after setup

---

## 3. Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native (Expo SDK 55) |
| Navigation | React Navigation v6 (Bottom Tabs + Native Stack) |
| State Management | Zustand |
| Local Storage | AsyncStorage |
| Charts | Victory Native |
| Animations | React Native Reanimated |
| Date Handling | date-fns |
| Notifications | Expo Notifications |

---

## 4. Architecture

```
App.js                  → Root entry, loads all persisted data on start
src/
  navigation/           → AppNavigator (Stack + Tabs)
  screens/              → One folder per feature screen
  store/                → Zustand stores (one per feature)
  components/           → Reusable UI components
  constants/            → Colors, spacing, typography, storage keys, defaults
  utils/                → Storage abstraction, helper functions
  services/             → Notifications, health sensors, storage services
  types/                → JSDoc type definitions
  assets/               → Images, icons, fonts
docs/                   → Product manual, user manual, code structure
```

---

## 5. Data Storage

All data is stored **locally on the device** using AsyncStorage. No backend or cloud sync in v1.0.

| Store Key | Data Stored |
|---|---|
| `@healthapp_user_profile` | Profile, goals, onboarding flag |
| `@healthapp_theme` | Dark/light mode preference |
| `@healthapp_water_logs` | All water intake entries |
| `@healthapp_sleep_logs` | All sleep sessions |
| `@healthapp_workout_logs` | All workout sessions with exercises |
| `@healthapp_nutrition_logs` | All meal entries |
| `@healthapp_mood_logs` | All mood entries |
| `@healthapp_bmi_logs` | All BMI records |

---

## 6. Default Goals

| Metric | Default |
|---|---|
| Water | 8 glasses / day |
| Sleep | 8 hours / day |
| Steps | 10,000 / day |
| Calories | 2,000 kcal / day |
| Workouts | 3 sessions / week |

---

## 7. Enterprise Roadmap (Future Versions)

- [ ] Backend API (Node.js / FastAPI) with user accounts
- [ ] Cloud sync and multi-device support
- [ ] Push notification scheduling per user goals
- [ ] Social features: friend challenges, leaderboards
- [ ] Wearable integration (Apple Health, Google Fit)
- [ ] Admin dashboard for enterprise analytics
- [ ] Subscription / monetization layer
- [ ] Localization (multi-language support)
- [ ] Accessibility (screen reader, font scaling)

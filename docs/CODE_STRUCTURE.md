# HealthApp — Code Structure

This document explains every folder and file so you can navigate, debug, and extend the app manually.

---

## Root Files

| File | Purpose |
|---|---|
| `App.js` | Entry point. Loads all persisted data on startup, wraps app in gesture handler, renders AppNavigator |
| `app.json` | Expo config: app name, version, icons, splash screen |
| `package.json` | All npm dependencies and scripts |
| `babel.config.js` | Babel transpiler config (needed for Reanimated) |

---

## src/ — All Source Code

---

### src/navigation/

**`AppNavigator.js`**
- Sets up the entire navigation tree
- If user is NOT onboarded → shows `OnboardingScreen`
- If user IS onboarded → shows `MainTabs` (bottom tab navigator)
- Bottom tabs: Home, Dashboard, Water, Sleep, Workout, Profile
- Tab icons use emoji for simplicity (swap with vector icons later)

**How to add a new screen:**
1. Create `src/screens/YourScreen/YourScreen.js`
2. Import it in `AppNavigator.js`
3. Add a `<Tab.Screen>` or `<Stack.Screen>` entry

---

### src/screens/

Each feature has its own folder. Each folder contains one screen file.

| Folder | File | What it does |
|---|---|---|
| `Onboarding/` | `OnboardingScreen.js` | First-launch form to collect user profile |
| `Home/` | `HomeScreen.js` | Daily summary cards + quick action buttons |
| `Dashboard/` | `DashboardScreen.js` | Progress bars + stat cards for all metrics |
| `Water/` | `WaterScreen.js` | Water intake logging and progress circle |
| `Sleep/` | `SleepScreen.js` | Sleep quality logging and history |
| `Workout/` | `WorkoutScreen.js` | Start/track/finish workout sessions |
| `Profile/` | `ProfileScreen.js` | User profile, BMI card, goals, dark mode toggle |

**Screens not yet built (add next):**
- `src/screens/Nutrition/NutritionScreen.js` — meal logging form
- `src/screens/Mood/MoodScreen.js` — mood slider + note/tags
- `src/screens/BMI/BMIScreen.js` — dedicated BMI history chart

---

### src/store/

State management using **Zustand**. Each store manages one feature's data.

**How Zustand stores work:**
- `create((set, get) => ({...}))` — defines state and actions
- `set({...})` — updates state (triggers re-render)
- `get()` — reads current state inside actions
- Every write action also saves to AsyncStorage for persistence

| File | State it manages |
|---|---|
| `useThemeStore.js` | `isDark`, `colors` — dark/light mode |
| `useUserStore.js` | `profile`, `goals`, `isOnboarded` |
| `useWaterStore.js` | `logs[]`, `todayTotal` (ml) |
| `useSleepStore.js` | `logs[]`, `lastSleep` |
| `useWorkoutStore.js` | `logs[]`, `activeWorkout` |
| `useNutritionStore.js` | `logs[]`, `todayTotals` (macros) |
| `useMoodStore.js` | `logs[]`, `todayMood` |
| `useBMIStore.js` | `records[]`, `latest` |
| `index.js` | Re-exports all stores |

**How to use a store in a screen:**
```js
import useWaterStore from '../../store/useWaterStore';
const { todayTotal, addWater } = useWaterStore();
```

**How to add a new field to a store:**
1. Open the store file
2. Add the field to the initial state object
3. Add an action to update it
4. Save to AsyncStorage using `storage.set(KEY, value)`

---

### src/constants/

App-wide constants. Never hardcode values in screens — always import from here.

| File | Exports | Purpose |
|---|---|---|
| `colors.js` | `Colors`, `FeatureColors` | Light/dark palettes, feature colors per module |
| `typography.js` | `FontSize`, `FontWeight`, `LineHeight` | All text sizes and weights |
| `spacing.js` | `Spacing`, `BorderRadius` | Padding, margin, and corner radius values |
| `index.js` | Everything above + `STORAGE_KEYS`, `DEFAULT_GOALS`, `APP_NAME` | Single import point |

**How to change a color:**
- Open `src/constants/colors.js`
- Edit the value in `Colors.light` or `Colors.dark`
- All screens using that color update automatically

**How to change a default goal:**
- Open `src/constants/index.js`
- Edit the value in `DEFAULT_GOALS`

---

### src/utils/

Pure helper functions with no side effects.

**`storage.js`** — AsyncStorage wrapper
- `storage.get(key)` → reads and JSON-parses a value
- `storage.set(key, value)` → JSON-stringifies and writes
- `storage.remove(key)` → deletes a key
- `storage.clear()` → wipes all app data

**`helpers.js`** — Utility functions
| Function | What it does |
|---|---|
| `generateId()` | Creates a unique ID string |
| `formatDate(date, format)` | Formats a date (uses date-fns) |
| `formatTime(date)` | Returns `hh:mm AM/PM` |
| `getTodayKey()` | Returns today as `'yyyy-MM-dd'` string |
| `calculateSleepDuration(bedtime, wakeTime)` | Returns hours slept |
| `calculateBMI(weightKg, heightCm)` | Returns BMI value |
| `getBMICategory(bmi)` | Returns category string |
| `mlToGlasses(ml)` | Converts ml to glass count |
| `getGreeting()` | Returns Good Morning/Afternoon/Evening |
| `getMoodLabel(mood)` | Returns label for mood 1–5 |
| `getMoodEmoji(mood)` | Returns emoji for mood 1–5 |

---

### src/types/

**`index.js`** — JSDoc type definitions

Defines the shape of all data objects using `@typedef`. These are not enforced at runtime but serve as:
- Documentation for what fields each object has
- IDE hints (VSCode will autocomplete based on these)

Key types: `UserProfile`, `WaterLog`, `SleepLog`, `WorkoutLog`, `Exercise`, `NutritionLog`, `BMIRecord`, `MoodLog`, `Streak`

---

### src/services/

For future service layer modules (not yet implemented):

| Folder | Purpose |
|---|---|
| `storage/` | Advanced storage operations (migration, export) |
| `notifications/` | Push notification scheduling logic |
| `health/` | Pedometer / Apple Health / Google Fit integration |

---

### src/components/

Reusable UI components (to be populated as app grows):

| Folder | Purpose |
|---|---|
| `common/` | Buttons, inputs, cards, badges used across screens |
| `charts/` | Chart wrappers using Victory Native |
| `cards/` | Stat cards, summary cards |

---

### src/assets/

Static assets:

| Folder | Purpose |
|---|---|
| `images/` | PNG/JPG images (splash, onboarding illustrations) |
| `icons/` | Custom SVG or PNG icons |
| `fonts/` | Custom font files (.ttf) |

---

## Common Debugging Guide

### App won't start
- Run `npx expo start` and check the terminal for errors
- Check that all imports in `App.js` resolve correctly
- If a store throws an error, check `src/store/` for syntax issues

### Data not persisting
- Check `src/utils/storage.js` — all reads/writes go through here
- Verify the correct `STORAGE_KEYS` key is being used
- Use `storage.get(key)` in a temporary console.log to inspect saved data

### Screen not showing
- Check `src/navigation/AppNavigator.js` — the screen must be registered there
- Verify the component is exported as `default`

### Style not applying
- All styles depend on `colors` from `useThemeStore`
- Check that `styles(colors)` is called with the colors object
- Check `src/constants/colors.js` for the color key name

### State not updating
- Zustand state updates are synchronous — if UI doesn't update, check you're calling `set()` not just mutating the object
- Make sure the component is subscribed to the store: `const { value } = useStore()`

---

## Adding a New Feature (Step-by-Step)

1. **Create the screen:** `src/screens/FeatureName/FeatureNameScreen.js`
2. **Create the store:** `src/store/useFeatureStore.js` with state + load/save actions
3. **Add STORAGE_KEY:** `src/constants/index.js` → `STORAGE_KEYS`
4. **Add type definition:** `src/types/index.js`
5. **Register screen:** `src/navigation/AppNavigator.js`
6. **Load on startup:** `App.js` → add `loadFeature()` to the `Promise.all`
7. **Export store:** `src/store/index.js`
8. **Update docs:** Add to `PRODUCT_MANUAL.md` and `USER_MANUAL.md`

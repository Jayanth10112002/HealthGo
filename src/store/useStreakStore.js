import { create } from 'zustand';
import { storage } from '../utils/storage';
import { STORAGE_KEYS } from '../constants';
import { getTodayKey } from '../utils/helpers';
import { format, subDays } from 'date-fns';

const FEATURES = ['water', 'sleep', 'workout', 'nutrition', 'mood'];

const defaultStreaks = () =>
  FEATURES.reduce((acc, f) => ({
    ...acc,
    [f]: { feature: f, current: 0, best: 0, lastLoggedDate: null },
  }), {});

const useStreakStore = create((set, get) => ({
  streaks: defaultStreaks(),

  updateStreak: async (feature) => {
    const today = getTodayKey();
    const yesterday = format(subDays(new Date(), 1), 'yyyy-MM-dd');
    const streaks = { ...get().streaks };
    const s = { ...streaks[feature] };

    if (s.lastLoggedDate === today) return; // already logged today

    if (s.lastLoggedDate === yesterday) {
      s.current += 1;
    } else {
      s.current = 1; // streak broken or first time
    }

    s.best = Math.max(s.best, s.current);
    s.lastLoggedDate = today;

    streaks[feature] = s;
    set({ streaks });
    await storage.set(STORAGE_KEYS.STREAKS, streaks);
  },

  loadStreaks: async () => {
    const saved = await storage.get(STORAGE_KEYS.STREAKS);
    if (saved) set({ streaks: { ...defaultStreaks(), ...saved } });
  },
}));

export default useStreakStore;

import { create } from 'zustand';
import { storage } from '../utils/storage';
import { STORAGE_KEYS } from '../constants';
import { generateId, getTodayKey, calculateSleepDuration } from '../utils/helpers';

const useSleepStore = create((set, get) => ({
  logs: [],
  lastSleep: null,

  addSleep: async ({ bedtime, wakeTime, quality }) => {
    const duration = calculateSleepDuration(bedtime, wakeTime);
    const entry = {
      id: generateId(),
      bedtime,
      wakeTime,
      duration,
      quality,
      date: getTodayKey(),
    };
    const logs = [entry, ...get().logs];
    set({ logs, lastSleep: entry });
    await storage.set(STORAGE_KEYS.SLEEP_LOGS, logs);
  },

  loadSleep: async () => {
    const logs = (await storage.get(STORAGE_KEYS.SLEEP_LOGS)) || [];
    set({ logs, lastSleep: logs[0] || null });
  },
}));

export default useSleepStore;

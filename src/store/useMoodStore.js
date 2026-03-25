import { create } from 'zustand';
import { storage } from '../utils/storage';
import { STORAGE_KEYS } from '../constants';
import { generateId, getTodayKey } from '../utils/helpers';

const useMoodStore = create((set, get) => ({
  logs: [],
  todayMood: null,

  logMood: async ({ mood, note, tags }) => {
    const entry = { id: generateId(), mood, note, tags, date: getTodayKey() };
    const logs = [entry, ...get().logs];
    set({ logs, todayMood: entry });
    await storage.set(STORAGE_KEYS.MOOD_LOGS, logs);
  },

  loadMood: async () => {
    const logs = (await storage.get(STORAGE_KEYS.MOOD_LOGS)) || [];
    const todayMood = logs.find((l) => l.date === getTodayKey()) || null;
    set({ logs, todayMood });
  },
}));

export default useMoodStore;

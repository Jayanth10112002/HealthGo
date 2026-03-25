import { create } from 'zustand';
import { storage } from '../utils/storage';
import { STORAGE_KEYS } from '../constants';
import { generateId, getTodayKey } from '../utils/helpers';

const useWaterStore = create((set, get) => ({
  logs: [],
  todayTotal: 0,

  addWater: async (amountMl) => {
    const entry = { id: generateId(), amount: amountMl, timestamp: new Date().toISOString() };
    const logs = [entry, ...get().logs];
    const todayTotal = get().todayTotal + amountMl;
    set({ logs, todayTotal });
    await storage.set(STORAGE_KEYS.WATER_LOGS, logs);
  },

  removeWater: async (id) => {
    const logs = get().logs.filter((l) => l.id !== id);
    const todayTotal = logs
      .filter((l) => l.timestamp.startsWith(getTodayKey()))
      .reduce((sum, l) => sum + l.amount, 0);
    set({ logs, todayTotal });
    await storage.set(STORAGE_KEYS.WATER_LOGS, logs);
  },

  loadWater: async () => {
    const logs = (await storage.get(STORAGE_KEYS.WATER_LOGS)) || [];
    const todayTotal = logs
      .filter((l) => l.timestamp.startsWith(getTodayKey()))
      .reduce((sum, l) => sum + l.amount, 0);
    set({ logs, todayTotal });
  },
}));

export default useWaterStore;

import { create } from 'zustand';
import { storage } from '../utils/storage';
import { STORAGE_KEYS } from '../constants';
import { generateId, getTodayKey } from '../utils/helpers';

const useNutritionStore = create((set, get) => ({
  logs: [],
  todayTotals: { calories: 0, protein: 0, carbs: 0, fats: 0 },

  addMeal: async (meal) => {
    const entry = { id: generateId(), ...meal, date: getTodayKey() };
    const logs = [entry, ...get().logs];
    const todayLogs = logs.filter((l) => l.date === getTodayKey());
    const todayTotals = todayLogs.reduce(
      (acc, l) => ({
        calories: acc.calories + l.calories,
        protein: acc.protein + l.protein,
        carbs: acc.carbs + l.carbs,
        fats: acc.fats + l.fats,
      }),
      { calories: 0, protein: 0, carbs: 0, fats: 0 }
    );
    set({ logs, todayTotals });
    await storage.set(STORAGE_KEYS.NUTRITION_LOGS, logs);
  },

  loadNutrition: async () => {
    const logs = (await storage.get(STORAGE_KEYS.NUTRITION_LOGS)) || [];
    const todayLogs = logs.filter((l) => l.date === getTodayKey());
    const todayTotals = todayLogs.reduce(
      (acc, l) => ({
        calories: acc.calories + l.calories,
        protein: acc.protein + l.protein,
        carbs: acc.carbs + l.carbs,
        fats: acc.fats + l.fats,
      }),
      { calories: 0, protein: 0, carbs: 0, fats: 0 }
    );
    set({ logs, todayTotals });
  },
}));

export default useNutritionStore;

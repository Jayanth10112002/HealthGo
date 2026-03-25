import { create } from 'zustand';
import { storage } from '../utils/storage';
import { STORAGE_KEYS } from '../constants';
import { generateId, getTodayKey, calculateBMI, getBMICategory } from '../utils/helpers';

const useBMIStore = create((set, get) => ({
  records: [],
  latest: null,

  addRecord: async ({ weight, height }) => {
    const bmi = calculateBMI(weight, height);
    const entry = { id: generateId(), weight, height, bmi, category: getBMICategory(bmi), date: getTodayKey() };
    const records = [entry, ...get().records];
    set({ records, latest: entry });
    await storage.set(STORAGE_KEYS.BMI_LOGS, records);
  },

  loadBMI: async () => {
    const records = (await storage.get(STORAGE_KEYS.BMI_LOGS)) || [];
    set({ records, latest: records[0] || null });
  },
}));

export default useBMIStore;

import { create } from 'zustand';
import { storage } from '../utils/storage';
import { STORAGE_KEYS, DEFAULT_GOALS } from '../constants';

const useUserStore = create((set, get) => ({
  profile: null,
  goals: DEFAULT_GOALS,
  isOnboarded: false,

  setProfile: async (profile) => {
    set({ profile, isOnboarded: true });
    await storage.set(STORAGE_KEYS.USER_PROFILE, { profile, isOnboarded: true });
  },

  updateGoals: async (goals) => {
    const updated = { ...get().goals, ...goals };
    set({ goals: updated });
    const saved = await storage.get(STORAGE_KEYS.USER_PROFILE);
    await storage.set(STORAGE_KEYS.USER_PROFILE, { ...saved, goals: updated });
  },

  loadUser: async () => {
    const saved = await storage.get(STORAGE_KEYS.USER_PROFILE);
    if (saved) {
      set({
        profile: saved.profile,
        goals: saved.goals || DEFAULT_GOALS,
        isOnboarded: saved.isOnboarded || false,
      });
    }
  },
}));

export default useUserStore;

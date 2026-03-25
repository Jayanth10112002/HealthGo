import { create } from 'zustand';
import { storage } from '../utils/storage';
import { STORAGE_KEYS, Colors } from '../constants';

const useThemeStore = create((set, get) => ({
  isDark: false,
  colors: Colors.light,

  toggleTheme: async () => {
    const isDark = !get().isDark;
    set({ isDark, colors: isDark ? Colors.dark : Colors.light });
    await storage.set(STORAGE_KEYS.THEME, { isDark });
  },

  loadTheme: async () => {
    const saved = await storage.get(STORAGE_KEYS.THEME);
    if (saved) {
      set({ isDark: saved.isDark, colors: saved.isDark ? Colors.dark : Colors.light });
    }
  },
}));

export default useThemeStore;

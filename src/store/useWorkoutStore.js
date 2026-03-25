import { create } from 'zustand';
import { storage } from '../utils/storage';
import { STORAGE_KEYS } from '../constants';
import { generateId, getTodayKey } from '../utils/helpers';

const useWorkoutStore = create((set, get) => ({
  logs: [],
  activeWorkout: null,

  startWorkout: (name, type) => {
    set({ activeWorkout: { id: generateId(), name, type, exercises: [], startTime: new Date().toISOString() } });
  },

  addExercise: (exercise) => {
    const active = get().activeWorkout;
    if (!active) return;
    set({ activeWorkout: { ...active, exercises: [...active.exercises, exercise] } });
  },

  finishWorkout: async (caloriesBurned) => {
    const active = get().activeWorkout;
    if (!active) return;
    const entry = {
      ...active,
      caloriesBurned,
      duration: Math.round((Date.now() - new Date(active.startTime).getTime()) / 60000),
      date: getTodayKey(),
    };
    const logs = [entry, ...get().logs];
    set({ logs, activeWorkout: null });
    await storage.set(STORAGE_KEYS.WORKOUT_LOGS, logs);
  },

  loadWorkouts: async () => {
    const logs = (await storage.get(STORAGE_KEYS.WORKOUT_LOGS)) || [];
    set({ logs });
  },
}));

export default useWorkoutStore;

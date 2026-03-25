import { format, differenceInHours, differenceInMinutes, parseISO } from 'date-fns';

export const generateId = () =>
  `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export const formatDate = (date, fmt = 'yyyy-MM-dd') =>
  format(new Date(date), fmt);

export const formatTime = (date) => format(new Date(date), 'hh:mm a');

export const getTodayKey = () => format(new Date(), 'yyyy-MM-dd');

export const calculateSleepDuration = (bedtime, wakeTime) => {
  const diff = differenceInMinutes(parseISO(wakeTime), parseISO(bedtime));
  return parseFloat((diff / 60).toFixed(1));
};

export const calculateBMI = (weightKg, heightCm) => {
  const heightM = heightCm / 100;
  return parseFloat((weightKg / (heightM * heightM)).toFixed(1));
};

export const getBMICategory = (bmi) => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

export const mlToGlasses = (ml) => Math.round(ml / 250);

export const glasesToMl = (glasses) => glasses * 250;

export const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 18) return 'Good Afternoon';
  return 'Good Evening';
};

export const getMoodLabel = (mood) => {
  const labels = { 1: 'Terrible', 2: 'Bad', 3: 'Okay', 4: 'Good', 5: 'Great' };
  return labels[mood] || 'Unknown';
};

export const getMoodEmoji = (mood) => {
  const emojis = { 1: '😞', 2: '😕', 3: '😐', 4: '🙂', 5: '😄' };
  return emojis[mood] || '😐';
};

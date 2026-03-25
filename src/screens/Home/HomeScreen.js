import React from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import useThemeStore from '../../store/useThemeStore';
import useUserStore from '../../store/useUserStore';
import useWaterStore from '../../store/useWaterStore';
import useSleepStore from '../../store/useSleepStore';
import useMoodStore from '../../store/useMoodStore';
import StreakCard from '../../components/cards/StreakCard';
import { getGreeting, getMoodEmoji } from '../../utils/helpers';
import { Spacing, FontSize, FontWeight, BorderRadius, FeatureColors } from '../../constants';

function StatCard({ label, value, unit, color, emoji }) {
  const { colors } = useThemeStore();
  return (
    <View style={[cardStyles.card, { backgroundColor: colors.surfaceContainerLow }]}>
      <View style={[cardStyles.iconDot, { backgroundColor: color + '20' }]}>
        <Text style={cardStyles.emoji}>{emoji}</Text>
      </View>
      <Text style={[cardStyles.value, { color: colors.text }]}>
        {value} <Text style={[cardStyles.unit, { color: colors.textSecondary }]}>{unit}</Text>
      </Text>
      <Text style={[cardStyles.label, { color: colors.textSecondary }]}>{label}</Text>
    </View>
  );
}

const cardStyles = StyleSheet.create({
  card: { flex: 1, borderRadius: 24, padding: 16, margin: 6, minHeight: 100 },
  iconDot: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  emoji: { fontSize: 18 },
  value: { fontSize: 20, fontWeight: '700' },
  unit: { fontSize: 12, fontWeight: '400' },
  label: { fontSize: 12, marginTop: 2 },
});

const QUICK_ACTIONS = [
  { label: 'Log Water',  emoji: '💧', screen: 'Water',     color: FeatureColors.water,     tab: true },
  { label: 'Log Sleep',  emoji: '🌙', screen: 'Sleep',     color: FeatureColors.sleep,     tab: true },
  { label: 'Workout',    emoji: '💪', screen: 'Workout',   color: FeatureColors.workout,   tab: true },
  { label: 'Nutrition',  emoji: '🥗', screen: 'Nutrition', color: FeatureColors.nutrition, tab: false },
  { label: 'Mood',       emoji: '😊', screen: 'Mood',      color: FeatureColors.mood,      tab: false },
  { label: 'BMI',        emoji: '⚖️', screen: 'BMI',       color: FeatureColors.bmi,       tab: false },
  { label: 'Dashboard',  emoji: '📊', screen: 'Dashboard', color: '#607D8B',               tab: true },
];

export default function HomeScreen({ navigation }) {
  const { colors } = useThemeStore();
  const { profile, goals } = useUserStore();
  const { todayTotal } = useWaterStore();
  const { lastSleep } = useSleepStore();
  const { todayMood } = useMoodStore();

  const waterGlasses = Math.round(todayTotal / 250);
  const s = styles(colors);

  return (
    <SafeAreaView style={s.container}>
      <ScrollView contentContainerStyle={s.scroll}>
        <Text style={s.greeting}>{getGreeting()}, {profile?.name?.split(' ')[0]} 👋</Text>
        <Text style={s.date}>{new Date().toDateString()}</Text>

        {/* Summary Stats */}
        <Text style={s.sectionTitle}>Today's Summary</Text>
        <View style={s.row}>
          <StatCard label="Water" value={waterGlasses} unit={`/ ${goals.water} glasses`} color={FeatureColors.water} emoji="💧" />
          <StatCard label="Sleep" value={lastSleep?.duration || 0} unit="hrs" color={FeatureColors.sleep} emoji="🌙" />
        </View>
        <View style={s.row}>
          <StatCard label="Mood" value={todayMood ? getMoodEmoji(todayMood.mood) : '—'} unit="" color={FeatureColors.mood} emoji="😊" />
          <StatCard label="Calorie Goal" value={goals.calories} unit="kcal" color={FeatureColors.nutrition} emoji="🥗" />
        </View>

        {/* Streaks */}
        <Text style={s.sectionTitle}>Streaks</Text>
        <StreakCard />

        {/* Quick Actions */}
        <Text style={s.sectionTitle}>Quick Actions</Text>
        <View style={s.actionsGrid}>
          {QUICK_ACTIONS.map((item) => (
            <TouchableOpacity
              key={item.label}
              style={[s.actionBtn, { backgroundColor: item.color + '18', borderColor: item.color }]}
              onPress={() => navigation.navigate(item.screen)}
            >
              <Text style={s.actionEmoji}>{item.emoji}</Text>
              <Text style={[s.actionLabel, { color: colors.text }]}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = (colors) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    scroll: { padding: Spacing.base, paddingBottom: 100 },
    greeting: { fontSize: FontSize['2xl'], fontWeight: FontWeight.extrabold, color: colors.text, marginBottom: 2 },
    date: { fontSize: FontSize.sm, color: colors.textSecondary, marginBottom: Spacing.lg },
    sectionTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.semibold, color: colors.text, marginVertical: Spacing.sm },
    row: { flexDirection: 'row', flexWrap: 'wrap' },
    actionsGrid: { flexDirection: 'row', flexWrap: 'wrap' },
    actionBtn: { width: '30%', margin: '1.5%', borderRadius: BorderRadius.xl, backgroundColor: colors.surfaceContainerLow, padding: Spacing.sm, alignItems: 'center' },
    actionEmoji: { fontSize: 24, marginBottom: 4 },
    actionLabel: { fontSize: FontSize.xs, textAlign: 'center', fontWeight: FontWeight.medium },
  });

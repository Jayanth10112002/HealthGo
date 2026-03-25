import React from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import useThemeStore from '../../store/useThemeStore';
import useWaterStore from '../../store/useWaterStore';
import useSleepStore from '../../store/useSleepStore';
import useWorkoutStore from '../../store/useWorkoutStore';
import useNutritionStore from '../../store/useNutritionStore';
import useMoodStore from '../../store/useMoodStore';
import useBMIStore from '../../store/useBMIStore';
import useUserStore from '../../store/useUserStore';
import { getMoodLabel } from '../../utils/helpers';
import { Spacing, FontSize, FontWeight, BorderRadius } from '../../constants';

function MetricRow({ label, value, max, unit, colors }) {
  const progress = max ? Math.min(value / max, 1) : 0;
  return (
    <View style={{ marginBottom: Spacing.base }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
        <Text style={{ color: colors.text, fontWeight: FontWeight.medium, fontSize: FontSize.sm }}>{label}</Text>
        <Text style={{ color: colors.textSecondary, fontSize: FontSize.sm }}>{value} {unit}{max ? ` / ${max} ${unit}` : ''}</Text>
      </View>
      <View style={{ height: 6, backgroundColor: colors.surfaceContainerHighest, borderRadius: 6 }}>
        <View style={{ height: 6, width: `${progress * 100}%`, backgroundColor: colors.primary, borderRadius: 6 }} />
      </View>
    </View>
  );
}

export default function DashboardScreen() {
  const { colors } = useThemeStore();
  const { todayTotal } = useWaterStore();
  const { lastSleep } = useSleepStore();
  const { logs: workoutLogs } = useWorkoutStore();
  const { todayTotals } = useNutritionStore();
  const { todayMood } = useMoodStore();
  const { latest: latestBMI } = useBMIStore();
  const { goals } = useUserStore();

  const weekWorkouts = workoutLogs.filter((l) => {
    const diff = (new Date() - new Date(l.date)) / (1000 * 60 * 60 * 24);
    return diff <= 7;
  }).length;

  const stats = [
    { label: 'BMI', value: latestBMI?.bmi || '—', sub: latestBMI?.category || 'Not recorded' },
    { label: 'Mood Today', value: todayMood ? getMoodLabel(todayMood.mood) : '—', sub: todayMood ? `${todayMood.mood}/5` : 'Not logged' },
    { label: 'Protein', value: `${todayTotals.protein}g`, sub: 'today' },
    { label: 'This Week', value: weekWorkouts, sub: 'workouts' },
  ];

  return (
    <SafeAreaView style={[s.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[s.title, { color: colors.text }]}>Dashboard</Text>

        <Text style={[s.sectionTitle, { color: colors.text }]}>Today's Progress</Text>
        <View style={[s.card, { backgroundColor: colors.card }]}>
          <MetricRow label="Water" value={Math.round(todayTotal / 250)} max={goals.water} unit="glasses" colors={colors} />
          <MetricRow label="Sleep" value={lastSleep?.duration || 0} max={goals.sleep} unit="hrs" colors={colors} />
          <MetricRow label="Calories" value={todayTotals.calories} max={goals.calories} unit="kcal" colors={colors} />
          <MetricRow label="Workouts this week" value={weekWorkouts} max={goals.workouts} unit="" colors={colors} />
        </View>

        <Text style={[s.sectionTitle, { color: colors.text }]}>Stats</Text>
        <View style={s.statsRow}>
          {stats.map((stat) => (
            <View key={stat.label} style={[s.statCard, { backgroundColor: colors.surfaceContainerLow }]}>
              <Text style={[s.statValue, { color: colors.primary }]}>{stat.value}</Text>
              <Text style={[s.statLabel, { color: colors.text }]}>{stat.label}</Text>
              <Text style={[s.statSub, { color: colors.textSecondary }]}>{stat.sub}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: Spacing.base, paddingBottom: 100 },
  title: { fontSize: FontSize['2xl'], fontWeight: FontWeight.extrabold, marginBottom: Spacing.lg },
  sectionTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.semibold, marginBottom: Spacing.sm },
  card: { borderRadius: BorderRadius['2xl'], padding: Spacing.xl, marginBottom: Spacing.lg },
  statsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  statCard: { flex: 1, minWidth: '45%', borderRadius: BorderRadius.xl, padding: Spacing.base, alignItems: 'center' },
  statValue: { fontSize: FontSize.xl, fontWeight: FontWeight.bold },
  statLabel: { fontSize: FontSize.sm, fontWeight: FontWeight.medium, marginTop: 2 },
  statSub: { fontSize: FontSize.xs, marginTop: 2 },
});

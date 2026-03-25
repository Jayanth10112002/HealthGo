import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import useStreakStore from '../../store/useStreakStore';
import useThemeStore from '../../store/useThemeStore';
import { Spacing, FontSize, FontWeight, BorderRadius, FeatureColors } from '../../constants';

const STREAK_META = {
  water:    { label: 'Water',    emoji: '💧', color: FeatureColors.water },
  sleep:    { label: 'Sleep',    emoji: '🌙', color: FeatureColors.sleep },
  workout:  { label: 'Workout',  emoji: '💪', color: FeatureColors.workout },
  nutrition:{ label: 'Nutrition',emoji: '🥗', color: FeatureColors.nutrition },
  mood:     { label: 'Mood',     emoji: '😊', color: FeatureColors.mood },
};

export default function StreakCard() {
  const { colors } = useThemeStore();
  const { streaks } = useStreakStore();
  const s = styles(colors);

  return (
    <View style={[s.container, { backgroundColor: colors.surfaceContainerLow }]}>
      <Text style={[s.title, { color: colors.text }]}>Streaks</Text>
      <View style={s.row}>
        {Object.entries(streaks).map(([key, streak]) => {
          const meta = STREAK_META[key];
          if (!meta) return null;
          return (
            <View key={key} style={[s.item, { backgroundColor: streak.current > 0 ? colors.surfaceContainerHighest : colors.surfaceContainer }]}>
              <Text style={s.emoji}>{meta.emoji}</Text>
              <Text style={[s.count, { color: streak.current > 0 ? colors.primary : colors.textSecondary }]}>
                {streak.current}
              </Text>
              <Text style={[s.label, { color: colors.textSecondary }]}>{meta.label}</Text>
              {streak.best > 0 && (
                <Text style={[s.best, { color: colors.textSecondary }]}>best {streak.best}</Text>
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = (colors) =>
  StyleSheet.create({
    container: { borderRadius: BorderRadius['2xl'], padding: Spacing.lg, marginBottom: Spacing.lg },
    title: { fontSize: FontSize.lg, fontWeight: FontWeight.semibold, marginBottom: Spacing.sm },
    row: { flexDirection: 'row', justifyContent: 'space-between' },
    item: { flex: 1, alignItems: 'center', borderRadius: BorderRadius.xl, padding: Spacing.sm, marginHorizontal: 3 },
    emoji: { fontSize: 18 },
    count: { fontSize: FontSize.xl, fontWeight: FontWeight.bold },
    label: { fontSize: FontSize.xs, textAlign: 'center' },
    best: { fontSize: 9, marginTop: 1 },
  });

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import useSleepStore from '../../store/useSleepStore';
import useThemeStore from '../../store/useThemeStore';
import { formatDate } from '../../utils/helpers';
import { Spacing, FontSize, FontWeight, BorderRadius } from '../../constants';

const QUALITY_LABELS = { 1: 'Poor', 2: 'Fair', 3: 'Good', 4: 'Great', 5: 'Excellent' };

export default function SleepScreen() {
  const { colors } = useThemeStore();
  const { logs, addSleep, lastSleep } = useSleepStore();
  const [quality, setQuality] = useState(3);

  const handleLogSleep = () => {
    const now = new Date();
    const bedtime = new Date(now.getTime() - 8 * 60 * 60 * 1000).toISOString();
    addSleep({ bedtime, wakeTime: now.toISOString(), quality });
  };

  return (
    <SafeAreaView style={[s.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[s.title, { color: colors.text }]}>Sleep Tracker</Text>

        {/* Last Sleep Summary */}
        {lastSleep && (
          <View style={[s.summaryCard, { backgroundColor: colors.surfaceContainerLow }]}>
            <Text style={[s.summaryLabel, { color: colors.primary }]}>Last Night</Text>
            <Text style={[s.summaryValue, { color: colors.text }]}>{lastSleep.duration}<Text style={[s.summaryUnit, { color: colors.textSecondary }]}> hrs</Text></Text>
            <Text style={[s.summaryDate, { color: colors.textSecondary }]}>{formatDate(lastSleep.date, 'MMM dd, yyyy')}</Text>
          </View>
        )}

        {/* Log Sleep */}
        <View style={[s.logCard, { backgroundColor: colors.card }]}>
          <Text style={[s.logTitle, { color: colors.text }]}>Log Sleep Quality</Text>
          <View style={s.ratingRow}>
            {[1, 2, 3, 4, 5].map((q) => (
              <TouchableOpacity
                key={q}
                style={[s.ratingBtn, { backgroundColor: quality === q ? colors.primary : colors.surfaceContainerHighest }]}
                onPress={() => setQuality(q)}
              >
                <Text style={[s.ratingText, { color: quality === q ? colors.onPrimary : colors.textSecondary }]}>{q}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={[s.hint, { color: colors.textSecondary }]}>Selected: {QUALITY_LABELS[quality]}</Text>
          <TouchableOpacity style={[s.button, { backgroundColor: colors.primary }]} onPress={handleLogSleep}>
            <Text style={[s.buttonText, { color: colors.onPrimary }]}>Log Sleep</Text>
          </TouchableOpacity>
        </View>

        {/* History */}
        <Text style={[s.sectionTitle, { color: colors.text }]}>Sleep History</Text>
        {logs.length === 0 && <Text style={[s.empty, { color: colors.textSecondary }]}>No sleep logs yet.</Text>}
        {logs.slice(0, 7).map((log) => (
          <View key={log.id} style={[s.historyItem, { backgroundColor: colors.surfaceContainerLow }]}>
            <View style={[s.historyIcon, { backgroundColor: colors.surfaceContainerHighest }]}>
              <Text style={{ fontSize: 20 }}>🌙</Text>
            </View>
            <View style={s.historyInfo}>
              <Text style={[s.historyDate, { color: colors.textSecondary }]}>{formatDate(log.date, 'EEE, MMM dd')}</Text>
              <Text style={[s.historyDuration, { color: colors.text }]}>{log.duration} hrs</Text>
            </View>
            <View style={[s.qualityBadge, { backgroundColor: colors.surfaceContainerHighest }]}>
              <Text style={[s.qualityText, { color: colors.primary }]}>{QUALITY_LABELS[log.quality]}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: Spacing.base, paddingBottom: 100 },
  title: { fontSize: FontSize['2xl'], fontWeight: FontWeight.extrabold, marginBottom: Spacing.lg },

  summaryCard: { borderRadius: BorderRadius['2xl'], padding: Spacing.xl, marginBottom: Spacing.lg, alignItems: 'center' },
  summaryLabel: { fontSize: FontSize.xs, fontWeight: FontWeight.semibold, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 },
  summaryValue: { fontSize: FontSize['5xl'], fontWeight: FontWeight.extrabold },
  summaryUnit: { fontSize: FontSize.xl, fontWeight: FontWeight.regular },
  summaryDate: { fontSize: FontSize.sm, marginTop: 4 },

  logCard: { borderRadius: BorderRadius['2xl'], padding: Spacing.xl, marginBottom: Spacing.lg },
  logTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.semibold, marginBottom: Spacing.base },
  ratingRow: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.sm },
  ratingBtn: { flex: 1, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  ratingText: { fontWeight: FontWeight.bold, fontSize: FontSize.base },
  hint: { fontSize: FontSize.xs, marginBottom: Spacing.base },
  button: { borderRadius: BorderRadius.full, padding: Spacing.base, alignItems: 'center' },
  buttonText: { fontWeight: FontWeight.bold, fontSize: FontSize.base },

  sectionTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.semibold, marginBottom: Spacing.sm },
  historyItem: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, borderRadius: BorderRadius.xl, padding: Spacing.base, marginBottom: Spacing.sm },
  historyIcon: { width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  historyInfo: { flex: 1 },
  historyDate: { fontSize: FontSize.sm },
  historyDuration: { fontSize: FontSize.lg, fontWeight: FontWeight.semibold, marginTop: 2 },
  qualityBadge: { paddingHorizontal: Spacing.sm, paddingVertical: 6, borderRadius: BorderRadius.full },
  qualityText: { fontSize: FontSize.xs, fontWeight: FontWeight.semibold },
  empty: { textAlign: 'center', marginTop: Spacing.lg },
});

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import useWaterStore from '../../store/useWaterStore';
import useUserStore from '../../store/useUserStore';
import useThemeStore from '../../store/useThemeStore';
import { getTodayKey, formatTime } from '../../utils/helpers';
import { Spacing, FontSize, FontWeight, BorderRadius } from '../../constants';

const QUICK_AMOUNTS = [150, 250, 350, 500];
const RING_SIZE = 180;
const RING_RADIUS = 76;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function WaterScreen() {
  const { colors } = useThemeStore();
  const { todayTotal, logs, addWater, removeWater } = useWaterStore();
  const { goals } = useUserStore();

  const goalMl = goals.water * 250;
  const progress = Math.min(todayTotal / goalMl, 1);
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);
  const todayLogs = logs.filter((l) => l.timestamp.startsWith(getTodayKey()));

  return (
    <SafeAreaView style={[s.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[s.title, { color: colors.text }]}>Water Tracker</Text>

        {/* SVG Progress Ring */}
        <View style={s.ringContainer}>
          <Svg width={RING_SIZE} height={RING_SIZE} style={{ transform: [{ rotate: '-90deg' }] }}>
            <Circle cx={RING_SIZE / 2} cy={RING_SIZE / 2} r={RING_RADIUS}
              stroke={colors.surfaceContainerHighest} strokeWidth={8} fill="transparent" />
            <Circle cx={RING_SIZE / 2} cy={RING_SIZE / 2} r={RING_RADIUS}
              stroke={colors.primary} strokeWidth={10} fill="transparent"
              strokeDasharray={RING_CIRCUMFERENCE} strokeDashoffset={strokeDashoffset}
              strokeLinecap="round" />
          </Svg>
          <View style={s.ringCenter}>
            <Text style={[s.ringValue, { color: colors.text }]}>{Math.round(todayTotal)}</Text>
            <Text style={[s.ringUnit, { color: colors.textSecondary }]}>of {goalMl} ml</Text>
            <Text style={[s.ringPct, { color: colors.primary }]}>{Math.round(progress * 100)}%</Text>
          </View>
        </View>

        {/* Quick Add */}
        <Text style={[s.sectionTitle, { color: colors.text }]}>Quick Add</Text>
        <View style={s.row}>
          {QUICK_AMOUNTS.map((ml) => (
            <TouchableOpacity key={ml} style={[s.addBtn, { backgroundColor: colors.surfaceContainerLow }]} onPress={() => addWater(ml)}>
              <Text style={[s.addBtnText, { color: colors.primary }]}>+{ml} ml</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Today's Log */}
        <Text style={[s.sectionTitle, { color: colors.text }]}>Today's Log</Text>
        {todayLogs.length === 0 && (
          <Text style={[s.empty, { color: colors.textSecondary }]}>No entries yet. Start drinking!</Text>
        )}
        {todayLogs.map((log) => (
          <View key={log.id} style={[s.logItem, { backgroundColor: colors.surfaceContainerLow }]}>
            <View style={[s.logDot, { backgroundColor: colors.surfaceContainerHighest }]}>
              <Text style={{ fontSize: 16 }}>💧</Text>
            </View>
            <View style={s.logInfo}>
              <Text style={[s.logAmount, { color: colors.text }]}>{log.amount} ml</Text>
              <Text style={[s.logTime, { color: colors.textSecondary }]}>{formatTime(log.timestamp)}</Text>
            </View>
            <TouchableOpacity onPress={() => removeWater(log.id)} style={[s.removeBtn, { backgroundColor: colors.surfaceContainerHighest }]}>
              <Text style={{ color: colors.error, fontSize: 14, fontWeight: '700' }}>✕</Text>
            </TouchableOpacity>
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

  ringContainer: { alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.xl },
  ringCenter: { position: 'absolute', alignItems: 'center' },
  ringValue: { fontSize: FontSize['4xl'], fontWeight: FontWeight.extrabold },
  ringUnit: { fontSize: FontSize.xs, marginTop: 2 },
  ringPct: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, marginTop: 4 },

  sectionTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.semibold, marginBottom: Spacing.sm },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginBottom: Spacing.lg },
  addBtn: { paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, borderRadius: BorderRadius.full },
  addBtnText: { fontWeight: FontWeight.semibold, fontSize: FontSize.sm },

  logItem: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, borderRadius: BorderRadius.xl, padding: Spacing.base, marginBottom: Spacing.sm },
  logDot: { width: 40, height: 40, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  logInfo: { flex: 1 },
  logAmount: { fontSize: FontSize.base, fontWeight: FontWeight.semibold },
  logTime: { fontSize: FontSize.sm, marginTop: 2 },
  removeBtn: { width: 32, height: 32, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  empty: { textAlign: 'center', marginTop: Spacing.lg, fontSize: FontSize.base },
});

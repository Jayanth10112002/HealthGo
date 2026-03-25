import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView, TextInput } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import useWorkoutStore from '../../store/useWorkoutStore';
import useThemeStore from '../../store/useThemeStore';
import { formatDate } from '../../utils/helpers';
import { Spacing, FontSize, FontWeight, BorderRadius } from '../../constants';

const WORKOUT_TYPES = ['Strength', 'Cardio', 'Flexibility', 'HIIT', 'Sports'];
const RING_SIZE = 144;
const RING_RADIUS = 60;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function RestTimerRing({ colors }) {
  const progress = 0.73;
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);
  return (
    <View style={[s_ring.card, { backgroundColor: colors.surfaceContainerLow }]}>
      <Text style={[s_ring.label, { color: colors.primary }]}>Rest Timer</Text>
      <View style={s_ring.ringWrapper}>
        <Svg width={RING_SIZE} height={RING_SIZE} style={{ transform: [{ rotate: '-90deg' }] }}>
          <Circle cx={RING_SIZE / 2} cy={RING_SIZE / 2} r={RING_RADIUS}
            stroke={colors.surfaceContainerHighest} strokeWidth={6} fill="transparent" />
          <Circle cx={RING_SIZE / 2} cy={RING_SIZE / 2} r={RING_RADIUS}
            stroke={colors.primary} strokeWidth={8} fill="transparent"
            strokeDasharray={RING_CIRCUMFERENCE} strokeDashoffset={strokeDashoffset}
            strokeLinecap="round" />
        </Svg>
        <View style={s_ring.center}>
          <Text style={[s_ring.time, { color: colors.text }]}>0:45</Text>
          <Text style={[s_ring.timeSub, { color: colors.textSecondary }]}>Remaining</Text>
        </View>
      </View>
      <View style={s_ring.controls}>
        <TouchableOpacity style={[s_ring.ctrlBtn, { backgroundColor: colors.surfaceContainerHighest }]}>
          <Text style={[s_ring.ctrlText, { color: colors.primary }]}>-10</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[s_ring.skipBtn, { backgroundColor: colors.primary }]}>
          <Text style={[s_ring.skipText, { color: colors.onPrimary }]}>Skip</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[s_ring.ctrlBtn, { backgroundColor: colors.surfaceContainerHighest }]}>
          <Text style={[s_ring.ctrlText, { color: colors.primary }]}>+30</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s_ring = StyleSheet.create({
  card: { borderRadius: BorderRadius['2xl'], padding: Spacing.lg, alignItems: 'center', marginBottom: Spacing.lg },
  label: { fontSize: FontSize.xs, fontWeight: FontWeight.semibold, letterSpacing: 2, textTransform: 'uppercase', marginBottom: Spacing.base },
  ringWrapper: { width: RING_SIZE, height: RING_SIZE, justifyContent: 'center', alignItems: 'center', marginBottom: Spacing.base },
  center: { position: 'absolute', alignItems: 'center' },
  time: { fontSize: FontSize['3xl'], fontWeight: FontWeight.extrabold },
  timeSub: { fontSize: FontSize.xs },
  controls: { flexDirection: 'row', gap: Spacing.base, alignItems: 'center' },
  ctrlBtn: { paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, borderRadius: BorderRadius.full },
  ctrlText: { fontWeight: FontWeight.bold, fontSize: FontSize.sm },
  skipBtn: { paddingHorizontal: Spacing.xl, paddingVertical: Spacing.sm, borderRadius: BorderRadius.full },
  skipText: { fontWeight: FontWeight.bold, fontSize: FontSize.base },
});

function ExerciseLogCard({ exercise, index, colors }) {
  const [sets, setSets] = useState([{ kg: '', reps: '' }]);
  const addSet = () => setSets([...sets, { kg: '', reps: '' }]);

  return (
    <View style={[s_ex.card, { backgroundColor: colors.surfaceContainerLow }]}>
      <View style={s_ex.header}>
        <View style={s_ex.headerLeft}>
          <View style={[s_ex.indexBadge, { backgroundColor: colors.surfaceContainerHighest }]}>
            <Text style={[s_ex.indexText, { color: colors.primary }]}>{index + 1}</Text>
          </View>
          <View>
            <Text style={[s_ex.name, { color: colors.text }]}>{exercise.name}</Text>
            <Text style={[s_ex.meta, { color: colors.textSecondary }]}>{exercise.sets} sets x {exercise.reps} reps</Text>
          </View>
        </View>
        <View style={[s_ex.doneBadge, { backgroundColor: colors.surfaceContainerHighest }]}>
          <Text style={{ fontSize: 16 }}>○</Text>
        </View>
      </View>
      <View style={s_ex.setsContainer}>
        {sets.map((set, i) => (
          <View key={i} style={[s_ex.setRow, { backgroundColor: colors.card }]}>
            <View style={[s_ex.setNum, { backgroundColor: colors.surfaceContainerHighest }]}>
              <Text style={[s_ex.setNumText, { color: colors.primary }]}>{i + 1}</Text>
            </View>
            <TextInput
              style={[s_ex.input, { color: colors.text }]}
              placeholder="kg" placeholderTextColor={colors.textSecondary}
              keyboardType="numeric" value={set.kg}
              onChangeText={(v) => { const n = [...sets]; n[i].kg = v; setSets(n); }}
            />
            <TextInput
              style={[s_ex.input, { color: colors.text }]}
              placeholder="reps" placeholderTextColor={colors.textSecondary}
              keyboardType="numeric" value={set.reps}
              onChangeText={(v) => { const n = [...sets]; n[i].reps = v; setSets(n); }}
            />
            <TouchableOpacity style={[s_ex.logBtn, { backgroundColor: colors.primary }]}>
              <Text style={[s_ex.logBtnText, { color: colors.onPrimary }]}>Log</Text>
            </TouchableOpacity>
          </View>
        ))}
        <TouchableOpacity style={s_ex.addSet} onPress={addSet}>
          <Text style={[s_ex.addSetText, { color: colors.primary }]}>+ Add Set</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s_ex = StyleSheet.create({
  card: { borderRadius: BorderRadius['2xl'], padding: Spacing.lg, marginBottom: Spacing.lg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.base },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, flex: 1 },
  indexBadge: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  indexText: { fontWeight: FontWeight.bold, fontSize: FontSize.sm },
  name: { fontSize: FontSize.base, fontWeight: FontWeight.bold },
  meta: { fontSize: FontSize.xs, marginTop: 2 },
  doneBadge: { width: 36, height: 36, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  setsContainer: { gap: Spacing.sm },
  setRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, borderRadius: 16, padding: Spacing.sm },
  setNum: { width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  setNumText: { fontSize: FontSize.xs, fontWeight: FontWeight.bold },
  input: { flex: 1, fontSize: FontSize.sm, paddingVertical: 4 },
  logBtn: { paddingHorizontal: Spacing.base, paddingVertical: 6, borderRadius: 10 },
  logBtnText: { fontSize: FontSize.xs, fontWeight: FontWeight.bold, textTransform: 'uppercase', letterSpacing: 0.5 },
  addSet: { alignItems: 'center', paddingVertical: Spacing.sm },
  addSetText: { fontWeight: FontWeight.bold, fontSize: FontSize.sm },
});

export default function WorkoutScreen() {
  const { colors } = useThemeStore();
  const { logs, activeWorkout, startWorkout, addExercise, finishWorkout } = useWorkoutStore();
  const [workoutName, setWorkoutName] = useState('');
  const [selectedType, setSelectedType] = useState('Strength');
  const [exName, setExName] = useState('');
  const [exSets, setExSets] = useState('3');
  const [exReps, setExReps] = useState('10');

  return (
    <SafeAreaView style={[s.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>

        {!activeWorkout ? (
          <>
            {/* Hero: Start Workout */}
            <View style={[s.heroCard, { backgroundColor: colors.card }]}>
              <Text style={[s.heroLabel, { color: colors.primary }]}>New Routine</Text>
              <Text style={[s.heroTitle, { color: colors.text }]}>Start a Workout</Text>

              <TextInput
                style={[s.nameInput, { backgroundColor: colors.surfaceContainerLow, color: colors.text }]}
                value={workoutName}
                onChangeText={setWorkoutName}
                placeholder="Workout name (e.g. Upper Body)"
                placeholderTextColor={colors.textSecondary}
              />

              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.typeScroll}>
                <View style={s.typeRow}>
                  {WORKOUT_TYPES.map((t) => (
                    <TouchableOpacity
                      key={t}
                      style={[s.typeChip, { backgroundColor: selectedType === t ? colors.primary : colors.surfaceContainerHighest }]}
                      onPress={() => setSelectedType(t)}
                    >
                      <Text style={[s.typeText, { color: selectedType === t ? colors.onPrimary : colors.textSecondary }]}>{t}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>

              <TouchableOpacity
                style={[s.ctaBtn, { backgroundColor: colors.primary }]}
                onPress={() => workoutName && startWorkout(workoutName, selectedType)}
              >
                <Text style={[s.ctaBtnText, { color: colors.onPrimary }]}>Start Workout</Text>
              </TouchableOpacity>
            </View>

            {/* Recent Workouts */}
            <View style={s.sectionHeader}>
              <Text style={[s.sectionTitle, { color: colors.text }]}>Recent Workouts</Text>
              <Text style={[s.sectionCount, { color: colors.primary }]}>{logs.length} total</Text>
            </View>

            {logs.length === 0 && (
              <Text style={[s.empty, { color: colors.textSecondary }]}>No workouts yet. Get moving!</Text>
            )}

            {logs.slice(0, 5).map((log) => (
              <View key={log.id} style={[s.historyCard, { backgroundColor: colors.surfaceContainerLow }]}>
                <View style={[s.historyIcon, { backgroundColor: colors.surfaceContainerHighest }]}>
                  <Text style={{ fontSize: 20 }}>💪</Text>
                </View>
                <View style={s.historyInfo}>
                  <Text style={[s.historyName, { color: colors.text }]}>{log.name}</Text>
                  <Text style={[s.historyMeta, { color: colors.textSecondary }]}>{log.type} · {log.duration} min · {log.caloriesBurned} kcal</Text>
                  <Text style={[s.historyDate, { color: colors.textSecondary }]}>{formatDate(log.date, 'EEE, MMM dd')}</Text>
                </View>
              </View>
            ))}
          </>
        ) : (
          <>
            {/* Active Workout Hero */}
            <View style={[s.heroCard, { backgroundColor: colors.card }]}>
              <Text style={[s.heroLabel, { color: colors.primary }]}>Current Routine</Text>
              <Text style={[s.heroTitle, { color: colors.text }]}>{activeWorkout.name}</Text>
              <View style={s.heroStats}>
                <View style={s.heroStat}>
                  <Text style={[s.heroStatIcon]}>⏱</Text>
                  <Text style={[s.heroStatText, { color: colors.textSecondary }]}>{activeWorkout.type}</Text>
                </View>
                <View style={s.heroStat}>
                  <Text style={s.heroStatIcon}>💪</Text>
                  <Text style={[s.heroStatText, { color: colors.textSecondary }]}>{activeWorkout.exercises.length} exercises</Text>
                </View>
              </View>

              {/* Add Exercise Inline */}
              <TextInput
                style={[s.nameInput, { backgroundColor: colors.surfaceContainerLow, color: colors.text }]}
                value={exName} onChangeText={setExName}
                placeholder="Exercise name" placeholderTextColor={colors.textSecondary}
              />
              <View style={s.setRow}>
                <TextInput
                  style={[s.setInput, { backgroundColor: colors.surfaceContainerLow, color: colors.text }]}
                  value={exSets} onChangeText={setExSets} placeholder="Sets"
                  keyboardType="numeric" placeholderTextColor={colors.textSecondary}
                />
                <TextInput
                  style={[s.setInput, { backgroundColor: colors.surfaceContainerLow, color: colors.text }]}
                  value={exReps} onChangeText={setExReps} placeholder="Reps"
                  keyboardType="numeric" placeholderTextColor={colors.textSecondary}
                />
              </View>
              <TouchableOpacity
                style={[s.addExBtn, { backgroundColor: colors.surfaceContainerHighest }]}
                onPress={() => { if (exName) { addExercise({ name: exName, sets: parseInt(exSets), reps: parseInt(exReps), weight: 0 }); setExName(''); } }}
              >
                <Text style={[s.addExBtnText, { color: colors.primary }]}>+ Add Exercise</Text>
              </TouchableOpacity>
            </View>

            {/* Rest Timer */}
            <RestTimerRing colors={colors} />

            {/* Exercise Cards */}
            {activeWorkout.exercises.length > 0 && (
              <>
                <View style={s.sectionHeader}>
                  <Text style={[s.sectionTitle, { color: colors.text }]}>Exercises</Text>
                  <Text style={[s.sectionCount, { color: colors.primary }]}>{activeWorkout.exercises.length} logged</Text>
                </View>
                {activeWorkout.exercises.map((ex, i) => (
                  <ExerciseLogCard key={i} exercise={ex} index={i} colors={colors} />
                ))}
              </>
            )}

            {/* Finish */}
            <TouchableOpacity
              style={[s.ctaBtn, { backgroundColor: colors.primary, marginTop: Spacing.sm }]}
              onPress={() => finishWorkout(Math.floor(Math.random() * 200 + 100))}
            >
              <Text style={[s.ctaBtnText, { color: colors.onPrimary }]}>Finish Workout</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: Spacing.base, paddingBottom: 100 },

  heroCard: { borderRadius: BorderRadius['2xl'], padding: Spacing.xl, marginBottom: Spacing.lg },
  heroLabel: { fontSize: FontSize.xs, fontWeight: FontWeight.semibold, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 },
  heroTitle: { fontSize: FontSize['3xl'], fontWeight: FontWeight.extrabold, marginBottom: Spacing.base, lineHeight: 36 },
  heroStats: { flexDirection: 'row', gap: Spacing.lg, marginBottom: Spacing.base },
  heroStat: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  heroStatIcon: { fontSize: 16 },
  heroStatText: { fontSize: FontSize.sm },

  nameInput: { borderRadius: 16, paddingHorizontal: Spacing.base, paddingVertical: Spacing.sm, fontSize: FontSize.base, marginBottom: Spacing.sm },
  typeScroll: { marginBottom: Spacing.base },
  typeRow: { flexDirection: 'row', gap: Spacing.sm },
  typeChip: { paddingHorizontal: Spacing.base, paddingVertical: 8, borderRadius: BorderRadius.full },
  typeText: { fontSize: FontSize.sm, fontWeight: FontWeight.semibold },

  ctaBtn: { borderRadius: BorderRadius.full, paddingVertical: Spacing.base, paddingHorizontal: Spacing.xl, alignItems: 'center', marginTop: Spacing.sm },
  ctaBtnText: { fontWeight: FontWeight.bold, fontSize: FontSize.base },

  addExBtn: { borderRadius: BorderRadius.full, paddingVertical: Spacing.sm, alignItems: 'center', marginTop: Spacing.sm },
  addExBtnText: { fontWeight: FontWeight.bold, fontSize: FontSize.sm },

  setRow: { flexDirection: 'row', gap: Spacing.sm },
  setInput: { flex: 1, borderRadius: 16, paddingHorizontal: Spacing.base, paddingVertical: Spacing.sm, fontSize: FontSize.base, marginBottom: Spacing.sm },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.sm },
  sectionTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.bold },
  sectionCount: { fontSize: FontSize.sm, fontWeight: FontWeight.semibold },

  historyCard: { flexDirection: 'row', alignItems: 'center', gap: Spacing.base, borderRadius: BorderRadius.xl, padding: Spacing.base, marginBottom: Spacing.sm },
  historyIcon: { width: 48, height: 48, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  historyInfo: { flex: 1 },
  historyName: { fontSize: FontSize.base, fontWeight: FontWeight.semibold },
  historyMeta: { fontSize: FontSize.sm, marginTop: 2 },
  historyDate: { fontSize: FontSize.xs, marginTop: 2 },

  empty: { textAlign: 'center', marginTop: Spacing.lg },
});

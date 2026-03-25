import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView,
  SafeAreaView, TextInput,
} from 'react-native';
import useNutritionStore from '../../store/useNutritionStore';
import useUserStore from '../../store/useUserStore';
import useThemeStore from '../../store/useThemeStore';
import { getTodayKey, formatDate } from '../../utils/helpers';
import { Spacing, FontSize, FontWeight, BorderRadius } from '../../constants';

const MEAL_TYPES = ['breakfast', 'lunch', 'dinner', 'snack'];
const MEAL_ICONS = { breakfast: '🌅', lunch: '☀️', dinner: '🌙', snack: '🍎' };

function MacroBar({ label, value, max }) {
  const { colors } = useThemeStore();
  const pct = max ? Math.min(value / max, 1) : 0;
  return (
    <View style={{ flex: 1, alignItems: 'center' }}>
      <Text style={{ color: colors.textSecondary, fontSize: FontSize.xs, marginBottom: 4 }}>{label}</Text>
      <View style={{ height: 60, width: 14, backgroundColor: colors.surfaceContainerHighest, borderRadius: 7, justifyContent: 'flex-end', overflow: 'hidden' }}>
        <View style={{ width: 14, height: `${pct * 100}%`, backgroundColor: colors.primary, borderRadius: 7 }} />
      </View>
      <Text style={{ color: colors.text, fontSize: FontSize.xs, marginTop: 4, fontWeight: FontWeight.semibold }}>{value}g</Text>
    </View>
  );
}

export default function NutritionScreen() {
  const { colors } = useThemeStore();
  const { logs, todayTotals, addMeal } = useNutritionStore();
  const { goals } = useUserStore();

  const [mealName, setMealName] = useState('');
  const [mealType, setMealType] = useState('breakfast');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fats, setFats] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleAdd = () => {
    if (!mealName || !calories) return;
    addMeal({
      mealName,
      mealType,
      calories: parseInt(calories) || 0,
      protein: parseFloat(protein) || 0,
      carbs: parseFloat(carbs) || 0,
      fats: parseFloat(fats) || 0,
    });
    setMealName(''); setCalories(''); setProtein(''); setCarbs(''); setFats('');
    setShowForm(false);
  };

  const todayLogs = logs.filter((l) => l.date === getTodayKey());
  const calPct = Math.min(todayTotals.calories / goals.calories, 1);

  return (
    <SafeAreaView style={[s.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[s.title, { color: colors.text }]}>Nutrition</Text>

        {/* Calorie summary card */}
        <View style={[s.calorieCard, { backgroundColor: colors.card }]}>
          <View style={s.calorieInfo}>
            <Text style={[s.calorieLabel, { color: colors.primary }]}>Calories Today</Text>
            <Text style={[s.calorieValue, { color: colors.text }]}>
              {todayTotals.calories}<Text style={[s.calorieUnit, { color: colors.textSecondary }]}> kcal</Text>
            </Text>
            <View style={[s.calBar, { backgroundColor: colors.surfaceContainerHighest }]}>
              <View style={[s.calBarFill, { width: `${calPct * 100}%`, backgroundColor: colors.primary }]} />
            </View>
            <Text style={[s.calGoal, { color: colors.textSecondary }]}>Goal: {goals.calories} kcal · {Math.round(calPct * 100)}%</Text>
          </View>
          <View style={s.macroRow}>
            <MacroBar label="Protein" value={todayTotals.protein} max={150} />
            <MacroBar label="Carbs" value={todayTotals.carbs} max={250} />
            <MacroBar label="Fats" value={todayTotals.fats} max={65} />
          </View>
        </View>

        {/* Add Meal */}
        <TouchableOpacity style={[s.addToggle, { backgroundColor: colors.primary }]} onPress={() => setShowForm(!showForm)}>
          <Text style={[s.addToggleText, { color: colors.onPrimary }]}>{showForm ? 'Cancel' : '+ Log Meal'}</Text>
        </TouchableOpacity>

        {showForm && (
          <View style={[s.formCard, { backgroundColor: colors.card }]}>
            <Text style={[s.formTitle, { color: colors.text }]}>Add Meal</Text>

            <Text style={[s.fieldLabel, { color: colors.textSecondary }]}>Meal Type</Text>
            <View style={s.chipRow}>
              {MEAL_TYPES.map((t) => (
                <TouchableOpacity key={t} style={[s.chip, { backgroundColor: mealType === t ? colors.primary : colors.surfaceContainerHighest }]} onPress={() => setMealType(t)}>
                  <Text style={[s.chipText, { color: mealType === t ? colors.onPrimary : colors.textSecondary }]}>{MEAL_ICONS[t]} {t.charAt(0).toUpperCase() + t.slice(1)}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={[s.fieldLabel, { color: colors.textSecondary }]}>Meal Name *</Text>
            <TextInput style={[s.input, { color: colors.text, backgroundColor: colors.surfaceContainerLow }]} value={mealName} onChangeText={setMealName} placeholder="e.g. Oatmeal with berries" placeholderTextColor={colors.textSecondary} />

            <Text style={[s.fieldLabel, { color: colors.textSecondary }]}>Calories *</Text>
            <TextInput style={[s.input, { color: colors.text, backgroundColor: colors.surfaceContainerLow }]} value={calories} onChangeText={setCalories} keyboardType="numeric" placeholder="kcal" placeholderTextColor={colors.textSecondary} />

            <View style={s.macroInputRow}>
              {[['Protein (g)', protein, setProtein], ['Carbs (g)', carbs, setCarbs], ['Fats (g)', fats, setFats]].map(([label, val, setter]) => (
                <View key={label} style={{ flex: 1, marginRight: Spacing.xs }}>
                  <Text style={[s.fieldLabel, { color: colors.textSecondary }]}>{label}</Text>
                  <TextInput style={[s.inputSmall, { color: colors.text, backgroundColor: colors.surfaceContainerLow }]} value={val} onChangeText={setter} keyboardType="numeric" placeholder="0" placeholderTextColor={colors.textSecondary} />
                </View>
              ))}
            </View>

            <TouchableOpacity style={[s.submitBtn, { backgroundColor: colors.primary }]} onPress={handleAdd}>
              <Text style={[s.submitText, { color: colors.onPrimary }]}>Add Meal</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Today's meals */}
        <Text style={[s.sectionTitle, { color: colors.text }]}>Today's Meals</Text>
        {todayLogs.length === 0 && <Text style={[s.empty, { color: colors.textSecondary }]}>No meals logged yet.</Text>}
        {todayLogs.map((log) => (
          <View key={log.id} style={[s.mealItem, { backgroundColor: colors.surfaceContainerLow }]}>
            <View style={[s.mealIconBox, { backgroundColor: colors.surfaceContainerHighest }]}>
              <Text style={{ fontSize: 18 }}>{MEAL_ICONS[log.mealType]}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[s.mealName, { color: colors.text }]}>{log.mealName}</Text>
              <Text style={[s.mealMacros, { color: colors.textSecondary }]}>P: {log.protein}g · C: {log.carbs}g · F: {log.fats}g</Text>
            </View>
            <Text style={[s.mealCal, { color: colors.primary }]}>{log.calories} kcal</Text>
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
  calorieCard: { flexDirection: 'row', alignItems: 'center', borderRadius: BorderRadius['2xl'], padding: Spacing.lg, marginBottom: Spacing.lg, gap: Spacing.lg },
  calorieInfo: { flex: 1 },
  calorieLabel: { fontSize: FontSize.xs, fontWeight: FontWeight.semibold, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 4 },
  calorieValue: { fontSize: FontSize['2xl'], fontWeight: FontWeight.extrabold },
  calorieUnit: { fontSize: FontSize.base, fontWeight: '400' },
  calBar: { height: 6, borderRadius: 6, marginTop: Spacing.sm, overflow: 'hidden' },
  calBarFill: { height: 6, borderRadius: 6 },
  calGoal: { fontSize: FontSize.xs, marginTop: 4 },
  macroRow: { flexDirection: 'row', gap: Spacing.sm },
  addToggle: { borderRadius: BorderRadius.full, padding: Spacing.base, alignItems: 'center', marginBottom: Spacing.base },
  addToggleText: { fontWeight: FontWeight.bold, fontSize: FontSize.base },
  formCard: { borderRadius: BorderRadius['2xl'], padding: Spacing.lg, marginBottom: Spacing.lg },
  formTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.semibold, marginBottom: Spacing.base },
  fieldLabel: { fontSize: FontSize.sm, marginBottom: 4 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: Spacing.base },
  chip: { paddingHorizontal: Spacing.sm, paddingVertical: 6, borderRadius: BorderRadius.full },
  chipText: { fontSize: FontSize.xs, fontWeight: FontWeight.semibold },
  input: { borderRadius: 14, paddingHorizontal: Spacing.base, paddingVertical: Spacing.sm, fontSize: FontSize.base, marginBottom: Spacing.sm },
  inputSmall: { borderRadius: 14, paddingHorizontal: Spacing.sm, paddingVertical: Spacing.sm, fontSize: FontSize.sm },
  macroInputRow: { flexDirection: 'row', marginBottom: Spacing.base },
  submitBtn: { borderRadius: BorderRadius.full, padding: Spacing.base, alignItems: 'center' },
  submitText: { fontWeight: FontWeight.bold },
  sectionTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.semibold, marginBottom: Spacing.sm },
  mealItem: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, borderRadius: BorderRadius.xl, padding: Spacing.base, marginBottom: Spacing.sm },
  mealIconBox: { width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  mealName: { fontSize: FontSize.base, fontWeight: FontWeight.semibold },
  mealMacros: { fontSize: FontSize.xs, marginTop: 2 },
  mealCal: { fontSize: FontSize.base, fontWeight: FontWeight.bold },
  empty: { textAlign: 'center', marginTop: Spacing.lg },
});

import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView,
  SafeAreaView, TextInput,
} from 'react-native';
import useBMIStore from '../../store/useBMIStore';
import useUserStore from '../../store/useUserStore';
import useThemeStore from '../../store/useThemeStore';
import { calculateBMI, getBMICategory, formatDate } from '../../utils/helpers';
import { Spacing, FontSize, FontWeight, BorderRadius } from '../../constants';

const BMI_RANGES = [
  { label: 'Underweight', range: '< 18.5' },
  { label: 'Normal', range: '18.5 – 24.9' },
  { label: 'Overweight', range: '25 – 29.9' },
  { label: 'Obese', range: '≥ 30' },
];

export default function BMIScreen() {
  const { colors } = useThemeStore();
  const { records, latest, addRecord } = useBMIStore();
  const { profile } = useUserStore();

  const [weight, setWeight] = useState(profile?.weight?.toString() || '');
  const [height, setHeight] = useState(profile?.height?.toString() || '');

  const previewBMI = weight && height ? calculateBMI(parseFloat(weight), parseFloat(height)) : null;
  const previewCategory = previewBMI ? getBMICategory(previewBMI) : null;

  const handleRecord = () => {
    if (!weight || !height) return;
    addRecord({ weight: parseFloat(weight), height: parseFloat(height) });
  };

  const s = styles(colors);

  return (
    <SafeAreaView style={[s.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[s.title, { color: colors.text }]}>BMI Tracker</Text>

        {/* Current BMI Card */}
        {latest && (
          <View style={[s.currentCard, { backgroundColor: colors.surfaceContainerLow }]}>
            <Text style={[s.currentLabel, { color: colors.primary }]}>Latest BMI</Text>
            <Text style={[s.currentBMI, { color: colors.text }]}>{latest.bmi}</Text>
            <Text style={[s.currentCategory, { color: colors.textSecondary }]}>{latest.category}</Text>
            <Text style={[s.currentDate, { color: colors.textSecondary }]}>{formatDate(latest.date, 'MMM dd, yyyy')}</Text>
          </View>
        )}

        {/* Calculator */}
        <View style={[s.calcCard, { backgroundColor: colors.card }]}>
          <Text style={[s.calcTitle, { color: colors.text }]}>Calculate BMI</Text>
          <View style={s.inputRow}>
            <View style={{ flex: 1, marginRight: Spacing.sm }}>
              <Text style={[s.fieldLabel, { color: colors.textSecondary }]}>Weight (kg)</Text>
              <TextInput style={[s.input, { color: colors.text, backgroundColor: colors.surfaceContainerLow }]} value={weight} onChangeText={setWeight} keyboardType="numeric" placeholder="e.g. 70" placeholderTextColor={colors.textSecondary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[s.fieldLabel, { color: colors.textSecondary }]}>Height (cm)</Text>
              <TextInput style={[s.input, { color: colors.text, backgroundColor: colors.surfaceContainerLow }]} value={height} onChangeText={setHeight} keyboardType="numeric" placeholder="e.g. 175" placeholderTextColor={colors.textSecondary} />
            </View>
          </View>

          {previewBMI && (
            <View style={[s.preview, { backgroundColor: colors.surfaceContainerLow }]}>
              <Text style={[s.previewBMI, { color: colors.primary }]}>BMI: {previewBMI}</Text>
              <Text style={[s.previewCategory, { color: colors.text }]}>{previewCategory}</Text>
            </View>
          )}

          <TouchableOpacity style={[s.recordBtn, { backgroundColor: colors.primary }]} onPress={handleRecord}>
            <Text style={[s.recordBtnText, { color: colors.onPrimary }]}>Record BMI</Text>
          </TouchableOpacity>
        </View>

        {/* BMI Reference Table */}
        <Text style={[s.sectionTitle, { color: colors.text }]}>BMI Categories</Text>
        <View style={[s.refCard, { backgroundColor: colors.card }]}>
          {BMI_RANGES.map((r, i) => (
            <View key={r.label} style={[s.refRow, { backgroundColor: i % 2 === 0 ? colors.surfaceContainerLow : 'transparent' }]}>
              <View style={[s.refDot, { backgroundColor: colors.primary }]} />
              <Text style={[s.refLabel, { color: colors.text }]}>{r.label}</Text>
              <Text style={[s.refRange, { color: colors.textSecondary }]}>{r.range}</Text>
            </View>
          ))}
        </View>

        {/* History */}
        <Text style={[s.sectionTitle, { color: colors.text }]}>History</Text>
        {records.length === 0 && <Text style={[s.empty, { color: colors.textSecondary }]}>No records yet.</Text>}
        {records.slice(0, 10).map((rec) => (
          <View key={rec.id} style={[s.histItem, { backgroundColor: colors.surfaceContainerLow }]}>
            <View>
              <Text style={[s.histDate, { color: colors.textSecondary }]}>{formatDate(rec.date, 'EEE, MMM dd yyyy')}</Text>
              <Text style={[s.histMeta, { color: colors.textSecondary }]}>{rec.weight}kg · {rec.height}cm</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={[s.histBMI, { color: colors.primary }]}>{rec.bmi}</Text>
              <Text style={[s.histCat, { color: colors.textSecondary }]}>{rec.category}</Text>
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
  currentCard: { borderRadius: BorderRadius['2xl'], padding: Spacing.xl, alignItems: 'center', marginBottom: Spacing.lg },
  currentLabel: { fontSize: FontSize.xs, fontWeight: FontWeight.semibold, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 6 },
  currentBMI: { fontSize: FontSize['5xl'], fontWeight: FontWeight.extrabold },
  currentCategory: { fontSize: FontSize.lg, fontWeight: FontWeight.medium, marginTop: 4 },
  currentDate: { fontSize: FontSize.xs, marginTop: 4 },
  calcCard: { borderRadius: BorderRadius['2xl'], padding: Spacing.lg, marginBottom: Spacing.lg },
  calcTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.semibold, marginBottom: Spacing.base },
  inputRow: { flexDirection: 'row', marginBottom: Spacing.sm },
  fieldLabel: { fontSize: FontSize.sm, marginBottom: 4 },
  input: { borderRadius: 14, paddingHorizontal: Spacing.base, paddingVertical: Spacing.sm, fontSize: FontSize.base },
  preview: { borderRadius: 16, padding: Spacing.base, alignItems: 'center', marginBottom: Spacing.base },
  previewBMI: { fontSize: FontSize['2xl'], fontWeight: FontWeight.bold },
  previewCategory: { fontSize: FontSize.base, fontWeight: FontWeight.medium },
  recordBtn: { borderRadius: BorderRadius.full, padding: Spacing.base, alignItems: 'center' },
  recordBtnText: { fontWeight: FontWeight.bold },
  sectionTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.semibold, marginBottom: Spacing.sm },
  refCard: { borderRadius: BorderRadius['2xl'], padding: Spacing.sm, marginBottom: Spacing.lg, overflow: 'hidden' },
  refRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: Spacing.sm, paddingHorizontal: Spacing.sm, borderRadius: 12 },
  refDot: { width: 10, height: 10, borderRadius: 5, marginRight: Spacing.sm },
  refLabel: { flex: 1, fontSize: FontSize.base },
  refRange: { fontSize: FontSize.sm },
  histItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: Spacing.base, borderRadius: BorderRadius.xl, marginBottom: Spacing.sm },
  histDate: { fontSize: FontSize.sm },
  histMeta: { fontSize: FontSize.xs },
  histBMI: { fontSize: FontSize.xl, fontWeight: FontWeight.bold },
  histCat: { fontSize: FontSize.xs },
  empty: { textAlign: 'center', marginTop: Spacing.lg },
});

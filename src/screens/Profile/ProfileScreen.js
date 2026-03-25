import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView, Switch } from 'react-native';
import useUserStore from '../../store/useUserStore';
import useThemeStore from '../../store/useThemeStore';
import useBMIStore from '../../store/useBMIStore';
import { calculateBMI, getBMICategory, formatDate } from '../../utils/helpers';
import { Spacing, FontSize, FontWeight, BorderRadius } from '../../constants';

function SettingRow({ label, value, onToggle, isSwitch }) {
  const { colors } = useThemeStore();
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: Spacing.sm, paddingHorizontal: Spacing.sm }}>
      <Text style={{ color: colors.text, fontSize: FontSize.base }}>{label}</Text>
      {isSwitch ? <Switch value={value} onValueChange={onToggle} /> : <Text style={{ color: colors.textSecondary }}>{value}</Text>}
    </View>
  );
}

export default function ProfileScreen() {
  const { colors, isDark, toggleTheme } = useThemeStore();
  const { profile, goals } = useUserStore();
  const { addRecord, latest } = useBMIStore();
  const s = styles(colors);

  const bmi = profile ? calculateBMI(profile.weight, profile.height) : null;

  const handleLogBMI = () => {
    if (profile) addRecord({ weight: profile.weight, height: profile.height });
  };

  return (
    <SafeAreaView style={s.container}>
      <ScrollView contentContainerStyle={s.scroll}>
        <Text style={s.title}>👤 Profile</Text>

        {/* Avatar */}
        <View style={s.avatarContainer}>
          <View style={[s.avatar, { backgroundColor: colors.primary + '30' }]}>
            <Text style={s.avatarText}>{profile?.name?.charAt(0) || '?'}</Text>
          </View>
          <Text style={[s.name, { color: colors.text }]}>{profile?.name}</Text>
          <Text style={[s.meta, { color: colors.textSecondary }]}>{profile?.age} yrs · {profile?.gender} · {profile?.height}cm · {profile?.weight}kg</Text>
        </View>

        {/* BMI Card */}
        <View style={[s.bmiCard, { backgroundColor: colors.surfaceContainerLow }]}>
          <Text style={[s.bmiValue, { color: colors.primary }]}>BMI: {bmi}</Text>
          <Text style={[s.bmiCategory, { color: colors.text }]}>{bmi ? getBMICategory(bmi) : '—'}</Text>
          {latest && <Text style={[s.bmiDate, { color: colors.textSecondary }]}>Last recorded: {formatDate(latest.date, 'MMM dd, yyyy')}</Text>}
          <TouchableOpacity style={[s.bmiBtn, { backgroundColor: colors.surfaceContainerHighest }]} onPress={handleLogBMI}>
            <Text style={[{ color: colors.primary, fontWeight: FontWeight.semibold }]}>Record Today's BMI</Text>
          </TouchableOpacity>
        </View>

        {/* Goals */}
        <Text style={s.sectionTitle}>Daily Goals</Text>
        <View style={[s.card, { backgroundColor: colors.card }]}>
          <SettingRow label="💧 Water Goal" value={`${goals.water} glasses`} />
          <SettingRow label="🌙 Sleep Goal" value={`${goals.sleep} hrs`} />
          <SettingRow label="🥗 Calorie Goal" value={`${goals.calories} kcal`} />
          <SettingRow label="💪 Workout Goal" value={`${goals.workouts}x / week`} />
        </View>

        {/* Settings */}
        <Text style={s.sectionTitle}>Settings</Text>
        <View style={[s.card, { backgroundColor: colors.card }]}>
          <SettingRow label="🌙 Dark Mode" value={isDark} onToggle={toggleTheme} isSwitch />
          <SettingRow label="App Version" value="HealthyGo v0.1.0" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = (colors) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    scroll: { padding: Spacing.base, paddingBottom: 100 },
    title: { fontSize: FontSize['2xl'], fontWeight: FontWeight.extrabold, color: colors.text, marginBottom: Spacing.lg },
    avatarContainer: { alignItems: 'center', marginBottom: Spacing.xl },
    avatar: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', marginBottom: Spacing.sm },
    avatarText: { fontSize: FontSize['3xl'], fontWeight: FontWeight.bold, color: colors.primary },
    name: { fontSize: FontSize.xl, fontWeight: FontWeight.bold },
    meta: { fontSize: FontSize.sm, marginTop: 4 },
    bmiCard: { borderRadius: BorderRadius['2xl'], padding: Spacing.xl, alignItems: 'center', marginBottom: Spacing.lg },
    bmiValue: { fontSize: FontSize['2xl'], fontWeight: FontWeight.bold },
    bmiCategory: { fontSize: FontSize.lg, fontWeight: FontWeight.medium },
    bmiDate: { fontSize: FontSize.xs, marginTop: 4 },
    bmiBtn: { marginTop: Spacing.sm, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, borderRadius: BorderRadius.full },
    sectionTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.semibold, color: colors.text, marginBottom: Spacing.sm },
    card: { borderRadius: BorderRadius['2xl'], padding: Spacing.base, marginBottom: Spacing.lg, backgroundColor: colors.card },
  });

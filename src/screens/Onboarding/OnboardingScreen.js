import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import useUserStore from '../../store/useUserStore';
import useThemeStore from '../../store/useThemeStore';
import { generateId } from '../../utils/helpers';
import { Spacing, FontSize, FontWeight, BorderRadius } from '../../constants';

export default function OnboardingScreen() {
  const { colors } = useThemeStore();
  const { setProfile } = useUserStore();

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');

  const handleSubmit = () => {
    if (!name || !age || !gender || !height || !weight) return;
    setProfile({
      id: generateId(),
      name,
      age: parseInt(age),
      gender,
      height: parseFloat(height),
      weight: parseFloat(weight),
      createdAt: new Date().toISOString(),
    });
  };

  const s = styles(colors);

  return (
    <SafeAreaView style={s.container}>
      <ScrollView contentContainerStyle={s.scroll}>
        <Text style={s.title}>Welcome to HealthyGo</Text>
        <Text style={s.subtitle}>Let's set up your profile</Text>

        <Text style={s.label}>Full Name</Text>
        <TextInput style={s.input} value={name} onChangeText={setName} placeholder="Your name" placeholderTextColor={colors.textSecondary} />

        <Text style={s.label}>Age</Text>
        <TextInput style={s.input} value={age} onChangeText={setAge} keyboardType="numeric" placeholder="e.g. 25" placeholderTextColor={colors.textSecondary} />

        <Text style={s.label}>Gender</Text>
        <View style={s.row}>
          {['male', 'female', 'other'].map((g) => (
            <TouchableOpacity key={g} style={[s.chip, gender === g && s.chipActive]} onPress={() => setGender(g)}>
              <Text style={[s.chipText, gender === g && s.chipTextActive]}>{g.charAt(0).toUpperCase() + g.slice(1)}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={s.label}>Height (cm)</Text>
        <TextInput style={s.input} value={height} onChangeText={setHeight} keyboardType="numeric" placeholder="e.g. 175" placeholderTextColor={colors.textSecondary} />

        <Text style={s.label}>Weight (kg)</Text>
        <TextInput style={s.input} value={weight} onChangeText={setWeight} keyboardType="numeric" placeholder="e.g. 70" placeholderTextColor={colors.textSecondary} />

        <TouchableOpacity style={s.button} onPress={handleSubmit}>
          <Text style={s.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = (colors) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    scroll: { padding: Spacing.xl },
    title: { fontSize: FontSize['3xl'], fontWeight: FontWeight.extrabold, color: colors.text, marginBottom: Spacing.sm },
    subtitle: { fontSize: FontSize.base, color: colors.textSecondary, marginBottom: Spacing['2xl'] },
    label: { fontSize: FontSize.md, fontWeight: FontWeight.medium, color: colors.text, marginBottom: Spacing.sm },
    input: {
      backgroundColor: colors.surfaceContainerLow,
      borderRadius: 16,
      padding: Spacing.base,
      color: colors.text,
      fontSize: FontSize.base,
      marginBottom: Spacing.base,
    },
    row: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.base },
    chip: { paddingHorizontal: Spacing.base, paddingVertical: Spacing.sm, borderRadius: BorderRadius.full, backgroundColor: colors.surfaceContainerHighest },
    chipActive: { backgroundColor: colors.primary },
    chipText: { color: colors.textSecondary, fontSize: FontSize.sm },
    chipTextActive: { color: colors.onPrimary, fontWeight: FontWeight.semibold },
    button: { backgroundColor: colors.primary, borderRadius: BorderRadius.full, padding: Spacing.base, alignItems: 'center', marginTop: Spacing.xl },
    buttonText: { color: colors.onPrimary, fontSize: FontSize.base, fontWeight: FontWeight.bold },
  });

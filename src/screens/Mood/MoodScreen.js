import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView,
  SafeAreaView, TextInput,
} from 'react-native';
import useMoodStore from '../../store/useMoodStore';
import useThemeStore from '../../store/useThemeStore';
import { getMoodLabel, getMoodEmoji, formatDate, getTodayKey } from '../../utils/helpers';
import { Spacing, FontSize, FontWeight, BorderRadius } from '../../constants';

const MOOD_TAGS = ['😴 Tired', '😤 Stressed', '🏃 Active', '😌 Relaxed', '😰 Anxious', '🎉 Happy', '😢 Sad', '💪 Motivated'];

export default function MoodScreen() {
  const { colors } = useThemeStore();
  const { logs, todayMood, logMood } = useMoodStore();

  const [selectedMood, setSelectedMood] = useState(3);
  const [note, setNote] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);

  const toggleTag = (tag) => {
    setSelectedTags((prev) => prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]);
  };

  const handleLog = () => {
    logMood({ mood: selectedMood, note, tags: selectedTags });
    setNote('');
    setSelectedTags([]);
  };

  const s = styles(colors);

  return (
    <SafeAreaView style={[s.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[s.title, { color: colors.text }]}>Mood Tracker</Text>

        {/* Today's mood banner */}
        {todayMood && (
          <View style={[s.todayBanner, { backgroundColor: colors.surfaceContainerLow }]}>
            <Text style={s.todayEmoji}>{getMoodEmoji(todayMood.mood)}</Text>
            <View>
              <Text style={[s.todayLabel, { color: colors.textSecondary }]}>Today you felt</Text>
              <Text style={[s.todayMood, { color: colors.text }]}>{getMoodLabel(todayMood.mood)}</Text>
              {todayMood.note ? <Text style={[s.todayNote, { color: colors.textSecondary }]}>"{todayMood.note}"</Text> : null}
            </View>
          </View>
        )}

        {/* Log Mood */}
        <View style={[s.logCard, { backgroundColor: colors.card }]}>
          <Text style={[s.cardTitle, { color: colors.text }]}>How are you feeling?</Text>

          <View style={s.moodRow}>
            {[1, 2, 3, 4, 5].map((m) => (
              <TouchableOpacity
                key={m}
                style={[s.moodBtn, { backgroundColor: selectedMood === m ? colors.surfaceContainerHighest : colors.surfaceContainerLow }]}
                onPress={() => setSelectedMood(m)}
              >
                <Text style={s.moodEmoji}>{getMoodEmoji(m)}</Text>
                <Text style={[s.moodLabel, { color: selectedMood === m ? colors.primary : colors.textSecondary }]}>{getMoodLabel(m)}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={[s.fieldLabel, { color: colors.textSecondary }]}>How does this relate to? (optional)</Text>
          <View style={s.tagRow}>
            {MOOD_TAGS.map((tag) => (
              <TouchableOpacity
                key={tag}
                style={[s.tag, { backgroundColor: selectedTags.includes(tag) ? colors.primary : colors.surfaceContainerHighest }]}
                onPress={() => toggleTag(tag)}
              >
                <Text style={[s.tagText, { color: selectedTags.includes(tag) ? colors.onPrimary : colors.textSecondary }]}>{tag}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={[s.fieldLabel, { color: colors.textSecondary }]}>Add a note (optional)</Text>
          <TextInput
            style={[s.noteInput, { color: colors.text, backgroundColor: colors.surfaceContainerLow }]}
            value={note}
            onChangeText={setNote}
            placeholder="What's on your mind?"
            placeholderTextColor={colors.textSecondary}
            multiline
            numberOfLines={3}
          />

          <TouchableOpacity style={[s.logBtn, { backgroundColor: colors.primary }]} onPress={handleLog}>
            <Text style={[s.logBtnText, { color: colors.onPrimary }]}>Log Mood</Text>
          </TouchableOpacity>
        </View>

        {/* History */}
        <Text style={[s.sectionTitle, { color: colors.text }]}>Mood History</Text>
        {logs.length === 0 && <Text style={[s.empty, { color: colors.textSecondary }]}>No moods logged yet.</Text>}
        {logs.slice(0, 14).map((log) => (
          <View key={log.id} style={[s.historyItem, { backgroundColor: colors.surfaceContainerLow }]}>
            <Text style={s.historyEmoji}>{getMoodEmoji(log.mood)}</Text>
            <View style={{ flex: 1 }}>
              <Text style={[s.historyLabel, { color: colors.text }]}>{getMoodLabel(log.mood)}</Text>
              {log.note ? <Text style={[s.historyNote, { color: colors.textSecondary }]}>{log.note}</Text> : null}
              {log.tags.length > 0 && (
                <View style={s.tagRow}>
                  {log.tags.map((t) => (
                    <View key={t} style={[s.smallTag, { backgroundColor: colors.surfaceContainerHighest }]}>
                      <Text style={{ color: colors.primary, fontSize: FontSize.xs }}>{t}</Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
            <Text style={[s.historyDate, { color: colors.textSecondary }]}>{formatDate(log.date, 'MMM dd')}</Text>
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
  todayBanner: { flexDirection: 'row', alignItems: 'center', gap: Spacing.base, borderRadius: BorderRadius['2xl'], padding: Spacing.lg, marginBottom: Spacing.lg },
  todayEmoji: { fontSize: 40 },
  todayLabel: { fontSize: FontSize.sm },
  todayMood: { fontSize: FontSize.lg, fontWeight: FontWeight.bold },
  todayNote: { fontSize: FontSize.sm, fontStyle: 'italic' },
  logCard: { borderRadius: BorderRadius['2xl'], padding: Spacing.lg, marginBottom: Spacing.lg },
  cardTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.semibold, marginBottom: Spacing.base },
  moodRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: Spacing.base },
  moodBtn: { flex: 1, alignItems: 'center', padding: Spacing.sm, borderRadius: 16, marginHorizontal: 2 },
  moodEmoji: { fontSize: 22 },
  moodLabel: { fontSize: FontSize.xs, marginTop: 2, textAlign: 'center' },
  fieldLabel: { fontSize: FontSize.sm, marginBottom: Spacing.sm },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: Spacing.base },
  tag: { paddingHorizontal: Spacing.sm, paddingVertical: 6, borderRadius: BorderRadius.full },
  tagText: { fontSize: FontSize.xs, fontWeight: FontWeight.medium },
  noteInput: { borderRadius: 16, padding: Spacing.sm, fontSize: FontSize.base, marginBottom: Spacing.base, textAlignVertical: 'top', minHeight: 72 },
  logBtn: { borderRadius: BorderRadius.full, padding: Spacing.base, alignItems: 'center' },
  logBtnText: { fontWeight: FontWeight.bold, fontSize: FontSize.base },
  sectionTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.semibold, marginBottom: Spacing.sm },
  historyItem: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.sm, padding: Spacing.base, borderRadius: BorderRadius.xl, marginBottom: Spacing.sm },
  historyEmoji: { fontSize: 26 },
  historyLabel: { fontSize: FontSize.base, fontWeight: FontWeight.semibold },
  historyNote: { fontSize: FontSize.sm, fontStyle: 'italic' },
  smallTag: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: BorderRadius.full },
  historyDate: { fontSize: FontSize.xs, marginTop: 2 },
  empty: { textAlign: 'center', marginTop: Spacing.lg },
});

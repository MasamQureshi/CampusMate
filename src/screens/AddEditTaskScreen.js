import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import { colors } from '../theme';

const TYPES = ['Assignment', 'Quiz', 'Exam'];
const PRIORITIES = ['Low', 'Medium', 'High'];

function Segmented({ options, value, onChange }) {
  return (
    <View style={styles.segmented}>
      {options.map((option) => {
        const selected = option === value;
        return (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            onPress={() => onChange(option)}
            style={[styles.segment, selected && styles.segmentOn]}
          >
            <Text style={[styles.segmentText, selected && styles.segmentTextOn]}>{option}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function Field({ label, children }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      {children}
    </View>
  );
}

export default function AddEditTaskScreen({ navigation }) {
  const [type, setType] = useState('Assignment');
  const [priority, setPriority] = useState('Medium');

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Field label="Title">
        <TextInput style={styles.input} />
      </Field>
      <Field label="Subject">
        <TextInput style={styles.input} />
      </Field>
      <Field label="Task type">
        <Segmented options={TYPES} value={type} onChange={setType} />
      </Field>
      <Field label="Deadline">
        {/* TODO: replace with a date picker */}
        <TextInput style={styles.input} placeholder="Pick a date" placeholderTextColor={colors.muted} />
      </Field>
      <Field label="Priority">
        <Segmented options={PRIORITIES} value={priority} onChange={setPriority} />
      </Field>
      <Field label="Estimated study time (minutes)">
        <TextInput style={styles.input} keyboardType="numeric" />
      </Field>

      {/* TODO (Supabase): save the task to the tasks table here */}
      <PrimaryButton title="Save task" onPress={() => navigation.goBack()} />
      <PrimaryButton title="Cancel" variant="outline" onPress={() => navigation.goBack()} style={styles.cancel} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 32 },
  field: { marginBottom: 16 },
  label: { fontSize: 13, fontWeight: '600', color: colors.text, marginBottom: 6 },
  input: {
    minHeight: 48,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 15,
    color: colors.text,
  },
  segmented: { flexDirection: 'row', gap: 8 },
  segment: {
    flex: 1,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: 10,
  },
  segmentOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  segmentText: { fontSize: 14, fontWeight: '600', color: colors.text },
  segmentTextOn: { color: '#FFFFFF' },
  cancel: { marginTop: 12 },
});

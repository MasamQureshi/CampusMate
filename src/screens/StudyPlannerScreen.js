import React from 'react';
import { View, Text, TextInput, ScrollView, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader';
import SectionLabel from '../components/SectionLabel';
import Card from '../components/Card';
import PrimaryButton from '../components/PrimaryButton';
import EmptyState from '../components/EmptyState';
import { colors, priorityColors } from '../theme';
import { plan, unscheduled, availableMinutes } from '../data/dummyData';

const CONTROLS = ['Up', 'Down', '-10 min', '+10 min'];

export default function StudyPlannerScreen({ navigation }) {
  if (plan.length === 0 && unscheduled.length === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScreenHeader title="Study Planner" subtitle="Plan for today" />
        <EmptyState
          icon="calendar-outline"
          title="No tasks to plan"
          message="Add a task first, then come back to build your study plan for the day."
          actionLabel="Add task"
          onAction={() => navigation.navigate('AddEditTask')}
        />
      </SafeAreaView>
    );
  }

  // TODO: the buttons below are static for now. Later they will reorder the plan and change minutes.
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Study Planner" subtitle="Plan for today" />
      <ScrollView contentContainerStyle={styles.content}>
        <Card>
          <Text style={styles.label}>Available study time (minutes)</Text>
          <TextInput style={styles.input} defaultValue={String(availableMinutes)} keyboardType="numeric" />
        </Card>
        <PrimaryButton title="Suggest plan" onPress={() => {}} />

        <SectionLabel>Suggested schedule</SectionLabel>
        {plan.map((item, index) => (
          <Card key={item.id} accent={priorityColors[item.priority]}>
            <View style={styles.row}>
              <Text style={styles.title}>{index + 1}. {item.title}</Text>
              <Text style={styles.minutes}>{item.minutes} min</Text>
            </View>
            <View style={styles.controls}>
              {CONTROLS.map((name) => (
                <Pressable key={name} accessibilityRole="button" style={styles.control}>
                  <Text style={styles.controlText}>{name}</Text>
                </Pressable>
              ))}
            </View>
          </Card>
        ))}

        <SectionLabel>Unscheduled</SectionLabel>
        <Card>
          <Text style={styles.title}>Not enough time for {unscheduled.length} tasks</Text>
          <Text style={styles.meta}>{unscheduled.join(', ')}</Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 20, paddingBottom: 24 },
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
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  title: { flex: 1, fontSize: 15, fontWeight: '700', color: colors.text },
  minutes: { fontSize: 13, fontWeight: '600', color: colors.primary },
  meta: { fontSize: 13, color: colors.muted, marginTop: 4 },
  controls: { flexDirection: 'row', gap: 8, marginTop: 10 },
  control: {
    flex: 1,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: 10,
  },
  controlText: { fontSize: 13, fontWeight: '600', color: colors.primary },
});

import { useStudy } from '../data/Collections';
import { start, day, time } from '../utils';
import Form, { Input } from '../components/Form';
import Picker from '../components/Picker';
import React from 'react';
import { View, Text, Alert, ScrollView, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader';
import SectionLabel from '../components/SectionLabel';
import Card from '../components/Card';
import PrimaryButton from '../components/PrimaryButton';
import EmptyState from '../components/EmptyState';
import { colors } from '../theme';

export function SessionEditor({ navigation, route }) {
  const { save } = useStudy();
  const row = route.params?.session;
  const [subject, setSubject] = React.useState(row?.subject || '');
  const [notes, setNotes] = React.useState(row?.notes || '');
  const [from, setFrom] = React.useState(() => row ? start(row) : new Date(Date.now() + 1800000));
  const [to, setTo] = React.useState(() => row ? new Date(row.session_date + 'T' + row.end_time) : new Date(+from + 3600000));
  function submit() {
    if (!subject.trim()) return Alert.alert('Enter a subject');
    if (time(to) <= time(from)) return Alert.alert('End time must follow start time on the same day');
    save({ subject: subject.trim(), notes: notes.trim(), session_date: day(from),
      start_time: time(from), end_time: time(to), is_done: row?.is_done || false }, row?.id);
    navigation.goBack();
  }
  return <Form>
    <Input label="Subject" value={subject} onChangeText={setSubject} />
    <Picker label="Study date" mode="date" value={from} change={setFrom} />
    <Picker label="Start" value={from} change={setFrom} />
    <Picker label="End" value={to} change={setTo} />
    <Input label="Notes (optional)" multiline value={notes} onChangeText={setNotes} />
    <PrimaryButton title="Save session" onPress={submit} />
  </Form>;
}

export default function StudyPlannerScreen({ navigation }) {
  const { rows, toggle, remove } = useStudy();
  const plan = [...rows].sort((a,b) => start(a) - start(b));
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Study Planner" subtitle="Your study sessions" />
      <ScrollView contentContainerStyle={styles.content}>
        <PrimaryButton title="Add session" onPress={() => navigation.navigate('Session')} />
        {!plan.length && <EmptyState icon="calendar-outline" title="No sessions yet" message="Add a study block to get started." />}
        {plan.map((item, index) => (
          <React.Fragment key={item.id}>
            {plan[index-1]?.session_date !== item.session_date && <SectionLabel>{item.session_date}</SectionLabel>}
            <Card accent={item.is_done ? colors.done : colors.primary}>
              <View style={styles.row}>
                <Text style={styles.title}>{item.subject}</Text>
                <Text style={styles.minutes}>{item.start_time.slice(0,5)} – {item.end_time.slice(0,5)}</Text>
              </View>
              {item.notes ? <Text style={styles.meta}>{item.notes}</Text> : null}
              <View style={styles.controls}>
                {[[item.is_done ? 'Undo done' : 'Mark done', () => toggle(item)],
                  ['Edit', () => navigation.navigate('Session', { session: item })],
                  ['Delete', () => remove(item)]].map(([name, action]) => (
                  <Pressable key={name} accessibilityRole="button" onPress={action} style={styles.control}>
                    <Text style={styles.controlText}>{name}</Text>
                  </Pressable>
                ))}
              </View>
            </Card>
          </React.Fragment>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 20, paddingBottom: 24 },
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

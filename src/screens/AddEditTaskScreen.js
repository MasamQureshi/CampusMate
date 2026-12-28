import Form, { Input } from '../components/Form';
import Picker from '../components/Picker';
import { useTasks } from '../data/Collections';
import React, { useState } from 'react';
import { View, Text, Alert, Pressable, StyleSheet } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import { colors } from '../theme';

const TYPES = ['Assignment', 'Quiz', 'Exam'];
const PRIORITIES = ['Low', 'Medium', 'High'];

export function Segmented({ options, value, onChange }) {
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

export default function AddEditTaskScreen({ navigation, route }) {
  const { save } = useTasks();
  const row = route.params?.task || {};
  const [title, setTitle] = useState(row.title || '');
  const [subject, setSubject] = useState(row.subject || '');
  const [description, setDescription] = useState(row.description || '');
  const [minutes, setMinutes] = useState(String(row.minutes || ''));
  const [type, setType] = useState(row.type || 'Assignment');
  const [priority, setPriority] = useState(row.priority || 'Medium');
  const [status, setStatus] = useState(row.status === 'completed' ? 'Completed' : 'Pending');
  const [due, setDue] = useState(() => new Date(row.due_at || Math.ceil(Date.now()/60000)*60000 + 3600000));
  function submit() {
    if (!title.trim()) return Alert.alert('Enter a task title');
    if (!subject.trim()) return Alert.alert('Enter a subject');
    if (minutes && (!/^[0-9]+$/.test(minutes) || +minutes < 1 || +minutes > 2147483647))
      return Alert.alert('Enter a positive whole number of minutes');
    save({ title: title.trim(), subject: subject.trim(), description: description.trim(), type,
      priority, status: status.toLowerCase(), minutes: Number(minutes) || null, due_at: due.toISOString() }, row.id);
    navigation.goBack();
  }
  return (
    <Form>
      <Input label="Title" value={title} onChangeText={setTitle} />
      <Input label="Subject" value={subject} onChangeText={setSubject} />
      <Input label="Description (optional)" multiline value={description} onChangeText={setDescription} />
      <Text style={styles.label}>Task type</Text>
      <Segmented options={TYPES} value={type} onChange={setType} />
      <Picker label="Due date" mode="date" value={due} change={setDue} />
      <Picker label="Due time" value={due} change={setDue} />
      <Text style={styles.label}>Priority</Text>
      <Segmented options={PRIORITIES} value={priority} onChange={setPriority} />
      <Text style={styles.label}>Status</Text>
      <Segmented options={['Pending','Completed']} value={status} onChange={setStatus} />
      <Input label="Estimated minutes (optional)" keyboardType="numeric" value={minutes} onChangeText={setMinutes} />
      <PrimaryButton title="Save task" onPress={submit} />
      <PrimaryButton title="Cancel" variant="outline" onPress={() => navigation.goBack()} />
    </Form>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 13, fontWeight: '600', color: colors.text, marginBottom: 6 },
  segmented: { flexWrap: 'wrap', flexDirection: 'row', gap: 8 },
  segment: {
    minWidth: 90, flexGrow: 1,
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

});

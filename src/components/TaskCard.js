import React from 'react';
import { View, Pressable, Text, StyleSheet } from 'react-native';
import Card from './Card';
import StatusBadge from './StatusBadge';
import { colors, priorityColors } from '../theme';

export default function TaskCard({ task, toggle, edit, remove }) {
  const accent = task.status === 'completed' ? colors.inputBorder : priorityColors[task.priority];
  return (
    <Card accent={accent}>
      <Pressable onPress={edit} onLongPress={remove}><View style={styles.row}>
        <Text style={styles.title}>{task.title}</Text>
        <StatusBadge status={task.status} />
      </View>
      <Text style={styles.meta}>
        {task.subject} · {task.type} · Due {task.deadline} · {task.priority}
      </Text>
    {task.description ? <Text style={styles.meta}>{task.description}</Text> : null}
      </Pressable>
      <View style={styles.row}>
        <Text style={{ paddingVertical: 12, color: colors.primary }} onPress={toggle}>{task.status === 'completed' ? 'Reopen' : 'Mark complete'}</Text>
        <Text onPress={edit} style={{ color: colors.primary }}>Edit</Text>
        <Text onPress={remove} style={{ color: colors.overdue }}>Delete</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: { flexWrap: 'wrap', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  title: { flex: 1, fontSize: 15, fontWeight: '700', color: colors.text },
  meta: { fontSize: 13, color: colors.muted, marginTop: 4 },
});

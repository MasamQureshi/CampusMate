import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Card from './Card';
import StatusBadge from './StatusBadge';
import { colors, priorityColors } from '../theme';

export default function TaskCard({ task }) {
  const accent = task.status === 'completed' ? colors.inputBorder : priorityColors[task.priority];
  return (
    <Card accent={accent}>
      <View style={styles.row}>
        <Text style={styles.title}>{task.title}</Text>
        <StatusBadge status={task.status} />
      </View>
      <Text style={styles.meta}>
        {task.subject} · {task.type} · Due {task.deadline} · {task.priority}
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  title: { flex: 1, fontSize: 15, fontWeight: '700', color: colors.text },
  meta: { fontSize: 13, color: colors.muted, marginTop: 4 },
});

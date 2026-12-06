import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, priorityColors } from '../theme';

export default function PriorityLegend() {
  return (
    <View style={styles.row}>
      {Object.entries(priorityColors).map(([name, color]) => (
        <View key={name} style={styles.item}>
          <View style={[styles.dot, { backgroundColor: color }]} />
          <Text style={styles.text}>{name}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 16, marginBottom: 12 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  text: { fontSize: 12, color: colors.muted, fontWeight: '600' },
});

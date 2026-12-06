import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors } from '../theme';

const looks = {
  pending: { label: 'Pending', bg: colors.primarySoft, fg: colors.primary },
  overdue: { label: 'Overdue', bg: colors.overdueSoft, fg: colors.overdue },
  completed: { label: 'Completed', bg: colors.doneSoft, fg: colors.done },
};

export default function StatusBadge({ status }) {
  const look = looks[status];
  return (
    <Text style={[styles.badge, { backgroundColor: look.bg, color: look.fg }]}>
      {look.label}
    </Text>
  );
}

const styles = StyleSheet.create({
  badge: {
    fontSize: 12,
    fontWeight: '600',
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 999,
    overflow: 'hidden',
  },
});

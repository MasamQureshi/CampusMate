import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../theme';

export default function Card({ children, style, accent }) {
  return (
    <View style={[styles.card, accent && { borderLeftWidth: 5, borderLeftColor: accent }, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
});

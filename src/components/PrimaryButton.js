import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';

export default function PrimaryButton({ title, onPress, variant = 'primary', style }) {
  const outlined = variant === 'outline';
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        outlined ? styles.outline : styles.filled,
        pressed && { opacity: 0.8 },
        style,
      ]}
    >
      <Text style={[styles.text, { color: outlined ? colors.primary : '#FFFFFF' }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  filled: { backgroundColor: colors.primary },
  outline: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.inputBorder },
  text: { fontSize: 15, fontWeight: '600' },
});

import React from 'react';
import { ScrollView, Text, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../theme';

export default function Form({ children }) {
  const { bottom } = useSafeAreaInsets();
  return <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{
    padding: 20, gap: 12, paddingBottom: bottom + 36, width: '100%', maxWidth: 640, alignSelf: 'center',
  }}>{children}</ScrollView>;
}
export function Input({ label, ...props }) {
  return <>
    <Text style={{ fontWeight: '600', color: colors.text }}>{label}</Text>
    <TextInput accessibilityLabel={label} style={{ padding: 12, minHeight: 48, backgroundColor: colors.card,
      color: colors.text, borderRadius: 10, borderWidth: 1, borderColor: colors.inputBorder }} {...props} />
  </>;
}

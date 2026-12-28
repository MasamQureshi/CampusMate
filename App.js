import AuthProvider from './src/data/AuthContext';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider><AppNavigator /></AuthProvider>
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}

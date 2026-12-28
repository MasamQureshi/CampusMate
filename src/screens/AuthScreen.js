import React, { useState, useContext } from 'react';
import { Alert, Text } from 'react-native';
import Form, { Input } from '../components/Form';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import { AuthContext } from '../data/AuthContext';
import { supabase } from '../lib/supabase';
import { offline } from '../services/collection';

function report(error) {
  const msg = error.message;
  Alert.alert('Account', offline(error) ? 'No internet. Please reconnect.' :
    /invalid login/i.test(msg) ? 'Check your email and password.' :
    /already registered/i.test(msg) ? 'Already registered. Try signing in.' : msg);
}

export function ProfileScreen() {
  const user = useContext(AuthContext);
  return <Form>
    <ScreenHeader title={user.user_metadata.full_name || 'My account'} subtitle={user.email} />
    <Text>Sync queued edits before logging out. They resume when you sign back in.</Text>
    <PrimaryButton title="Log out" onPress={async () => {
      const { error } = await supabase.auth.signOut({ scope: 'local' });
      if (error) report(error);
    }} />
  </Form>;
}

export default function AuthScreen({ navigation, route }) {
  const signup = route.name === 'Sign up';
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit() {
    if (busy) return;
    if (signup && !name.trim()) return Alert.alert('Enter your full name');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return Alert.alert('Enter a valid email address');
    if (password.length < 6) return Alert.alert('Use at least six characters for your password');
    setBusy(true);
    try {
      const credentials = { email: email.trim(), password };
      const { data, error } = signup
        ? await supabase.auth.signUp({ ...credentials, options: { data: { full_name: name.trim() } } })
        : await supabase.auth.signInWithPassword(credentials);
      if (error) report(error);
      else if (!data.session) {
        Alert.alert('Check your email', 'Confirm your address before signing in. If already registered, sign in directly.');
        navigation.goBack();
      }
    } catch (error) { report(error); }
    finally { setBusy(false); }
  }
  return <Form>
    <ScreenHeader title="CampusMate" subtitle={signup ? 'Create your student account' : 'Welcome back'} />
    {signup && <Input label="Full name" value={name} onChangeText={setName} />}
    <Input label="Email" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
    <Input label="Password" secureTextEntry value={password} onChangeText={setPassword} />
    <PrimaryButton title={busy ? 'Please wait…' : route.name} onPress={submit} />
    <PrimaryButton variant="outline" title={signup ? 'Back to login' : 'Create account'}
      onPress={() => signup ? navigation.goBack() : navigation.navigate('Sign up')} />
  </Form>;
}

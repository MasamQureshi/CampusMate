import { reminders } from '../services/reminders';
import React, { createContext, useState, useEffect } from 'react';
import { AppState, ActivityIndicator, Text } from 'react-native';
import { supabase } from '../lib/supabase';
import Collections from './Collections';

export const AuthContext = createContext(null);
export default function AuthProvider({ children }) {
  const [session, set] = useState();
  useEffect(() => {
    if (!supabase) return;
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (active) set(previous => previous === undefined ? data.session : previous);
    }).catch(() => { if (active) set(null); });
    const { data } = supabase.auth.onAuthStateChange((event, current) => set(current));
    supabase.auth.startAutoRefresh();
    const listener = AppState.addEventListener('change', mode => {
      if (mode === 'active') supabase.auth.startAutoRefresh();
      else supabase.auth.stopAutoRefresh();
    });
    return () => {
      active = false;
      data.subscription.unsubscribe();
      listener.remove();
      supabase.auth.stopAutoRefresh();
    };
  }, []);
  useEffect(() => { if (session === null) reminders(); }, [session]);
  if (!supabase) return <Text style={{ margin: 48 }}>CampusMate needs setup. Copy .env.example to .env, add your Supabase URL and public key, then restart Expo.</Text>;
  if (session === undefined) return <ActivityIndicator style={{ flex: 1 }} />;
  return (
    <AuthContext.Provider value={session?.user}>
      {session ? <Collections key={session.user.id} user={session.user.id}>{children}</Collections> : children}
    </AuthContext.Provider>
  );
}

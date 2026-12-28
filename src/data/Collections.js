import { reminders } from '../services/reminders';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { Alert, AppState, Text, View, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import { randomUUID } from 'expo-crypto';
import tasks from '../services/tasksService';
import study from '../services/studyService';
import { offline } from '../services/collection';
import { applyChange, settle } from './queue';
import { colors } from '../theme';

const TasksContext = createContext(null);
const StudyContext = createContext(null);
export const useTasks = () => useContext(TasksContext);
export const useStudy = () => useContext(StudyContext);

function useCollection(service, user) {
  const [view, publish] = useState(null);
  useEffect(() => {
    const key = 'campusmate:' + user + ':' + service.table;
    let state, stopped = false, busy = false, message = '', online = true;
    let writes = Promise.resolve();
    function render() {
      if (!stopped) publish({
        rows: state.pending.reduce(applyChange, state.rows),
        pending: state.pending.length, message, sync,
        save: (values, id) => enqueue(id ? 'update' : 'create', id || randomUUID(), values),
        toggle: row => enqueue('toggle', row.id, service.completion(row)),
        remove: row => Alert.alert('Delete this item?', row.title || row.subject, [
          { text: 'Cancel' }, { text: 'Delete', style: 'destructive', onPress: () => enqueue('delete', row.id) },
        ]),
      });
    }
    function persist(next) {
      state = next;
      render();
      const snapshot = JSON.stringify(state);
      writes = writes.then(() => AsyncStorage.setItem(key, snapshot))
        .catch(() => Alert.alert('Local save failed', 'Keep the app open until synced. Check device storage.'));
      return writes;
    }
    function enqueue(action, id, values) {
      if (stopped) return;
      persist({ ...state, pending: [...state.pending, { action, id, values }] }).then(sync);
    }
    async function sync() {
      if (busy || stopped || !state) return;
      if (!online) {
        message = 'No internet';
        return render();
      }
      busy = true;
      try {
        while (!stopped) {
          const op = state.pending[0];
          const result = op ? await service[op.action](user, op.id, op.values) : await service.fetch(user);
          if (stopped) return;
          if (result.error) {
            if (offline(result.error)) { message = 'No internet'; return; }
            if (!op || !/^(22|23|42|PGRST116)/.test(result.error.code)) {
              message = 'Sync failed. Check account and database setup.';
              return;
            }
            Alert.alert('Change rejected', 'Restored the last saved version. ' + result.error.message);
          }
          message = '';
          if (op) await persist(settle(state, result));
          else {
            await persist({ ...state, rows: result.data });
            if (!state.pending.length) return;
          }
        }
      } finally {
        busy = false;
        render();
      }
    }
    AsyncStorage.getItem(key).then(raw => {
      state = JSON.parse(raw) || { rows: [], pending: [] };
      if (raw) render();
      sync();
    }).catch(() => {
      if (!stopped) Alert.alert('Cannot read saved changes', 'Restart CampusMate and check storage.');
    });
    const unsubscribe = NetInfo.addEventListener(info => {
      online = info.isConnected !== false && info.isInternetReachable !== false;
      sync();
    });
    const listener = AppState.addEventListener('change', mode => { if (mode === 'active') sync(); });
    const timer = setInterval(() => { if (message && AppState.currentState === 'active') sync(); }, 30000);
    return () => { stopped = true; unsubscribe(); listener.remove(); clearInterval(timer); };
  }, [service, user]);
  return view;
}

export default function Collections({ user, children }) {
  const a = useCollection(tasks, user);
  const b = useCollection(study, user);
  useEffect(() => {
    if (a && b) reminders(a.rows, b.rows);
  }, [a,b]);
  if (!a || !b) return <ActivityIndicator style={{ flex: 1 }} />;
  const message = a.message || b.message;
  const count = a.pending + b.pending;
  return (
    <TasksContext.Provider value={a}>
      <StudyContext.Provider value={b}>
        <View style={{ flex: 1 }}>{children}</View>
        {message || count ? (
          <Text onPress={() => { a.sync(); b.sync(); }}
            style={{ padding: 12, textAlign: 'center', color: colors.overdue, backgroundColor: colors.overdueSoft }}>
            {message || 'Syncing'} · {count} queued · Tap to retry
          </Text>
        ) : null}
      </StudyContext.Provider>
    </TasksContext.Provider>
  );
}

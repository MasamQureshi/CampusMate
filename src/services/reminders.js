import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { Alert } from 'react-native';
import { start } from '../utils';

const channelId = 'study';
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: false,
  }),
});

let work = Promise.resolve();
let asked = false;
export function reminders(tasks = [], sessions = []) {
  work = work.then(async () => {
    // Remember elapsed reminders so foreground refreshes cannot fire them twice.
    const previous = JSON.parse(await AsyncStorage.getItem('cm-reminder-times') || '{}');
    const times = {};
    const desired = new Map();
    function add(row, title, when) {
      if (when <= Date.now() + 2000) return;
      const identifier = 'cm-' + row.id + '-' + when;
      times[identifier] = previous[identifier] || Math.max(Date.now() + 1000, when - 600000);
      if (times[identifier] <= Date.now()) return;
      desired.set(identifier, {
        identifier,
        content: { title, body: new Date(when).toLocaleString(), sound: 'default' },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, channelId,
          date: new Date(times[identifier]) },
      });
    }
    tasks.filter(t => t.status !== 'completed').forEach(t => add(t, 'Due soon · ' + t.title, Date.parse(t.due_at)));
    sessions.filter(s => !s.is_done).forEach(s => add(s, 'Study · ' + s.subject, +start(s)));
    for (const old of await Notifications.getAllScheduledNotificationsAsync()) {
      if (!old.identifier.startsWith('cm-')) continue;
      if (desired.get(old.identifier)?.content.title === old.content.title) desired.delete(old.identifier);
      else await Notifications.cancelScheduledNotificationAsync(old.identifier);
    }
    if (!desired.size) return AsyncStorage.setItem('cm-reminder-times', JSON.stringify(times));
    await Notifications.setNotificationChannelAsync(channelId, {
      name: 'CampusMate reminders', importance: Notifications.AndroidImportance.HIGH,
    });
    let permission = await Notifications.getPermissionsAsync();
    if (!permission.granted && permission.canAskAgain && !asked) {
      asked = true;
      permission = await Notifications.requestPermissionsAsync();
      if (!permission.granted) Alert.alert('Reminders off', 'Enable notifications in Android settings to receive reminders.');
    }
    if (permission.granted) {
      for (const request of desired.values()) await Notifications.scheduleNotificationAsync(request);
      await AsyncStorage.setItem('cm-reminder-times', JSON.stringify(times));
    }
  }).catch(error => Alert.alert('Reminder scheduling failed', error.message));
}

import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import SectionLabel from '../components/SectionLabel';
import Card from '../components/Card';
import StatCard from '../components/StatCard';
import { colors, priorityColors } from '../theme';
import { useTasks, useStudy } from '../data/Collections';
import { displayTasks, useNow, day, start } from '../utils';
import { formatMinutes, getGreeting } from '../utils';

export default function DashboardScreen({ navigation }) {
  const now = useNow();
  const tasks = displayTasks(useTasks().rows, now);
  const countByStatus = status => tasks.filter(t => t.status === status).length;
  const today = day(new Date(now));
  const plan = tasks.filter(t => day(new Date(t.due_at)) === today);
  const plannedMinutes = plan.reduce((sum,t) => sum + (t.minutes || 0), 0);
  const upcomingDeadlines = tasks.filter(t => t.status === 'pending' && !plan.includes(t)).slice(0,5);
  const sessions = useStudy().rows.filter(s => !s.is_done && start(s) > now).sort((a,b) => start(a)-start(b));
  const next = sessions[0];
  const percent = tasks.length ? Math.round(countByStatus('completed') * 100 / tasks.length) : 0;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.brandRow}>
          <View style={styles.logo}>
            <Ionicons name="school" size={18} color="#FFFFFF" />
          </View>
          <Text style={styles.brand}>CampusMate</Text>
          <Text onPress={() => navigation.navigate('Profile')} style={{ marginLeft: "auto", padding: 8, color: colors.primary }}>Profile</Text>
        </View>
        <Text style={styles.greeting} accessibilityRole="header">{getGreeting()}</Text>
        <Text style={styles.subtitle}>
          {plan.length > 0
            ? `${plan.length} tasks due today · ${formatMinutes(plannedMinutes)}`
            : 'No tasks due for today'}
        </Text>

        {next ? (
          <View style={styles.hero}>
            <Text style={styles.heroLabel}>NEXT STUDY SESSION</Text>
            <Text style={styles.heroTitle}>{next.subject}</Text>
            <Text style={styles.heroMeta}>{next.session_date} · {next.start_time.slice(0,5)} – {next.end_time.slice(0,5)}</Text>
          </View>
        ) : <Card><Text style={styles.meta}>No upcoming sessions.</Text></Card>}
        {sessions.slice(1,3).map(s => <Card key={s.id}><Text style={styles.meta}>{s.subject} · {s.session_date} · {s.start_time.slice(0,5)}</Text></Card>)}

        <SectionLabel>Due today</SectionLabel>
        {plan.length === 0 ? (
          <Card><Text style={styles.meta}>No deadlines today.</Text></Card>
        ) : (
          plan.map((item) => (
            <Card key={item.id} accent={priorityColors[item.priority]}>
              <View style={styles.row}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.minutes}>{item.status} · {new Date(item.due_at).toLocaleTimeString()}</Text>
              </View>
            </Card>
          ))
        )}

        <SectionLabel>Later deadlines</SectionLabel>
        {upcomingDeadlines.length === 0 ? (
          <Card><Text style={styles.meta}>No later deadlines.</Text></Card>
        ) : (
          upcomingDeadlines.map((item) => (
            <Card key={item.id}>
              <View style={styles.row}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.meta}>{item.deadline}</Text>
              </View>
            </Card>
          ))
        )}

        <SectionLabel>Summary · {percent}% complete</SectionLabel>
        <View style={styles.stats}>
          <StatCard value={countByStatus('pending')} label="Pending" />
          <StatCard value={countByStatus('completed')} label="Done" />
          <StatCard value={countByStatus('overdue')} label="Overdue" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 },
  logo: { width: 30, height: 30, borderRadius: 8, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  brand: { fontSize: 16, fontWeight: '700', color: colors.primary },
  greeting: { fontSize: 26, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 14, color: colors.muted, marginTop: 4, marginBottom: 16 },
  hero: { backgroundColor: colors.primary, borderRadius: 16, padding: 18, marginBottom: 4 },
  heroLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 1, color: colors.onPrimaryMuted },
  heroTitle: { fontSize: 20, fontWeight: '700', color: '#FFFFFF', marginTop: 6 },
  heroMeta: { fontSize: 14, color: colors.onPrimaryMuted, marginTop: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  title: { flex: 1, fontSize: 15, fontWeight: '700', color: colors.text },
  minutes: { flexShrink: 1, fontSize: 13, fontWeight: '600', color: colors.primary },
  meta: { flexShrink: 1, fontSize: 13, color: colors.muted },
  stats: { flexDirection: 'row', gap: 12 },
});

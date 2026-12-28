import Svg, { Rect } from 'react-native-svg';
import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader';
import SectionLabel from '../components/SectionLabel';
import Card from '../components/Card';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import ProgressRing from '../components/ProgressRing';
import { colors } from '../theme';
import { useTasks } from '../data/Collections';
import { displayTasks, useNow, day } from '../utils';

function CompletionBar({ label, rows }) {
  const done = rows.filter(t => t.status === 'completed').length;
  return <Card>
    <Text style={styles.metaLeft}>{label} · {done} of {rows.length} complete</Text>
    <Svg width="100%" height={16}>
      <Rect y={6} width="100%" height={10} rx={5} fill={colors.border} />
      <Rect y={6} width={100 * done / (rows.length || 1) + '%'} height={10} rx={5} fill={colors.primary} />
    </Svg>
  </Card>;
}

export default function ProgressScreen() {
  const now = useNow();
  const tasks = displayTasks(useTasks().rows, now);
  const countByStatus = status => tasks.filter(t => t.status === status).length;
  const monday = new Date(now);
  monday.setHours(0,0,0,0);
  monday.setDate(monday.getDate() - (monday.getDay()+6)%7);
  const sunday = new Date(monday);
  sunday.setDate(sunday.getDate()+6);
  const weekly = tasks.filter(t => {
    const date = day(new Date(t.due_at));
    return date >= day(monday) && date <= day(sunday);
  });
  const subjects = [...new Set(tasks.map(t => t.subject))].sort();
  const total = tasks.length;
  const completed = countByStatus('completed');
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  const overdueTasks = tasks.filter((t) => t.status === 'overdue');

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Progress" subtitle="Your task completion" />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.ringCard}>
          <ProgressRing percent={percent} />
          <Text style={styles.meta}>
            {total === 0 ? 'No tasks added yet' : `${completed} of ${total} tasks completed`}
          </Text>
        </Card>

        <View style={styles.stats}>
          <StatCard value={completed} label="Completed" />
          <StatCard value={countByStatus('pending')} label="Pending" />
          <StatCard value={countByStatus('overdue')} label="Overdue" />
        </View>

        <SectionLabel>Due this week</SectionLabel>
        <CompletionBar label={day(monday) + ' – ' + day(sunday)} rows={weekly} />
        <SectionLabel>All tasks by subject</SectionLabel>
        {!total && <Text style={styles.metaLeft}>Add a task to see your subjects.</Text>}
        {subjects.map(subject => <CompletionBar key={subject} label={subject} rows={tasks.filter(t => t.subject === subject)} />)}
        <SectionLabel>Overdue</SectionLabel>
        {overdueTasks.length === 0 ? (
          <Card><Text style={styles.metaLeft}>No overdue tasks. Nice work.</Text></Card>
        ) : (
          overdueTasks.map((task) => (
            <Card key={task.id}>
              <View style={styles.row}>
                <Text style={styles.title}>{task.title}</Text>
                <StatusBadge status="overdue" />
              </View>
              <Text style={styles.metaLeft}>Due {task.deadline}</Text>
            </Card>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 20, paddingBottom: 24 },
  ringCard: { alignItems: 'center', paddingVertical: 24 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  title: { flex: 1, fontSize: 15, fontWeight: '700', color: colors.text },
  meta: { fontSize: 14, color: colors.muted, marginTop: 14 },
  metaLeft: { fontSize: 13, color: colors.muted, marginTop: 4 },
  stats: { flexDirection: 'row', gap: 12, marginBottom: 4 },
});

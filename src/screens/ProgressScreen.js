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
import { tasks, countByStatus } from '../data/dummyData';

export default function ProgressScreen() {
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

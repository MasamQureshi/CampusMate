import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import SectionLabel from '../components/SectionLabel';
import Card from '../components/Card';
import StatCard from '../components/StatCard';
import { colors, priorityColors } from '../theme';
import { plan, upcomingDeadlines, countByStatus } from '../data/dummyData';
import { formatMinutes, getGreeting } from '../utils';

export default function DashboardScreen({ navigation }) {
  const plannedMinutes = plan.reduce((sum, item) => sum + item.minutes, 0);
  const next = plan[0];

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
            ? `${plan.length} tasks planned today · ${formatMinutes(plannedMinutes)}`
            : 'No tasks planned for today'}
        </Text>

        {next ? (
          <View style={styles.hero}>
            <Text style={styles.heroLabel}>UP NEXT</Text>
            <Text style={styles.heroTitle}>{next.title}</Text>
            <Text style={styles.heroMeta}>{next.minutes} min · {next.priority} priority</Text>
          </View>
        ) : null}

        <SectionLabel>Today's plan</SectionLabel>
        {plan.length === 0 ? (
          <Card><Text style={styles.meta}>Nothing planned yet. Open the Planner to create today's plan.</Text></Card>
        ) : (
          plan.map((item) => (
            <Card key={item.id} accent={priorityColors[item.priority]}>
              <View style={styles.row}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.minutes}>{item.minutes} min</Text>
              </View>
            </Card>
          ))
        )}

        <SectionLabel>Upcoming deadlines</SectionLabel>
        {upcomingDeadlines.length === 0 ? (
          <Card><Text style={styles.meta}>No upcoming deadlines.</Text></Card>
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

        <SectionLabel>Summary</SectionLabel>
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
  minutes: { fontSize: 13, fontWeight: '600', color: colors.primary },
  meta: { fontSize: 13, color: colors.muted },
  stats: { flexDirection: 'row', gap: 12 },
});

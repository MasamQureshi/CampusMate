import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader';
import TaskCard from '../components/TaskCard';
import PrimaryButton from '../components/PrimaryButton';
import PriorityLegend from '../components/PriorityLegend';
import EmptyState from '../components/EmptyState';
import { colors } from '../theme';
import { tasks, countByStatus } from '../data/dummyData';

export default function MyTasksScreen({ navigation }) {
  const goToAdd = () => navigation.navigate('AddEditTask');

  if (tasks.length === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScreenHeader title="My Tasks" subtitle="No tasks yet" />
        <EmptyState
          icon="clipboard-outline"
          title="No tasks yet"
          message="Add your first assignment, quiz or exam and CampusMate will help you plan for it."
          actionLabel="Add task"
          onAction={goToAdd}
        />
      </SafeAreaView>
    );
  }

  const subtitle = `${countByStatus('pending')} pending, ${countByStatus('overdue')} overdue, ${countByStatus('completed')} completed`;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="My Tasks" subtitle={subtitle} />
      <FlatList
        data={tasks}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <TaskCard task={item} />}
        contentContainerStyle={styles.list}
        ListHeaderComponent={<PriorityLegend />}
        ListFooterComponent={
          <View style={styles.footer}>
            <PrimaryButton title="Add task" onPress={goToAdd} />
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  list: { paddingHorizontal: 20, paddingBottom: 24 },
  footer: { marginTop: 4 },
});

import { useTasks } from '../data/Collections';
import { displayTasks, useNow } from '../utils';
import { Segmented } from './AddEditTaskScreen';
import { Input } from '../components/Form';
import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader';
import TaskCard from '../components/TaskCard';
import PrimaryButton from '../components/PrimaryButton';
import PriorityLegend from '../components/PriorityLegend';
import EmptyState from '../components/EmptyState';
import { colors } from '../theme';

export default function MyTasksScreen({ navigation }) {
  const { rows, toggle, remove } = useTasks();
  const tasks = displayTasks(rows, useNow());
  const [filter, setFilter] = React.useState('All');
  const [search, setSearch] = React.useState('');
  const [sort, setSort] = React.useState('Due date');
  const countByStatus = status => tasks.filter(t => t.status === status).length;
  const visible = tasks.filter(t => (filter === 'All' || t.status === filter.toLowerCase()) &&
    [t.title,t.subject,t.description].join(' ').toLowerCase().includes(search.trim().toLowerCase()));
  const rank = { High: 0, Medium: 1, Low: 2 };
  if (sort === 'Priority') visible.sort((a,b) => rank[a.priority] - rank[b.priority]);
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
        data={visible} keyboardShouldPersistTaps="handled"
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <TaskCard task={item} toggle={() => toggle(item)} remove={() => remove(item)}
          edit={() => navigation.navigate('AddEditTask', { task: item })} />}
        contentContainerStyle={styles.list}
        ListHeaderComponent={<View style={{ gap: 10 }}>
          <PrimaryButton title="Add task" onPress={goToAdd} />
          <Input label="Search tasks" value={search} onChangeText={setSearch} />
          <Segmented options={['All','Pending','Completed','Overdue']} value={filter} onChange={setFilter} />
          <Segmented options={['Due date','Priority']} value={sort} onChange={setSort} />
          <PriorityLegend />
        </View>}
        ListEmptyComponent={<EmptyState icon="search" title="No matching tasks" message="Change the filter or search." />}

      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  list: { paddingHorizontal: 20, paddingBottom: 24 },
});

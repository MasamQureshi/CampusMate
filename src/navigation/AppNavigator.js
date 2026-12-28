import { AuthContext } from '../data/AuthContext';
import AuthScreen, { ProfileScreen } from '../screens/AuthScreen';
import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';

import DashboardScreen from '../screens/DashboardScreen';
import MyTasksScreen from '../screens/MyTasksScreen';
import AddEditTaskScreen from '../screens/AddEditTaskScreen';
import StudyPlannerScreen, { SessionEditor } from '../screens/StudyPlannerScreen';
import ProgressScreen from '../screens/ProgressScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const icons = {
  Dashboard: 'home-outline',
  'My Tasks': 'list-outline',
  Planner: 'calendar-outline',
  Progress: 'stats-chart-outline',
};

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        tabBarIcon: ({ color, size }) => <Ionicons name={icons[route.name]} size={size} color={color} />,
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="My Tasks" component={MyTasksScreen} />
      <Tab.Screen name="Planner" component={StudyPlannerScreen} />
      <Tab.Screen name="Progress" component={ProgressScreen} />
    </Tab.Navigator>
  );
}

const navTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: colors.background, primary: colors.primary },
};

export default function AppNavigator() {
  const user = React.useContext(AuthContext);
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator>
        {!user ? <>
          <Stack.Screen name="Login" component={AuthScreen} />
          <Stack.Screen name="Sign up" component={AuthScreen} />
        </> : <>
        <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
        <Stack.Screen name="AddEditTask" component={AddEditTaskScreen} options={({ route }) => ({ title: route.params?.task ? 'Edit task' : 'Add task' })} />
        <Stack.Screen name="Session" component={SessionEditor} options={({ route }) => ({ title: route.params?.session ? 'Edit session' : 'Add session' })} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
        </>}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

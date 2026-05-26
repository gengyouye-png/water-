import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { colors } from '@/constants/colors';
import { routes, RootTabParamList } from '@/navigation/routes';
import { HomeScreen } from '@/screens/HomeScreen/HomeScreen';
import { DailyRecordScreen } from '@/screens/DailyRecordScreen/DailyRecordScreen';
import { TaskScreen } from '@/screens/TaskScreen/TaskScreen';
import { ReportScreen } from '@/screens/ReportScreen/ReportScreen';
import { SettingsScreen } from '@/screens/SettingsScreen/SettingsScreen';

const Tab = createBottomTabNavigator<RootTabParamList>();

export function RootNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
      }}
    >
      <Tab.Screen name={routes.home} component={HomeScreen} options={{ title: '花園' }} />
      <Tab.Screen name={routes.record} component={DailyRecordScreen} options={{ title: '紀錄' }} />
      <Tab.Screen name={routes.tasks} component={TaskScreen} options={{ title: '任務' }} />
      <Tab.Screen name={routes.reports} component={ReportScreen} options={{ title: '趨勢' }} />
      <Tab.Screen name={routes.settings} component={SettingsScreen} options={{ title: '設定' }} />
    </Tab.Navigator>
  );
}

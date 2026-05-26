export const routes = {
  home: 'Home',
  record: 'Record',
  tasks: 'Tasks',
  reports: 'Reports',
  settings: 'Settings',
} as const;

export type RootTabParamList = {
  [routes.home]: undefined;
  [routes.record]: undefined;
  [routes.tasks]: undefined;
  [routes.reports]: undefined;
  [routes.settings]: undefined;
};

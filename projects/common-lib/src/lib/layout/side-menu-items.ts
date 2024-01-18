
export interface NavItem {
  displayName: string;
  disabled?: boolean;
  iconName: string;
  route?: string;
  children?: NavItem[];
  permission?: string;
}

export interface TopMenuItem {
  id: string;
  name: string;
  disabled: boolean;
  permission?: string;
}


export const navItems: NavItem[] = [
  {
    displayName: 'Dashboard',
    iconName: 'dashboard',
    route: 'screens/fleet-mgmt/fleet-overview',
    disabled: false
    // permission: 'dashboardDrawer',
  },
  {
    displayName: 'All Assets',
    iconName: 'asset_list',
    route: 'screens/asset-list'
    // permission: 'dashboardDrawer',
  },
  {
    displayName: 'OTA Groups',
    iconName: 'icon-fleet-config',
    route: 'screens/ota-groups',
    disabled: false
    // permission: 'otaUpdatesDrawer',
  },
  {
    displayName: 'Remote Diagnostics',
    iconName: 'remote_diagnostic',
    route: 'screens/remote-diagnostic',
    disabled: true
    // permission: 'remoteDiagnosticsDrawer',
  },
  {
    displayName: 'Over the air updates',
    iconName: 'OTA',
    route: 'screens/ota-updates',
    disabled: true
    // permission: 'otaUpdatesDrawer',
  },
  {
    displayName: 'Location Based Services',
    iconName: 'location_based_service',
    route: 'screens/location',
    disabled: true
    // permission: 'otaUpdatesDrawer',
  }
];

export const topMenuItems: TopMenuItem[] = [
  {
    id: 'profile',
    name: 'My Profile',
    disabled: false,
    permission: 'accessToAll',
  },
  {
    id: 'policies',
    name: 'Policies',
    disabled: false,
    permission: 'accessToAll',
  },
  {
    id: 'faq',
    name: 'FAQs',
    disabled: true,
    permission: 'accessToAll',
  },
  {
    id: 'sign_out',
    name: 'Sign Out',
    disabled: false,
    permission: '',
  }
];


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
    displayName: 'DASHBOARD',
    iconName: 'dashboard',
    disabled: true,
    // route: 'screens/dashboard'
    permission: 'dashboardDrawer',
    route: ''
  },
  {
    displayName: 'USER MANAGEMENT',
    iconName: 'user_management',
    route: 'screens/users',
    permission: 'userManagementDrawer',
    // route: 'screens/user-profile'
  },
  {
    displayName: 'TRIP MANAGEMENT',
    iconName: 'trip',
    route: 'screens/triplist',
    permission: 'tripManagementDrawer',
  },
  {
    displayName: 'VEHICLE MANAGEMENT',
    iconName: 'vehicle_management',
    route: 'screens/vehiclemanagement',
    permission: 'vehicleManagementDrawer',
  },
  {
    displayName: 'Device Management',
    iconName: 'icon-device-management',
    route: 'screens/device-management',
    // permission: 'deviceManagementDrawer',
  },
  {
    displayName: 'Remote Diagnostics',
    iconName: 'icon-remote-diagnostics',
    route: 'screens/remote-diagnostic',
    // permission: 'remoteDiagnosticsDrawer',
  },
  {
    displayName: 'Over The Air Updates',
    iconName: 'icon-ota-updates',
    route: 'screens/ota-updates',
    // permission: 'otaUpdatesDrawer',
  },
  {
    displayName: 'FLEET MANAGEMENT',
    iconName: 'Fleet_Management',
    route: 'screens/fleetmanagement',
    permission: 'fleetManagementDrawer'
  },
  /* {
    displayName: 'FLEET MANAGEMENT',
    iconName: 'Fleet_Management',
    route: 'screens/fleetmanagement/depotlist',
    permission: 'fleetManagementDepotDrawer'
  }, */
  {
    displayName: 'FIRMWARE MANAGEMENT',
    iconName: 'firmware',
    route: 'screens/firmware',
    permission: 'firmwareManagementDrawer'
  },
  {
    displayName: 'CONFIGURATION MANAGEMENT',
    iconName: 'configuration_management',
    route: 'screens/configurationmanagement',
    disabled: true,
    permission: 'configurationManagementDrawer'
  },
  {
    displayName: 'CONTRACT MANAGEMENT',
    iconName: 'contract_management',
    route: 'screens/contract-management',
    permission: 'contractManagementDrawer'
  },
  {
    displayName: 'DOCUMENTS UPLOAD',
    iconName: 'documents_upload',
    route: 'screens/documents-upload',
    permission: 'documentsUploadDrawer'
  },
  {
    displayName: 'SOFTWARE MANAGEMENT',
    iconName: 'software_management',
    route: 'screens/software-management',
    permission: 'softwareManagementDrawer'
  },
  {
    displayName: 'TEMPLATE CONFIGURATIONS',
    iconName: 'template_configurations',
    route: 'screens/template-configurations',
    permission: 'templateConfigurationsDrawer'
  },
  {
    displayName: 'FAQs',
    iconName: 'FAQs',
    disabled: true,
    route: '',
    permission: 'dashboardDrawer'
  },
  {
    displayName: 'SETTINGS',
    iconName: 'settings',
    disabled: true,
    route: '',
    permission: 'settingsDrawer'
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

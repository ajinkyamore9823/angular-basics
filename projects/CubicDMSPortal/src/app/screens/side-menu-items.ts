/*
    // jscpd:ignore-start
  */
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

/*
    // jscpd:ignore-end
  */
export const navItems: NavItem[] = [
  {
    displayName: 'DASHBOARD',
    iconName: 'dashboard',
    disabled: false,
    route: 'screens/fleet-mgmt/fleet-overview',
    permission: 'dashboardDrawer'
  }
];

/*
    // jscpd:ignore-start
  */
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
/*
    // jscpd:ignore-end
  */
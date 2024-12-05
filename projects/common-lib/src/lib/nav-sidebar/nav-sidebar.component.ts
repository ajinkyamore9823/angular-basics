import { Component, OnInit, ViewChild } from '@angular/core';
import { IntercomService } from '../services/intercom.service';
import { UserDTO } from 'api-lib';
import { Router } from '@angular/router';
import { MenuService } from '../services/menu.service';
import { CdkAccordion } from '@angular/cdk/accordion';

@Component({
  selector: 'app-nav-sidebar',
  templateUrl: './nav-sidebar.component.html',
  styleUrls: ['./nav-sidebar.component.scss'],
})

export class NavSidebarComponent implements OnInit {
  activeGroupIndex: number | null = null;
  mode: any;
  user: UserDTO | any;
  children: any = [];
  navItems: any = [];
  showMenuForDashboard: boolean = false;
  openSidebarBool = false;


  mockMenuGroup1 = [
    {
      "menuGroupId": 1,
      "groupName": "Dashboard",
      "imageUrl": "assets/img/Dashboard.svg",
      "toolTip": "Dashboard",
      "menuDisplayNameKey": "K_MENU_DASHBOARD",
      "menuItems": [{
        "menuId": 13,
        "menuName": "Dashboard",
        "pathUrl": "/screens/fleet-mgmt/fleet-overview",
        "menuDisplayNameKey": "K_MENU_DASHBOARD",
        "authorities": ["dashboard:view-dashboard"]
      }]
    },
    {
      "menuGroupId": 4,
      "groupName": "Device Management",
      "imageUrl": "assets/img/Device.svg",
      "toolTip": "Device Management",
      "menuDisplayNameKey": "K_MENU_DEVICE_MANAGEMENT",
      "menuItems": [{
        "menuId": 3,
        "menuName": "Device Type Management",
        "pathUrl": "/screens/device-mgmt/device-type",
        "menuDisplayNameKey": "K_MENU_DEVICE_TYPE_MANAGEMENT",
        "authorities": ["device-types:create-device-type", "device-types:update-device-type", "device-types:view-all-device-types"]
      }, {
        "menuId": 4,
        "menuName": "Device Group Management",
        "pathUrl": "/screens/device-mgmt/view-device-group",
        "menuDisplayNameKey": "K_MENU_DEVICE_GROUP_MANAGEMENT",
        "authorities": ["device-groups:create-device-group", "device-groups:view-device-groups", "device-groups:update-device-group", "device-groups:view-all-device-groups", "device-groups:delete-device-group"]
      }, {
        "menuId": 5,
        "menuName": "Device Monitoring",
        "pathUrl": "/screens/device-mgmt/view-device-monitoring",
        "menuDisplayNameKey": "K_MENU_DEVICE_MONITORING",
        "authorities": ["devices:view-devices", "devices:view-all-devices", "devices:create-device", "writebacks:execute-command", "writebacks:view-all-command-definitions", "writebacks:update-command-definition", "writebacks:view-command-status", "writebacks:create-command-definition", "writebacks:view-all-command-status", "devices:abandon-device", "devices:deactivate-device"]
      },
      {
        "menuId": 35,
        "menuName": "Generate Device Certificate",
        "pathUrl": "/screens/device-mgmts/generate-certificate",
        "menuDisplayNameKey": "K_MENU_GENERATE_CERTIFICATE",
        "authorities": ["certificate-management:generate-certificate"]
      },
      {
        "menuId": 36,
        "menuName": "Download Device Certificate",
        "pathUrl": "/screens/device-mgmts/download-certificate",
        "menuDisplayNameKey": "K_MENU_DOWNLOAD_CERTIFICATE",
        "authorities": ["certificate-management:download-certificate"]
      }]
    },
    {
      "menuGroupId": 10,
      "groupName": "Vehicle Management",
      "imageUrl": "assets/img/Vehicle.svg",
      "toolTip": "Vehicle Management",
      "menuDisplayNameKey": "K_MENU_ROUTE_MANAGEMENT",
      "menuItems": [{
        "menuId": 32,
        "menuName": "Vehicle Monitoring",
        "pathUrl": "/screens/vehicle-mgmt/vehicle-monitoring",
        "menuDisplayNameKey": "K_MENU_VEHICLE_MONITORING",
        "authorities": ["asset-tracking:view-all-asset-location", "asset-tracking:start-tracking-session", "asset-tracking:view-tracking-schedule", "asset-tracking:create-tracking-session-for-group", "asset-tracking:view-all-tracking-schedule", "asset-tracking:view-tracking-schedule-for-group", "asset-tracking:create-tracking-schedule", "asset-tracking:view-all-tracking-sessions", "asset-tracking:view-tracking-session", "asset-tracking:stop-tracking-sessions", "asset-tracking:stop-group-tracking-schedule", "asset-tracking:view-all-tracking-schedules", "asset-tracking:stop-tracking-schedule", "asset-tracking:stop-tracking-session"]
      }, {
        "menuId": 33,
        "menuName": "Vehicle Geofence",
        "pathUrl": "/screens/vehicle-mgmt/vehicle-geofence",
        "menuDisplayNameKey": "K_MENU_VEHICLE_GEOFENCE",
        "authorities": ["geofence:update-geofence-config", "geofence:delete-geofence-config", "geofence:create-geofence-config", "geofence:activate-geofence-config", "geofence:deactivate-geofence-config"]
      }, {
        "menuId": 34,
        "menuName": "Digital Twin",
        "pathUrl": "/screens/vehicle-mgmt/digital-twin",
        "menuDisplayNameKey": "K_MENU_DIGITAL_TWIN",
        "authorities": [""]
      }]
    },
    {
      "menuGroupId": 9,
      "groupName": "Driver Management",
      "imageUrl": "assets/img/Fleet.svg",
      "toolTip": "Driver Management",
      "menuDisplayNameKey": "K_MENU_DRIVER_MANAGEMENT",
      "menuItems": [{
        "menuId": 20,
        "menuName": "Driver Monitoring",
        "pathUrl": "/screens/driver-mgmt/driver-monitoring",
        "menuDisplayNameKey": "K_MENU_DRIVER_MANAGEMENT",
        "authorities": ["driver-management:view-driver-score-dashboard"]
      },
      {
        "menuId": 14,
        "menuName": "Route Planning",
        "pathUrl": "/screens/driver-mgmt/dashboard-planned-trip",
        "menuDisplayNameKey": "K_MENU_ROUTE_PLANNING",
        "authorities": ["Trip planning : trip dashboard"]
      },]
    },
    {
      "menuGroupId": 5,
      "groupName": "Remote Software Management",
      "imageUrl": "assets/img/Software.svg",
      "toolTip": "Software Management",
      "menuDisplayNameKey": "K_MENU_SOFTWARE_MANAGEMENT",
      "menuItems": [
        {
          "menuId": 8,
          "menuName": "Binary File Upload",
          "pathUrl": "/screens/remote-software-management/binary-packages",
          "menuDisplayNameKey": "K_MENU_BINARY_FILE_UPLOAD",
          "authorities": ["file-mgmt:view-binary-files", "file-mgmt:upload-binary-file"]
        },
        {
          "menuId": 9,
          "menuName": "Package Version Management",
          "pathUrl": "/screens/remote-software-management/software-version-packages",
          "menuDisplayNameKey": "K_MENU_PACKAGE_VERSION_MANAGEMENT",
          "authorities": ["file-mgmt:create-package-version", "file-mgmt:update-package-version", "file-mgmt:view-package-versions"]
        },
        {
          "menuId": 7,
          "menuName": "Package Management",
          "pathUrl": "/screens/remote-software-management/packages",
          "menuDisplayNameKey": "K_MENU_PACKAGE_MANAGEMENT",
          "authorities": ["packages:create-content", "packages:view-contents", "packages:create-package", "packages:update-package", "packages:view-all-packages", "packages:view-packages", "packages:update-content", "packages:view-all-contents", "packages:upload-content", "packages:approve-package"]
        },
        {
          "menuId": 6,
          "menuName": "Software Campaign Management",
          "pathUrl": "/screens/remote-software-management/software-list",
          "menuDisplayNameKey": "K_MENU_SOFTWARE_CAMPAIGN_MANAGEMENT",
          "authorities": ["campaigns:create-campaign", "campaigns:start-campaign", "campaigns:cancel-campaign", "campaigns:view-all-campaigns", "campaigns:view-campaigns", "campaigns:approve-campaign", "campaigns:update-campaign"]
        }]
    },
    {
      "menuGroupId" : 17,
      "groupName" : "Analytics",
      "imageUrl" : "assets/img/Analytics.svg",
      "toolTip" : "Analytics",
      "menuDisplayNameKey" : "K_MENU_ANALYTICS",
      "menuItems" : [ {
        "menuId" : 37,
        "menuName" : "Usage Behaviour Report",
        "pathUrl" : "/screens/analytics/usage-dashboard",
        "menuDisplayNameKey" : "K_MENU_USAGE-DASHBOARD",
        "authorities" : ["usage-behaviour:view-dashboard"]
      },
      {
        "menuId" : 38,
        "menuName" : "Path Analysis",
        "pathUrl" : "/screens/analytics/path-analysis",
        "menuDisplayNameKey" : "K_MENU_PATH-ANALYSIS",
        "authorities" : ["path-analysis:view-path-analysis"]
      }]
    },
    {
      "menuGroupId": 123,
      "groupName": "Identity and Governance",
      "imageUrl": "assets/img/User.svg",
      "toolTip": "Identity and Governance",
      "menuDisplayNameKey": "K_MENU_DATA_SCIENCE",
      "menuItems": [{
        "menuId": 12,
        "menuName": "Customer Management",
        "pathUrl": "/screens/identity-and-governance/customer-details",
        "menuDisplayNameKey": "K_MENU_CUSTOMER_MANAGEMENT",
        "authorities": ["customers:create-customer", "customers:manage-customer-access", "customers:view-customers", "customers:view-all-customers", "customers:update-customer"]
      },
      {
        "menuId": 1,
        "menuName": "User Management",
        "pathUrl": "/screens/identity-and-governance/user-details",
        "menuDisplayNameKey": "K_MENU_USER_MANAGEMENT",
        "authorities": ["users:user-activation", "users:view-all-users", "users:view-user-profile", "users:role-mapping", "users:create-user", "users:update-user"]
      },
      {
        "menuId": 244,
        "menuName": "Role Management",
        "pathUrl": "/screens/identity-and-governance/role-privileges",
        "menuDisplayNameKey": "K_MENU_ROLE_MANAGEMENT",
        "authorities": ["roles:view-all-roles", "roles:view-my-roles", "roles:create-role", "roles:update-role"]
      }]
    },
    {
      "menuGroupId": 14,
      "groupName": "Data Science",
      "imageUrl": "assets/img/data-science-menu.svg",
      "toolTip": "Data Science",
      "menuDisplayNameKey": "K_MENU_DATA_SCIENCE",
      "menuItems": [{
        "menuId": 16,
        "menuName": "EV Range Prediction",
        "pathUrl": "/screens/data-science/battery-range-prediction",
        "menuDisplayNameKey": "K_MENU_EV_RANGE_PREDICTION",
        "authorities": ["ev-battery-range:battery-range-prediction-details"]
      }, {
        "menuId": 17,
        "menuName": "Fleet Insights - Battery",
        "pathUrl": "/screens/data-science/fleet-insights",
        "menuDisplayNameKey": "K_MENU_FLEET_INSIGHTS_BATTERY",
        "authorities": ["ev-battery-range:fleet-insights-battery"]
      }, {
        "menuId": 18,
        "menuName": "Vehicle Insights - Battery",
        "pathUrl": "/screens/data-science/vehicle-insights",
        "menuDisplayNameKey": "K_MENU_VEHICLE_INSIGHTS_BATTERY",
        "authorities": ["ev-battery-range:vehicle-insights-battery"]
      }, {
        "menuId": 25,
        "menuName": "Li-ion Battery",
        "pathUrl": "/screens/data-science/li-ion-battery",
        "menuDisplayNameKey": "K_MENU_LI_ION_BATTERY",
        "authorities": ["Model Training - Li-ion:vehicle-insights-battery"]
      }, {
        "menuId": 30,
        "menuName": "Electric Power Steering",
        "pathUrl": "/screens/data-science/electric-power-steering",
        "menuDisplayNameKey": "K_MENU_ELECTRIC_POWER_STEERING",
        "authorities": ["Trip Management-Electric Power Steering"]
      }]
    },
  ];
  // @ViewChild(CdkAccordion) cdkSideNav = CdkAccordion;
  constructor(
    private intercom: IntercomService,
    public router: Router,
    private menuService: MenuService
  ) { }

  ngOnInit(): void {
    this.menuService.getMenuData().subscribe((dynamicMenuData) => {
    //  console.log('Received Dynamic Menu Data:', dynamicMenuData);
      if (dynamicMenuData && dynamicMenuData.user && dynamicMenuData.user.menuGroups) {
     //   console.log('Dynamic Menu Data:', dynamicMenuData.user.menuGroups);
        this.populateNavItems(dynamicMenuData.user.menuGroups);
      }
    });
  }


  populateNavItems(menuGroups: any[]): void {
  //  console.log('Menu Groups:', menuGroups);
    this.navItems = [];
    if (!menuGroups || !Array.isArray(menuGroups)) {
      console.error('Invalid or empty menu groups.');
      return;
    }
    this.navItems = this.mockMenuGroup1.map((group) => {
     // console.log('Processing group:', group);
      if (!group.menuItems || !Array.isArray(group.menuItems)) {
        console.error('Invalid or empty menu items for group:', group);
        return null;
      }
      return {
        mode: group.menuGroupId,
        tooltip: group.toolTip,
        img: group.imageUrl,
        menu_name: group.groupName,
        showMenu: false,
        onClick: () => { },
        children: group.menuItems.map((menuItem) => {
          if (!menuItem) {
            console.error('Invalid or undefined menuItem in group:', group);
            return null;
          }
          return {
            mode: menuItem.menuId,
            tooltip: menuItem.menuName,
            link: menuItem.pathUrl,
            authorities: menuItem.authorities
          };
        }).filter(item => item !== null),
      };
    });
    this.navItems = this.navItems.filter(item => item !== null);



    console.log('***************** -> ',this.navItems);
    
  }

  checkLocalStorage(item) {
    this.intercom.setPersist('selectedDevice', undefined);
    this.intercom.setPersist('selectionCustomer', undefined);
    this.menuService.setClickedMenuItemAuthorities(item.authorities);
    const clickedMenuItemAuthorities = this.menuService.getClickedMenuItemAuthorities();
   // console.log('Clicked menu item authorities in component:', clickedMenuItemAuthorities);
  }

  isActiveGroup(group: any): boolean {
    return group.children.some(child => this.router.isActive(child.link, false));
  }

  showMenu(node: string) {
    this.navItems.forEach((item) => {
      if (item.mode === node) {
        item.showMenu = !item.showMenu;
      } else {
        item.showMenu = false;
      }
    });
  }

  hideMenu(node: string) {
    this.navItems.forEach((item) => {
      if (item.mode === node) {
        item.showMenu = false;
      }
    });
  }

  openSideBar() {
    this.openSidebarBool = true;
  }

  closeSideBar() {
    this.openSidebarBool = false;
  }

}
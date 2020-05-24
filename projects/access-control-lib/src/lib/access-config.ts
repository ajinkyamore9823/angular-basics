import {Roles} from 'common-lib';

/**
 * Screens defined for route access and feature permission
 */
export interface Screens {
  dashboard?: Views;
  firmwareManagement?: Views;
  deviceManagement?: Views;
  remoteDiagnostics?: Views;
  otaUpdates?: Views;
  tripManagement?: Views;
  policyDecline?: Views;
  policyAcceptance?: Views;
  fleetManagement?: Views;
  configurationManagement?: Views;
  documentsUpload?: Views;
  softwareManagement?: Views;
  vehicleManagement?: Views;
  userManagement?: Views;
  viewPolicy?: Views;
  documents?: Views;
  common?: Views;
  settings?: Views;
  contractMangement?: Views;
  templateConfigurations: Views;
}

/**
 * Views access interface
 */
export interface Views {
  routesAccess?: (Roles)[] | null;
  routesAccessToSystemAdmin?: (Roles)[] | null;
  featurePermissions: {}[] | null;
}

/**
 * ScreenAccess Constant is defined to configure user access to screens and features
 * as per there role.
 * Enum : Roles  - is defined to fetch user roles assigned to portals.
 * Keys : routesAccess  - specific roles will be able to access specified routes.
 * Keys : featurePermissions - lists the feature accessed by each module.
 *                           - roles across features will only be able to access it.
 */
export const ScreenAccess: Screens = {
  userManagement: { // User Management Module
    routesAccess: [Roles.SYSTEM_ADMIN, Roles.FLEET_ADMIN], // , Roles.FLEET_MANAGER
    routesAccessToSystemAdmin: [Roles.SYSTEM_ADMIN],
    featurePermissions: [
      // Side Menu visibility permission.
      { userManagementDrawer: [Roles.SYSTEM_ADMIN, Roles.FLEET_ADMIN] }, // , Roles.FLEET_MANAGER
      // Add new user feature.
      { addNewUser: [Roles.SYSTEM_ADMIN, Roles.FLEET_ADMIN] },
      // Add user as per role access.
      { addAccountManager: [] },
      { addAfterSalesManager: [Roles.SYSTEM_ADMIN] },
      { addDataScientist: [] },
      { addSystemAdmin: [Roles.SYSTEM_ADMIN] },
      { addFleetAdmin: [Roles.SYSTEM_ADMIN, Roles.FLEET_ADMIN] },
      { addFleetManager: [] }, // Roles.FLEET_ADMIN
      { addDriver: [] }, // Roles.FLEET_ADMIN, Roles.FLEET_MANAGER
      // Edit user as per role access.
      { editAccountManager: [] },
      { editAfterSalesManager: [Roles.SYSTEM_ADMIN] },
      { editDataScientist: [] },
      { editSystemAdmin: [Roles.SYSTEM_ADMIN] },
      { editFleetAdmin: [Roles.FLEET_ADMIN] },
      { editFleetManager: [] }, // Roles.FLEET_ADMIN
      { editDriver: [] }, // Roles.FLEET_ADMIN, Roles.FLEET_MANAGER
      // View user profile as per role access.
      { viewAccountManager: [] },
      { viewAfterSalesManager: [Roles.SYSTEM_ADMIN] },
      { viewDataScientist: [] },
      { viewSystemAdmin: [Roles.SYSTEM_ADMIN] },
      { viewFleetAdmin: [Roles.FLEET_ADMIN, Roles.SYSTEM_ADMIN, Roles.FLEET_MANAGER] },
      { viewFleetManager: [] }, // Roles.FLEET_ADMIN, Roles.FLEET_MANAGER
      { viewDriver: [] }, // Roles.FLEET_ADMIN, Roles.FLEET_MANAGER
      // Delete user as per role access.
      { deleteAccountManager: [Roles.SYSTEM_ADMIN] },
      { deleteAfterSalesManager: [Roles.SYSTEM_ADMIN] },
      { deleteDataScientist: [Roles.SYSTEM_ADMIN] },
      { deleteSystemAdmin: [Roles.SYSTEM_ADMIN] },
      { deleteFleetAdmin: [Roles.SYSTEM_ADMIN, Roles.FLEET_ADMIN, Roles.FLEET_MANAGER] },
      { deleteFleetManager: [] }, // Roles.FLEET_ADMIN
      { deleteDriver: [] }, // Roles.FLEET_ADMIN, Roles.FLEET_MANAGER
      // Deactivate user as per role access.
      { deactivateAccountManager: [Roles.SYSTEM_ADMIN] },
      { deactivateAfterSalesManager: [Roles.SYSTEM_ADMIN] },
      { deactivateDataScientist: [Roles.SYSTEM_ADMIN] },
      { deactivateSystemAdmin: [Roles.SYSTEM_ADMIN] },
      { deactivateFleetAdmin: [Roles.SYSTEM_ADMIN, Roles.FLEET_ADMIN] },
      { deactivateFleetManager: [] }, // Roles.FLEET_ADMIN
      { deactivateDriver: [] }, // Roles.FLEET_ADMIN, Roles.FLEET_MANAGER,
      { selfDelete: []}
    ]
  },
  firmwareManagement: { // Firmware Management Module
    routesAccess: [],
    featurePermissions: [
      // Side Menu visibility permission
      { firmwareManagementDrawer: [] },
    ]
  },
  deviceManagement: { // Device Management Module
    // routesAccess: [Roles.ACCOUNT_MANAGER, Roles.AFTER_SALES_MANAGER, Roles.SYSTEM_ADMIN, Roles.FLEET_ADMIN, Roles.FLEET_MANAGER,
    // Roles.DRIVER, Roles.PRIVACY_OFFICER],
    routesAccess: [],
    featurePermissions: [
      // Side Menu visibility permission
      { deviceManagementDrawer: [] },
      { viewVehicleList: [] },
      { viewDeviceList: [] }
    ]
  },
  remoteDiagnostics: { // Remote Diagnostics Module
    routesAccess: [],
    featurePermissions: [
      // Side Menu visibility permission
      { remoteDiagnosticsDrawer: [] },
      { viewVehicleDtcList: [] },
      { viewDtcList: [] }
    ]
  },
  otaUpdates: {
    routesAccess: [],
    featurePermissions: [
      { otaUpdatesDrawer: []},
      { viewVehicleOtaList: [] }
    ]
  },
  vehicleManagement: { // Device Management Module
    routesAccess: [Roles.FLEET_ADMIN, Roles.FLEET_MANAGER],
    featurePermissions: [
      // Side Menu visibility permission
      { vehicleManagementDrawer: [Roles.FLEET_ADMIN, Roles.FLEET_MANAGER] },
    ]
  },
  tripManagement: { // Trip Management Module
    routesAccess: [],
    featurePermissions: [
      // Side Menu visibility permission
      { tripManagementDrawer: [] },
    ]
  },
  fleetManagement: { // Fleet Management Module
    routesAccess: [Roles.ACCOUNT_MANAGER, Roles.AFTER_SALES_MANAGER, Roles.SYSTEM_ADMIN,
      Roles.DRIVER, Roles.PRIVACY_OFFICER],
    featurePermissions: [
      // Side Menu visibility permission Pioneer Portal
      { fleetManagementDrawer: [Roles.ACCOUNT_MANAGER, Roles.AFTER_SALES_MANAGER, Roles.SYSTEM_ADMIN,
        Roles.DRIVER, Roles.PRIVACY_OFFICER] },
      // Side Menu visibility permission Fleet Portal
      { fleetManagementDepotDrawer: [] },
    ]
  },
  configurationManagement: { // Configuration Management Module
    routesAccess: [],
    featurePermissions: [
      // Side Menu visibility permission
      { configurationManagementDrawer: [] },
    ]
  },
  documentsUpload: { // documents upload Module
    routesAccess: [ Roles.SYSTEM_ADMIN, Roles.FLEET_ADMIN, Roles.FLEET_MANAGER],
    featurePermissions: [
      // Side Menu visibility permission
      { documentsUploadDrawer: [Roles.SYSTEM_ADMIN, Roles.FLEET_ADMIN, Roles.FLEET_MANAGER] },
    ]
  },
  softwareManagement: { // Software Management Module
    routesAccess: [Roles.SYSTEM_ADMIN],
    featurePermissions: [
      // Side Menu visibility permission
      { softwareManagementDrawer: [Roles.SYSTEM_ADMIN] },
    ]
  },
  dashboard: { // Dashboard Module
    routesAccess: [],
    featurePermissions: [
      // Side Menu visibility permission
      { dashboardDrawer: [Roles.FLEET_ADMIN, Roles.SYSTEM_ADMIN] },
    ]
  },
  settings: { // Settings Module
    routesAccess: [],
    featurePermissions: [
      // Side Menu visibility permission
      { settingsDrawer: [] }
    ]
  },
  common: { // Common Permissions
    routesAccess: [],
    featurePermissions: [
      // Side Menu visibility permission
      {accessToAll: [Roles.SYSTEM_ADMIN, Roles.FLEET_ADMIN, Roles.FLEET_MANAGER, Roles.ACCOUNT_MANAGER, Roles.AFTER_SALES_MANAGER,
                          Roles.DRIVER, Roles.PRIVACY_OFFICER]}
    ]
  },
  contractMangement: { // Device Management Module
    routesAccess: [Roles.SYSTEM_ADMIN],
    featurePermissions: [
      // Side Menu visibility permission
      { contractManagementDrawer: [Roles.SYSTEM_ADMIN] },
    ]
  },
  templateConfigurations: {
    routesAccess: [Roles.SYSTEM_ADMIN],
    featurePermissions: [
      // Side Menu visibility permission
      { templateConfigurationsDrawer: [Roles.SYSTEM_ADMIN] },
    ]
  }
};

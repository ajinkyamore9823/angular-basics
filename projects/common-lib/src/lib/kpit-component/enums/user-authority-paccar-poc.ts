export const UserAuthorityPaccarPoc = Object.freeze({
  PUBLIC: {
    ALL_ACCESS: "access:everyone"
  },
  ROLE: {
    CREATE_ROLE: "roles:create-role",
    UPDATE_ROLE: "roles:update-role",
    VIEW_ALL_ROLES: "roles:view-all-roles",
  },
  USER: {
    CREATE_USER: "users:create-user",
    UPDATE_USER: "users:update-user",
    VIEW_ALL_USERS: "users:view-all-users",
    USER_ACTIVATION: "users:user-activation",
    INVITE_USER:'users:invite-users'
  },
  CUSTOMER: {
    CREATE_CUSTOMER: "customers:create-customer",
    UPDATE_CUSTOMER: "customers:update-customer",
    VIEW_ALL_CUSTOMERS: "customers:view-all-customers",
    UPDATE_CUSTOMER_MAPPING : "customers:update-customer-mapping",
    VIEW_CUSTOMER_ACCOUNT:'customers:view-customer-details',
    VIEW_USER:'customers:view-users',
    VIEW_INVITATION_FAILURE:'customers:view-invitation-failures',
    DOWNLOAD_EULA_DOCUMENT:'customers:download-eula-document'
  },
  DEVICE: {
    VIEW_COMMAND_STATUS: "writebacks:view-command-status",
    CREATE_DEVICE_TYPE: "device-types:create-device-type",
    UPDATE_DEVICE_TYPE: "device-types:update-device-type",
    VIEW_ALL_DEVICE_TYPES: "device-types:view-all-device-types",
    CREATE_DEVICE: "devices:create-device",
    VIEW_ALL_DEVICES: "devices:view-all-devices",
    VIEW_DEVICES: "devices:view-devices",
    DEACTIVATE_DEVICE: "devices:deactivate-device",
    ABANDON_DEVICE: "devices:abandon-device",
    CREATE_DEVICE_GROUP: "device-groups:create-device-group",
    UPDATE_DEVICE_GROUP: "device-groups:update-device-group",
    VIEW_ALL_DEVICE_GROUPS: "device-groups:view-all-device-groups",
    VIEW_DEVICE_GROUPS: "device-groups:view-device-groups",
    DELETE_DEVICE_GROUP: "device-groups:delete-device-group",
    CREATE_COMMAND_DEFINITION: "writebacks:create-command-definition",
    UPDATE_COMMAND_DEFINITION: "writebacks:update-command-definition",
    VIEW_ALL_COMMAND_DEFINITION: "writebacks:view-all-command-definitions",
    EXECUTE_COMMAND: "writebacks:execute-command",
    VIEW_ALL_COMMAND_STATUS: "writebacks:view-all-command-status",
    VIEW_TCU: "devices:tcu-view-devices",
    VIEW_BMS:"devices:bms-view-devices",
    VIEW_SCM:"devices:scm-view-devices"
  },
  VEHICLE: {
    CREATE_VEHICLE_TYPE: "vehicle-type:create-vehicle-type",
    UPDATE_VEHICLE_TYPE: "vehicle-type:update-vehicle-type",
    VIEW_VEHICLE_TYPE: "vehicle-type:view-vehicle-type",
    VIEW_VEHICLES_LIST_AND_SUMMARY:'vehicle:vehicle:read',
    PROCESS_DATA_LOGGER_FOR_DATA_EXPORT:'data-export:process-data',
    VIEW_STATUS:'vehicle:view-status',
    VIEW_VEHICLE_INFO:'vehicle:view-vehicle-info',
    VIEW_DATA_LOGGER:'vehicle:view-datalogger',
    VIEW_EVENTS:'vehicle:view-events',
    VIEW_ACTIVE_FAULTS:'vehicle:view-active-faults',
    VIEW_FAULT_HISTORY:'vehicle:view-fault-history',
    VIEW_OTA_HISTORY:'vehicle:view-ota-history',
    VIEW_UDS:'vehicle:view-ota-uds',
    VIEW_DATA_EXPORT:'vehicle:view-data-export',
    VIEW_ANALYTICS:'vehicle:view-analytics',
    VIEW_VEHICLE_SUMMARY:'vehicle:view-summary'
  },
  PACKAGES: {
    CREATE_S_W_PACKAGE: "packages:create-package",
    UPDATE_PACKAGE: "packages:update-package",
    VIEW_S_W_PACKAGE_LIST_AND_SUMMARY: "packages:view-all-packages",
    APPROVE_S_W_PACKAGE: "packages:approve-package",
  },
  CAMPAIGNS: {
    CREATE_CAMPAIGN: "campaigns:create-campaign",
    UPDATE_CAMPAIGN: "campaigns:update-campaign",
    APPROVE_CAMPAIGN: "campaigns:approve-campaign",
    VIEW_CAMPAIGN_LIST_AND_SUMMARY: "campaigns:view-all-campaigns",
  },
  DL_CAMAPIGNS: {
    VIEW_CAMPAIGN_LIST_AND_SUMMARY: "configcampaigns:view-all-campaigns",
    CREATE_DATA_LOGGING_CAMPAIGN: "configcampaigns:create-campaign",
    APPROVE_DATA_LOGGING_CAMPAIGN: "configcampaigns:approve-campaign",
    UPDATE_CONFIGURATION_CAMPAIGN: "configcampaigns:update-campaign",
  },
  CERTIFICATE: {
    VIEW_CERTIFICATE: "certificate:view-all-reports",
    UPLOAD_CERTIFICATES: "certificate:upload-certificate",
  },
  PROFILE: {
    VIEW_USER_PROFILE: "users:view-user-profile",
    MAP_USER_ROLES: "users:role-mapping",
    VIEW_ROLES_AND_PRIVILEGES: "roles:view-my-roles",
    VIEW_CUSTOMERS: "customers:view-customers",
    MANAGE_CUSTOMER: "customers:manage-customer-access",
    VIEW_DEVICE: "devices:view-devices",
    VIEW_PACKAGES: "packages:view-packages",
    VIEW_USER_CAMPAIGNS: "campaigns:view-campaign",
    INTERNAL_HOME: "dashboard:view-dashboard",
    READ_NOTIFICATION: "notifications:read-notification",
    VIEW_ALL_NOTIFICATION: "notifications:view-all-notification",
    UPDATE_NOTIFICATION: "notifications:update-notification",
    VIEW_CONFIGURATIONS: "configurations:view-configurations",
    VIEW_CONFIGURATION_CAMPAIGNS: "configcampaigns:view-campaigns",
  },
  DL_CONFIGURATION: {
    VIEW_CONFIGURATION_LIST_AND_SUMMARY:
      "configurations:view-all-configurations",
    APPROVE_DATA_LOGGING_CONFIGS: "configurations:approve-configuration",
  },
  MASTER_DATA: {
    VIEW_MASTER_DATA: "mdm:view-all-master-data",
    UPLOAD_MASTER_DATA: "mdm:upload-master-data",
    UPLOAD_UDS_DATA: "mdm:upload-uds-master-data",
    VIEW_UDS_DATA: "mdm:view-all-uds-master-data",
  },
  ASSET_TRACKING:{
    'VIEW_ALL_ASSET_LOCATION': 'asset-tracking:view-all-asset-location',
    'VIEW_TRACKING_SCHEDULE_FOR_GROUP': 'asset-tracking:view-tracking-schedule-for-group',
    'VIEW_ALL_TRACKING_SCHEDULE': 'asset-tracking:view-all-tracking-schedule',
    'CREATE_TRACKING_SESSION_FOR_GROUP': 'asset-tracking:create-tracking-session-for-group',
    'STOP_GROUP_TRACKING_SCHEDULE': 'asset-tracking:stop-group-tracking-schedule',
    'STOP_TRACKING_SESSIONS': 'asset-tracking:stop-tracking-sessions',
    'VIEW_TRACKING_SESSION': 'asset-tracking:view-tracking-session',
    'VIEW_ALL_TRACKING_SESSIONS': 'asset-tracking:view-all-tracking-sessions',
    'START_TRACKING_SESSION': 'asset-tracking:start-tracking-session',
    'VIEW_TRACKING_SCHEDULE': 'asset-tracking:view-tracking-schedule',
    'CREATE_TRACKING_SCHEDULE': 'asset-tracking:create-tracking-schedule',
    'VIEW_ALL_TRACKING_SCHEDULES': 'asset-tracking:view-all-tracking-schedules',
    'STOP_TRACKING_SCHEDULE': 'asset-tracking:stop-tracking-schedule',
    'STOP_TRACKING_SESSION': 'asset-tracking:stop-tracking-session'
},
GEOFENCE:{
    'CREATE_GEOFENCE_CONFIG': 'geofence:create-geofence-config',
    'DELETE_GEOFENCE_CONFIG': 'geofence:delete-geofence-config',
    'ACTIVATE_GEOFENCE_CONFIG': 'geofence:activate-geofence-config',
    'DEACTIVATE_GEOFENCE_CONFIG': 'geofence:deactivate-geofence-config',
    'UPDATE_GEOFENCE_CONFIG': 'geofence:update-geofence-config'
},

OTA_Software:{
  'VIEW_TCU' :'ota-update:tcu-view-details',
  'VIEW_SCM' :'ota-update:scm-view-details',
  'CUSTOMER_Approval' :'ota-update:customer-approval-scm',
  'VIEW_ACCORDION':'ota-update:view-device-details'
}
});

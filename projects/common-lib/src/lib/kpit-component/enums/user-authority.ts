export const UserAuthority = Object.freeze({
    ROLE:{
        'CREATE_ROLE':"roles:create-role",
        'UPDATE_ROLE':"roles:update-role",
        'VIEW_ALL_ROLES':'roles:view-all-roles',
        'View_MY_ROLE':'roles:view-my-roles'
    },
    USER:{
        'CREATE_USER':"users:create-user",
        'UPDATE_USER':"users:update-user",
        'VIEW_ALL_USERS':"users:view-all-users",
        'VIEW_USER_PROFILE':"users:view-user-profile",
        'ROLE_MAPPING':"users:role-mapping",
        'USER_ACTIVATION':"users:user-activation"
    },
    CUSTOMER:{
        'CREATE_CUSTOMER':"customers:create-customer",
        'UPDATE_CUSTOMER':"customers:update-customer",
        'VIEW_ALL_CUSTOMERS':"customers:view-all-customers",
        'VIEW_CUSTOMERS':"c ",
        'MANAGE_CUSTOMER_ACCESS':"customers:manage-customer-access"
    },
    DEVICE:{
        'VIEW_COMMAND_STATUS':"writebacks:view-command-status",
        'CREATE_DEVICE_TYPE':"device-types:create-device-type",
        'UPDATE_DEVICE_TYPE':"device-types:update-device-type",
        'VIEW_ALL_DEVICE_TYPES':"device-types:view-all-device-types",
        'CREATE_DEVICE':"devices:create-device",
        'VIEW_ALL_DEVICES':"devices:view-all-devices",
        'VIEW_DEVICES':"devices:view-devices",
        'DEACTIVATE_DEVICE':"devices:deactivate-device",
        'ABANDON_DEVICE':"devices:abandon-device",
        'CREATE_DEVICE_GROUP':"device-groups:create-device-group",
        'UPDATE_DEVICE_GROUP':"device-groups:update-device-group",
        'VIEW_ALL_DEVICE_GROUPS':"device-groups:view-all-device-groups",
        'VIEW_DEVICE_GROUPS':'device-groups:view-device-groups',
        'DELETE_DEVICE_GROUP':'device-groups:delete-device-group',
        'CREATE_COMMAND_DEFINITION':"writebacks:create-command-definition",
        'UPDATE_COMMAND_DEFINITION':"writebacks:update-command-definition",
        'VIEW_ALL_COMMAND_DEFINITION':'writebacks:view-all-command-definitions',
        'EXECUTE_COMMAND':'writebacks:execute-command',
        'VIEW_ALL_COMMAND_STATUS':"writebacks:view-all-command-status"
    },
    PACKAGES:{
        'CREATE_MANIFEST_TEMPLATE':"packages:create-manifest-template",
        'VIEW_MANIFEST_TEMPLATES':"packages:view-manifest-templates",
        'BASELINE_MANIFEST_TEMPLATE':"packages:baseline-manifest-template",
        'VIEW_CONTENTS':"packages:view-contents",
        'CREATE_PACKAGES':"packages:create-package",
        'UPDATE_PACKAGE':"packages:update-package",
        'VIEW_ALL_PACKAGES':"packages:view-all-packages",
        'VIEW_PACKAGES':"packages:view-packages",
        'CREATE_CONTENT':"packages:create-content",
        'UPDATE_CONTENT':"packages:update-content",
        'VIEW_ALL_CONTENTS':"packages:view-all-contents",
        'UPLOAD_CONTENT':"packages:upload-content",
        'APPROVE_PACKAGE':"packages:approve-package"
    },
    CAMPAIGNS:{
        'CREATE_CAMPAIGN':"campaigns:create-campaign",
        'UPDATE_CAMPAIGN':"campaigns:update-campaign",
        'APPROVE_CAMPAIGN':"campaigns:approve-campaign",
        'START_CAMPAIGN':"campaigns:start-campaign",
        'CANCEL_CAMPAIGN':"campaigns:cancel-campaign",
        'VIEW_ALL_CAMPAIGNS':"campaigns:view-all-campaigns",
        'VIEW_CAMPAIGNS':"campaigns:view-campaigns"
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
    DASHBOARD:{
        'VIEW_DASHBOARD': 'dashboard:view-dashboard'
    },
    FILE_MANAGEMENT:{
        'VIEW_BINARY_FILES': 'file-mgmt:view-binary-files',
        'UPLOAD_BINARY_FILE': 'file-mgmt:upload-binary-file',
        'VIEW_PACKAGE_VERSIONS': 'file-mgmt:view-package-versions',
        'CREATE_PACKAGE_VERSION': 'file-mgmt:create-package-version',
        'UPDATE_PACKAGE_VERSION': 'file-mgmt:update-package-version'
    },
    EV_BATTERY_RANGE:{
        'BATTERY_RANGE_PREDICTION_DETAILS': 'ev-battery-range:battery-range-prediction-details',
        'FLEET_INSIGHTS_BATTERY': 'ev-battery-range:fleet-insights-battery',
        'VEHICLE_INSIGHTS_BATTERY': 'ev-battery-range:vehicle-insights-battery'
    },
    FLEET_MANAGEMENT:{
        'VIEW_DASHBOARD': 'fleet-management:view-dashboard'
    },
    DRIVER_MANAGEMENT:{
        'VIEW_DRIVER_SCORE_DASHBOARD': 'driver-management:view-driver-score-dashboard'
    }

})
// Creating enum and interface for error configuration parameters to be used ahead

export enum ErrorType {
    ACCESS_DENIED = 'access-denied',
    UNABLE_TO_CONNECT = 'unable-to-connect',
    DATA_NOT_AVAILABLE = 'data-not-available',
    UNKNOWN_ERROR = 'unknown-error',
    PAGE_NOT_FOUND = 'page-not-found',
    NO_DRIVERS = 'no-drivers',
    NO_FLEET_MANAGERS = 'no-fleet-managers',
    NO_FLEET_ADMIN = 'no-fleet-admin',
    NO_MANUALS = 'no-manuals',
    NO_FAQS = 'no-faqs',
    NO_VEHICLES = 'no-vehicles',
    NO_DEVICES = 'no-devices',
    NO_APPLICATIONS = 'no-applications',
    NO_FIRMWARES = 'no-firmwares',
    NO_DOCUMENTS = 'no-documents'
}

export enum ErrorTypeMessages {
    ACCESS_DENIED_TITLE = 'Access Denied',
    ACCESS_DENIED_DESCRIPTION = 'You don\'t have permission to access',
    UNABLE_TO_CONNECT_TITLE = 'Unable to Connect',
    UNABLE_TO_CONNECT_DESCRIPTION = 'Internet connectivity seems to be down',
    UNABLE_TO_CONNECT_DESCRIPTION_1 = 'Please check if your device is connected to the internet<br />and try again.',
    DATA_NOT_AVAILABLE_TITLE = 'Data not available',
    DATA_NOT_AVAILABLE_DESCRIPTION = 'You don\'t have any data right now.',
    UNKNOWN_ERROR_TITLE = 'Unknown error',
    UNKNOWN_ERROR_DESCRIPTION = 'There seems to be an unexpected error.',
    UNKNOWN_ERROR_DESCRIPTION_1 = 'We are trying to fix this but you can try to refresh the<br />browser and clear the cache.',
    PAGE_NOT_FOUND_TITLE = 'Page does not exist',
    PAGE_NOT_FOUND_DESCRIPTION = 'The page is no longer available',
    PAGE_NOT_FOUND_DESCRIPTION_1 = 'The page may have been removed or might be inaccessible.',
    NO_DRIVERS_TITLE = 'No Drivers available',
    NO_DRIVERS_DESCRIPTION = 'Add drivers to begin',
    NO_DRIVERS_DESCRIPTION_1 = 'You can add drivers manually or upload in bulk.<br />Click \'Add\' to continue',
    NO_FLEET_MANAGERS_TITLE = 'No fleet managers available',
    NO_FLEET_MANAGERS_DESCRIPTION = 'Add fleet managers to begin',
    NO_FLEET_MANAGERS_DESCRIPTION_1 = 'You can add fleet managers manually.<br />Click \'Add\' to continue',
    NO_FLEET_ADMIN_TITLE = 'Fleet admin not added',
    NO_FLEET_ADMIN_DESCRIPTION = '',
    NO_FLEET_ADMIN_DESCRIPTION_1 = 'Looks like fleet admin have not been added yet. ' +
                                    'Please click on \'Create user\' to add fleet admin manually.',
    NO_SYSTEM_ADMIN_TITLE = 'System admin not added',
    NO_SYSTEM_ADMIN_DESCRIPTION = '',
    NO_SYSTEM_ADMIN_DESCRIPTION_1 = 'Looks like system admin have not been added yet. ' +
                                    'Please click on \'Create user\' to add system admin manually.',
    NO_MANUALS_TITLE = 'No manuals to display',
    NO_MANUALS_DESCRIPTION = 'There are no manuals added yet',
    NO_FAQS_TITLE = 'No FAQs to display',
    NO_FAQS_DESCRIPTION = 'There are no FAQs added yet',
    NO_VEHICLES_TITLE = 'No Vehicles Added',
    NO_VEHICLES_DESCRIPTION = '',
    NO_VEHICLES_DESCRIPTION_1 = 'Looks like no vehicles are added yet. Please click on \'Create Vehicle\' to add vehicles.',
    NO_DEVICES_TITLE = 'No devices Added',
    NO_DEVICES_DESCRIPTION = 'Looks like devices have not been created yet.',
    NO_DEVICES_DESCRIPTION_1 = 'Looks like devices have not been created yet. Please click on \'Bulk Upload\' to add devices.',
    NO_APPLICATIONS_TITLE = 'No Apk Uploaded',
    NO_APPLICATIONS_DESCRIPTION = 'Looks like no Apk are uploaded yet.<br />Please upload APK file.',
    NO_FIRMWARES_TITLE = 'No Firmware Uploaded',
    NO_FIRMWARES_DESCRIPTION = 'Looks like no Firmware are uploaded yet.<br />Please upload Firmware file.',
    NO_DOCUMENTS_TITLE = 'No Documents',
    NO_DOCUMENTS_DESCRIPTION = 'Looks like no documents are uploaded yet.<br />Please upload documents.',
    NO_FLEET_TITLE = 'No fleet Added Yet',
    NO_FLEET_DESCRIPTION = 'Looks like fleet companies have not been created yet. ' +
                           'Please click on \'Create fleet\' to add a new fleet company manually.',
    NO_POLICY_TITLE = 'Error 404',
    NO_POLICY_DESCRIPTION = 'Looks like this policy is neither accepted nor declined',
    NO_TEMPLATE_TITLE = 'No Templates',
    NO_TEMPLATE_DESCRIPTION = 'Looks like you have not created any templates yet. Please Create a new Template Configuration below.',
    NO_CONTRACT_TITLE = 'No Contracts',
    NO_CONTRACT_DESCRIPTION = 'Looks like this fleet does not have any contracts.<br />Please create a contract.'
}

export interface IErrorConfig {
    type: ErrorType;
    title?: string;
    description?: string;
    navigateUrl?: string;
    forwardNavigationUrl?: string;
}

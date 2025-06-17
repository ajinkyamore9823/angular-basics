export enum TOASTER_TYPES {
    SUCCESS = "SUCCESS", 
    ERROR = "ERROR", 
    WARNING = "WARNING", 
    INFINITE_LOADING = "INFINITE_LOADING", 
    LOADING = "LOADING",
    LOADING_COMPLETE = "LOADING_COMPLETE",
    EXECUTE_COMMAND = "EXECUTE_COMMAND",
    CONFIRMATION = "CONFIRMATION",
    PAGE_LEAVE_CONFIRMATION = "PAGE_LEAVE_CONFIRMATION",


    INFO = "INFO",
    NOTES="NOTES",
    APPROVAL="APPROVAL",
    NOTES_EDIT="NOTES-EDIT",
    TABLE = "TABLE",
    INFORMATION='INFORMATION',
    AUTO_APPROVAL='AUTO-APPROVAL'

}

export enum COMPONENT_STATE {
    SHOW = 'SHOW', //ngIf=true
    HIDE = 'HIDE', //ngIf=false
    DISABLED = 'DISABLED', //disabled  or deny all mouse events, show + disabled
    ENABLED = 'ENABLED' // not disabled or accept all mouse events
}


export var LANGUAGE_CODE = [
    { code: 'en', name: 'English', flagUrl: 'assets/img/English.png' },
    { code: 'es', name: 'Spanish', flagUrl: 'assets/img/Spanish.png' },
    { code: 'fr', name: 'French', flagUrl: 'assets/img/French.png' },
    // Add more languages and flag URLs as needed
]
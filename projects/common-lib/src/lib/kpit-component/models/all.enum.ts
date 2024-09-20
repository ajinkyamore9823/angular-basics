export enum TOASTER_TYPES {
    SUCCESS = "SUCCESS", 
    ERROR = "ERROR", 
    WARNING = "WARNING", 
    INFINITE_LOADING = "INFINITE_LOADING", 
    LOADING = "LOADING",
    LOADING_COMPLETE = "LOADING_COMPLETE",
    EXECUTE_COMMAND = "EXECUTE_COMMAND",
    CONFIRMATION = "CONFIRMATION",
    PAGE_LEAVE_CONFIRMATION = "PAGE_LEAVE_CONFIRMATION"
}

export enum COMPONENT_STATE {
    SHOW = 'SHOW', //ngIf=true
    HIDE = 'HIDE', //ngIf=false
    DISABLED = 'DISABLED', //disabled  or deny all mouse events, show + disabled
    ENABLED = 'ENABLED' // not disabled or accept all mouse events
}
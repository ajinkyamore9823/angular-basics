export enum TOASTER_TYPES {
    SUCCESS = "SUCCESS", ERROR = "ERROR", WARNING = "WARNING"
}

export enum COMPONENT_STATE {
    SHOW = 'SHOW', //ngIf=true
    HIDE = 'HIDE', //ngIf=false
    DISABLED = 'DISABLED', //disabled  or deny all mouse events, show + disabled
    ENABLED = 'ENABLED' // not disabled or accept all mouse events
}
// Creating interface of configuration parameters to be used ahead

export const enum Type {
  Alert = 'alert',
  Confirmation = 'confirmation',
  AssignDepotToDevice = 'assigndepottodevice',
  AssignVehicleToDevice = 'assignvehicletodevice'
}
export interface IConfigParameters {

    title: string;
    content: string;
    type?: Type;
    icon?: string;
    animated?: boolean;
    backdrop?: boolean;
    class?: string;
    ignoreBackdropClick?: boolean;
    keyboard?: boolean;
    listContent?: string[] | any[];
    selectedValue?: string | any;
    selectedFleetId?: string;
    defaultButton?: string;
}



export interface SignalEnum {
  active: boolean;
  adminInformation: {
    author: string;
    createdDate: number;
    modifiedBy: string;
    modifiedDate: number;
    owner: string;
  };
  additionalInfo: {
    Classification: {
      value: string;
      defaultValue: string;
    };
  };
  deleted?: boolean;
  description: null;
  id: string;
  longName: string;
  metadataInfo: null;
  modelId: string;
  parentModelId: string;
  canId: number;
  deviceId: null;
  ecuName: string;
  factor: number;
  faultCodes: null;
  length: number;
  max: number;
  min: number;
  offset: number;
  parameterType: string;
  periodicityTime: string;
  pgnValue: string;
  rate: null;
  selected: boolean;
  isSelected: boolean;
  selectedConfigsetModelIds: [];
  sourceAddressCanId: string;
  spnSignalValues: string;
  startBit: number;
  type: string;
  unit: string;
  signalModelId: null;
  bigEndian: boolean;
  signed: boolean;
  selectedDeviceIdConfigset: any;
  fe: boolean;
}

export interface AgGridSignalEnum {
  additionalInfo: {
    Classification: {
      value: string;
      defaultValue: string;
    };
  };
  selected: boolean;
  longName: string;
  unit: string;
  type: string;
  sourceAddressCanId: string;
  spnSignalValues: string;
  pgnValue: string;
  periodicityTime: string;
  modelId: string;
  data: SignalEnum;
}

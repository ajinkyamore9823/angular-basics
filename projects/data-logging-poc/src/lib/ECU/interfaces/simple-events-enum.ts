import { SignalEnum } from './signal-enum';

export interface SimpleEventEnum {
  active: boolean;
  adminInformation: {
    author: string;
    createdDate: number;
    modifiedBy: string;
    modifiedDate: number;
    owner: string;
  };
  deleted: boolean;
  description: string;
  id: string;
  longName: string;
  metadataInfo: null;
  modelId: string;
  parentModelId: string;
  operations: Array<OperationEnum>;
  eventId: string;
  eventType: string;
  sourceAddress: string;
  select?: boolean;
  selected?: boolean;
}

export interface OperationEnum {
  operand1: string;
  operand2: string;
  operand2Type: string;
  conditionOperator: string;
  operator: string;
}

export interface AgGridSelectedSignalEnum {
  longName: string;
  type: string;
  unit: string;
  value: SignalEnum;
  selected: boolean;
}
export interface AgGridSimpleEventEnum {
  eventId: string;
  description: string;
  eventType: string;
  definition: string;
  action: string;
  value: SimpleEventEnum;
  sourceAddress: string;
  updates: null;
  operations: null;
  select: boolean;
}

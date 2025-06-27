export interface DefinitionEnum {
  active: true;
  adminInformation: AddInfo;
  deleted: boolean;
  description: string;
  id: string;
  longName: string;
  metadataInfo: null;
  modelId: string;
  parentModelId: string;
  messageFormatVersion: string;
  destinationIdType: string;
  destinationIds: string;
  expiryTimeInEpoch: number;
  selected?: boolean;
}

export interface AddInfo {
  author: string;
  createdDate: number;
  modifiedBy: string;
  modifiedDate: number;
  owner: string;
}

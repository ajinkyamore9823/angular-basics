export interface ConfigurationEnum {
  /**
   *
   * @param Define variable here
   *
   * */
  longName: string;
  description?: string;
  vehicleType: string;
  dbcFileName: string;
  modelId?: string;
  active?: boolean;
  adminInformation?: {
    author: string;
    createdDate: number;
    modifiedBy: string;
    modifiedDate: number;
    owner: string;
  };
  deleted?: boolean;
  id?: string;
  metadataInfo?: null;
  parentModelId?: string;
  dbcChecksumValue?: null;
  modifiedBy?: number;
  createdDate?: number;
  owner?: string;
  modifiedDate?: number;
  selected?:boolean;
}

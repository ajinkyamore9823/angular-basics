export interface SamplingInstructionEnum {
  active: boolean;
  adminInformation: {
    author: string;
    createdDate: number;
    modifiedBy: string;
    modifiedDate: number;
    owner: string;
  };
  deleted: boolean;
  description: null;
  id: string;
  longName: null;
  metadataInfo: null;
  modelId: string;
  parentModelId: string;
  configModelId: string;
  specDescription: string;
  triggerType: string;
  samplingTransmitPeriodUnit: string;
  samplingPeriod: number;
  maxTransmitPeriod: number;
  maxSetSize: number;
  preEventSamplingDuration: number;
  postEventSamplingDuration: number;
  prepostEventDurationUnit: string;
  startingEventId: string;
  endingEventId: string;
  dataSamplingConfigId: string;
  dataSamplingConfigDescription: string;
  activateDataDescription: string;
  resumeMode: boolean;
  dataPriority: string;
  dataTransmitMethod: string;
}

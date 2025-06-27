export const samplingInstConstants = {
  MS: 'Ms',
  SEC: 'Sec',
  MIN: 'Min',
  HR: 'Hr',
  HIGH: 'High',
  LOW: 'Low',
  NORMAL: 'Normal',
  FILE: 'File',
  STREAM: 'Stream',
};

export const triggerTypes = ['on_demand', 'default', 'event_based'];
export const periodUnit = [
  samplingInstConstants.MS,
  samplingInstConstants.SEC,
  samplingInstConstants.MIN,
  samplingInstConstants.HR,
];

export const prePostDurationUnit = [
  samplingInstConstants.SEC,
  samplingInstConstants.MIN,
  samplingInstConstants.HR,
];

export const dataPriority = [
  samplingInstConstants.HIGH,
  samplingInstConstants.LOW,
  samplingInstConstants.NORMAL,
];

export const resumeModes = [true, false];
export const transmitMethods = [
  samplingInstConstants.FILE,
  samplingInstConstants.STREAM,
];

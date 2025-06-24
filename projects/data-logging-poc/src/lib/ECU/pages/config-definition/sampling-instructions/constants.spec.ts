import {
  samplingInstConstants,
  triggerTypes,
  periodUnit,
  prePostDurationUnit,
  dataPriority,
  resumeModes,
  transmitMethods,
} from './constants'; // Adjust the import path as necessary

describe('Constants and Arrays', () => {
  it('should contain the expected values for samplingInstConstants', () => {
    expect(samplingInstConstants).toEqual({
      MS: 'Ms',
      SEC: 'Sec',
      MIN: 'Min',
      HR: 'Hr',
      HIGH: 'High',
      LOW: 'Low',
      NORMAL: 'Normal',
      FILE: 'File',
      STREAM: 'Stream',
    });
  });

  it('should contain the expected values for triggerTypes', () => {
    expect(triggerTypes).toEqual(['on_demand', 'default', 'event_based']);
  });

  it('should contain the expected values for periodUnit', () => {
    expect(periodUnit).toEqual(['Ms', 'Sec', 'Min', 'Hr']);
  });

  it('should contain the expected values for prePostDurationUnit', () => {
    expect(prePostDurationUnit).toEqual(['Sec', 'Min', 'Hr']);
  });

  it('should contain the expected values for dataPriority', () => {
    expect(dataPriority).toEqual(['High', 'Low', 'Normal']);
  });

  it('should contain the expected values for resumeModes', () => {
    expect(resumeModes).toEqual([true, false]);
  });

  it('should contain the expected values for transmitMethods', () => {
    expect(transmitMethods).toEqual(['File', 'Stream']);
  });
});

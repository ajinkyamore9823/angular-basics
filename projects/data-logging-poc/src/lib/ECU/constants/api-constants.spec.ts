// Mock the environment module
const baseUrlMock = 'http://example.com';
const baseUrl2Mock = 'http://example2.com';
const environmentMock = {
  cumminsUrl: baseUrlMock,
  baseUrl: baseUrl2Mock,
};
jest.mock('../../environments/environment', () => ({
  environment: environmentMock,
}));

// Import the ApiConstants after mocking both environment and ApiConstants
import { ApiConstants } from './api-constants';

describe('ApiConstants', () => {
  it('should return cumminsUrl from environment', () => {
    expect(ApiConstants.getCumminsUrl()).toEqual(baseUrlMock);
  });

  it('should return baseUrl from environment', () => {
    expect(ApiConstants.getBaseUrl()).toEqual(baseUrl2Mock);
  });

  it('should contain expected endpoints', () => {
    expect(ApiConstants.endPoints).toEqual({
      login: '/profileservice/api/v1/profile/account/user/login',
      refresh: '/profileservice/api/v1/profile/account/user/refresh-login',
      getAllVehicleType:
        '/vehicles-services/api/v3/vehicle-type/get-all?page=0&size=2000',
      parseDbcFile: '',
      configuration: '/configuration',
      changeLog: '/changelog',
      uploadDbc: '/upload',
      definition: '/configurationdefinition',
      networkSignal: '/selectedsignals',
      signals: '/signals',
      samplingInst: '/datasamplingspecification',
      event: '/event',
      export: '/export',
      validateFile: '/validate/file?',
      sAS_Token: '/sas-token',
    });
  });

  // Returns the value of cumminsUrl variable.
  it('should return the value of cumminsUrl variable', () => {
    const cumminsUrl = 'http://example.com';
    const result = ApiConstants.getCumminsUrl();
    expect(result).toBe(cumminsUrl);
  });
});

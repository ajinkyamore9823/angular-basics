import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ParameterValueControllerService } from './parameterValueController.service';
import { Parameter } from '../model/parameter';
import { BASE_PATH } from '../variables';
import { HttpResponse } from '@angular/common/http';
import { Configuration } from 'api-lib/configuration';

describe('ParameterValueControllerService', () => {
  let service: ParameterValueControllerService;
  let httpMock: HttpTestingController;
  const mockBasePath = 'https://test-api.com';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        ParameterValueControllerService,
        { provide: BASE_PATH, useValue: mockBasePath }
      ]
    });
    service = TestBed.inject(ParameterValueControllerService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getLatestParamValuesOnVehicleUsingGET', () => {
    const registrationNo = 'ABC123';
    const endpoint = `/api/parameters/getLatestValuesByVehicle`;

    it('should return an Observable<Array<Parameter>>', () => {
      const dummyParameters: Parameter[] = [
        { name: 'param1', value: 'value1' },
        { name: 'param2', value: 'value2' }
      ];

      service.getLatestParamValuesOnVehicleUsingGET(registrationNo).subscribe(parameters => {
        expect(parameters.length).toBe(2);
        expect(parameters).toEqual(dummyParameters);
      });

      const req = httpMock.expectOne(`${mockBasePath}${endpoint}?registrationNo=${registrationNo}`);
      expect(req.request.method).toBe('GET');
      req.flush(dummyParameters);
    });

    it('should handle errors', () => {
      service.getLatestParamValuesOnVehicleUsingGET(registrationNo).subscribe(
        () => fail('should have failed with the 404 error'),
        (error: any) => {
          expect(error.status).toBe(404);
          expect(error.statusText).toBe('Not Found');
        }
      );

      const req = httpMock.expectOne(`${mockBasePath}${endpoint}?registrationNo=${registrationNo}`);
      req.flush('Not Found', { status: 404, statusText: 'Not Found' });
    });

    it('should return the response when observe is set to response', () => {
      service.getLatestParamValuesOnVehicleUsingGET(registrationNo, 'response').subscribe(response => {
        expect(response instanceof HttpResponse).toBeTruthy();
      });

      const req = httpMock.expectOne(`${mockBasePath}${endpoint}?registrationNo=${registrationNo}`);
      req.flush({});
    });
  });

  describe('getParamValuesOnVehicleByTimerangeUsingGET', () => {
    const registrationNo = 'ABC123';
    const fromDate = '2023-01-01';
    const toDate = '2023-01-02';
    const endpoint = `/api/parameters/getHistoricValuesByVehicle`;

    it('should return an Observable<Array<Parameter>>', () => {
      const dummyParameters: Parameter[] = [
        { name: 'param1', value: 'value1', timestamp: { seconds: 1000 } },
        { name: 'param2', value: 'value2', timestamp: { seconds: 2000 } }
      ];

      service.getParamValuesOnVehicleByTimerangeUsingGET(fromDate, registrationNo, toDate).subscribe(parameters => {
        expect(parameters.length).toBe(2);
        expect(parameters).toEqual(dummyParameters);
      });

      const req = httpMock.expectOne(`${mockBasePath}${endpoint}?fromDate=${fromDate}&registrationNo=${registrationNo}&toDate=${toDate}`);
      expect(req.request.method).toBe('GET');
      req.flush(dummyParameters);
    });

    it('should handle errors', () => {
      service.getParamValuesOnVehicleByTimerangeUsingGET(fromDate, registrationNo, toDate).subscribe(
        () => fail('should have failed with the 500 error'),
        (error: any) => {
          expect(error.status).toBe(500);
          expect(error.statusText).toBe('Internal Server Error');
        }
      );

      const req = httpMock.expectOne(`${mockBasePath}${endpoint}?fromDate=${fromDate}&registrationNo=${registrationNo}&toDate=${toDate}`);
      req.flush('Internal Server Error', { status: 500, statusText: 'Internal Server Error' });
    });

    it('should return the response when observe is set to response', () => {
      service.getParamValuesOnVehicleByTimerangeUsingGET(fromDate, registrationNo, toDate, 'response').subscribe(response => {
        expect(response instanceof HttpResponse).toBeTruthy();
      });

      const req = httpMock.expectOne(`${mockBasePath}${endpoint}?fromDate=${fromDate}&registrationNo=${registrationNo}&toDate=${toDate}`);
      req.flush({});
    });
  });
  describe('canConsumeForm', () => {
    it('should return true if consumes contains "multipart/form-data"', () => {
      const consumes = ['multipart/form-data', 'application/json'];
      expect(service['canConsumeForm'](consumes)).toBeTruthy();
    });

    it('should return false if consumes does not contain "multipart/form-data"', () => {
      const consumes = ['application/json'];
      expect(service['canConsumeForm'](consumes)).toBeFalsy();
    });
  });
  it('should set basePath correctly when provided', () => {
    const testBasePath = 'http://test.com';
    const testService = new ParameterValueControllerService(httpMock as any, testBasePath, null);
    expect((testService as any).basePath).toBe('http://test.com');
  });

  it('should set configuration correctly when provided', () => {
    const testConfig: Configuration = {
      apiKeys: { test: 'key' },
      username: 'testuser',
      password: 'testpass',
      accessToken: 'testtoken',
      basePath: 'http://test.com',
      withCredentials: true,
      selectHeaderContentType: (contentTypes: string[]) => contentTypes[0],
      selectHeaderAccept: (accepts: string[]) => accepts[0],
      isJsonMime: (mime: string) => /^application\/json/.test(mime)
    };
    const testService = new ParameterValueControllerService(httpMock as any, null, testConfig);
    expect((testService as any).configuration).toEqual(testConfig);
  });
});

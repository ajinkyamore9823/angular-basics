import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TblParameterResourceService } from './tblParameterResource.service';
import { TblParameter } from '../model/tblParameter';
import { ParameterDTO } from '../model/parameterDTO';
import { Configuration } from 'api-lib';
import { HttpClient, HttpClientJsonpModule } from '@angular/common/http';
import { HttpClientModule, HttpHeaders } from '@angular/common/http';

describe('TblParameterResourceService', () => {
  let service: TblParameterResourceService;
  let httpMock: HttpTestingController;
  let httpClient: HttpClient;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TblParameterResourceService]
    });

    service = TestBed.inject(TblParameterResourceService);
    httpMock = TestBed.inject(HttpTestingController);
    httpClient = TestBed.inject(HttpClient);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('createTblParameterUsingPOST', () => {
    it('should create a TblParameter', () => {
      const dummyParameter: TblParameter = {
        value: 100,
        assetId: 1,
        metaData: 'Test Metadata'
      };

      service.createTblParameterUsingPOST(dummyParameter).subscribe(response => {
        expect(response).toEqual(dummyParameter);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/health-monitoring/parameters`);
      expect(req.request.method).toBe('POST');
      req.flush(dummyParameter);
    });
  });

  describe('deleteTblParameterUsingDELETE', () => {
    it('should delete a TblParameter', () => {
      const id = 1;

      service.deleteTblParameterUsingDELETE(id).subscribe(response => {
        expect(response).toBeNull();
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/health-monitoring/parameters/${id}`);
      expect(req.request.method).toBe('DELETE');
      req.flush(null);
    });
  });

  describe('getAllTblParametersUsingGET', () => {
    it('should return an array of TblParameter', () => {
      const dummyParameters: TblParameter[] = [
        { id: 1, value: 100, assetId: 1 },
        { id: 2, value: 200, assetId: 2 }
      ];

      service.getAllTblParametersUsingGET().subscribe(response => {
        expect(response.length).toBe(2);
        expect(response).toEqual(dummyParameters);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/health-monitoring/parameters`);
      expect(req.request.method).toBe('GET');
      req.flush(dummyParameters);
    });
  });

  describe('getParameterValuesByAssetIdentifierNoUsingGET', () => {
    it('should return an array of ParameterDTO', () => {
      const assetIdentiferNo = 'ASSET001';
      const fromDate = '2023-01-01';
      const toDate = '2023-12-31';
      const dummyParameterDTOs: ParameterDTO[] = [
        { assetId: 1, parameterName: 'Param1', value: 100 },
        { assetId: 1, parameterName: 'Param2', value: 200 }
      ];

      service.getParameterValuesByAssetIdentifierNoUsingGET(assetIdentiferNo, fromDate, toDate).subscribe(response => {
        expect(response.length).toBe(2);
        expect(response).toEqual(dummyParameterDTOs);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/health-monitoring/parameters/assetIdentifierNo?assetIdentiferNo=${assetIdentiferNo}&fromDate=${fromDate}&toDate=${toDate}`);
      expect(req.request.method).toBe('GET');
      req.flush(dummyParameterDTOs);
    });
  });

  describe('getTblParameterUsingGET', () => {
    it('should return a TblParameter by id', () => {
      const id = 1;
      const dummyParameter: TblParameter = { id: 1, value: 100, assetId: 1 };

      service.getTblParameterUsingGET(id).subscribe(response => {
        expect(response).toEqual(dummyParameter);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/health-monitoring/parameters/${id}`);
      expect(req.request.method).toBe('GET');
      req.flush(dummyParameter);
    });
  });

  describe('updateTblParameterUsingPUT', () => {
    it('should update a TblParameter', () => {
      const dummyParameter: TblParameter = {
        id: 1,
        value: 150,
        assetId: 1,
        metaData: 'Updated Metadata'
      };

      service.updateTblParameterUsingPUT(dummyParameter).subscribe(response => {
        expect(response).toEqual(dummyParameter);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/health-monitoring/parameters`);
      expect(req.request.method).toBe('PUT');
      req.flush(dummyParameter);
    });
  });
  describe('getParameterValuesByAssetIdentifierNoUsingGET', () => {
    it('should throw an error if assetIdentiferNo is null or undefined', () => {
      const fromDate = '2023-01-01';
      const toDate = '2023-12-31';
      
      expect(() => service.getParameterValuesByAssetIdentifierNoUsingGET(null, fromDate, toDate)).toThrowError();
      expect(() => service.getParameterValuesByAssetIdentifierNoUsingGET(undefined, fromDate, toDate)).toThrowError();
    });

    it('should throw an error if fromDate is null or undefined', () => {
      const assetIdentiferNo = 'ASSET001';
      const toDate = '2023-12-31';
      
      expect(() => service.getParameterValuesByAssetIdentifierNoUsingGET(assetIdentiferNo, null, toDate)).toThrowError();  
      expect(() => service.getParameterValuesByAssetIdentifierNoUsingGET(assetIdentiferNo, undefined, toDate)).toThrowError();
    });

    it('should throw an error if toDate is null or undefined', () => {
      const assetIdentiferNo = 'ASSET001';
      const fromDate = '2023-01-01';
      
      expect(() => service.getParameterValuesByAssetIdentifierNoUsingGET(assetIdentiferNo, fromDate, null)).toThrowError();
      expect(() => service.getParameterValuesByAssetIdentifierNoUsingGET(assetIdentiferNo, fromDate, undefined)).toThrowError();  
    });
    it('should encode query parameters', () => {
      const assetIdentiferNo = 'ASSET 001';
      const fromDate = '2023-01-01';
      const toDate = '2023-12-31';

      service.getParameterValuesByAssetIdentifierNoUsingGET(assetIdentiferNo, fromDate, toDate).subscribe();

      const expectedUrl = `${service['basePath']}/api/v1/health-monitoring/parameters/assetIdentifierNo?assetIdentiferNo=ASSET%20001&fromDate=${fromDate}&toDate=${toDate}`;
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('GET');
      req.flush([]);
    });
    it('should throw an error if assetIdentiferNo is null', () => {
      const fromDate = '2023-01-01';
      const toDate = '2023-12-31';

      expect(() => service.getParameterValuesByAssetIdentifierNoUsingGET(null, fromDate, toDate)).toThrowError('Required parameter assetIdentiferNo was null or undefined when calling getParameterValuesByAssetIdentifierNoUsingGET.');
    });

    it('should throw an error if fromDate is null', () => {
      const assetIdentiferNo = 'ASSET001';
      const toDate = '2023-12-31';

      expect(() => service.getParameterValuesByAssetIdentifierNoUsingGET(assetIdentiferNo, null, toDate)).toThrowError('Required parameter fromDate was null or undefined when calling getParameterValuesByAssetIdentifierNoUsingGET.');
    });

    it('should throw an error if toDate is null', () => {
      const assetIdentiferNo = 'ASSET001';
      const fromDate = '2023-01-01';

      expect(() => service.getParameterValuesByAssetIdentifierNoUsingGET(assetIdentiferNo, fromDate, null)).toThrowError('Required parameter toDate was null or undefined when calling getParameterValuesByAssetIdentifierNoUsingGET.');
    });
  });
  describe('configuration', () => {
    it('should use the provided configuration', () => {
      const configuration = new Configuration({ basePath: 'http://example.com' });
      const service = new TblParameterResourceService(httpClient, 'http://example.com', configuration);
      expect(service.configuration).toBe(configuration);
    });

    it('should create a new configuration if not provided', () => {
      const service = new TblParameterResourceService(httpClient, 'http://example.com', new Configuration());
      expect(service.configuration).toBeDefined();
      expect(service.configuration).not.toBe(new Configuration());
    });
  });

  describe('basePath', () => {
    it('should use the provided basePath', () => {
      const basePath = 'http://example.com/api';
      const service = new TblParameterResourceService(httpClient, basePath, new Configuration());
      expect(service['basePath']).toBe(basePath + 'healthmonitoring-management');
    });

    it('should use the default basePath if not provided', () => {
      const service = new TblParameterResourceService(httpClient, undefined, new Configuration());
      expect(service['basePath']).toBe(undefined);
    });
  });

  describe('defaultHeaders', () => {
    it('should initialize defaultHeaders', () => {
      const service = new TblParameterResourceService(httpClient, undefined, new Configuration());
      expect(service.defaultHeaders).toBeDefined();
      expect(service.defaultHeaders instanceof HttpHeaders).toBe(true);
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
  describe('getParameterValuesByAssetIdentifierNoUsingGET', () => {
    // ... existing tests ...

    it('should set query parameters correctly', () => {
      const assetIdentiferNo = 'ASSET001';
      const fromDate = '2023-01-01';
      const toDate = '2023-12-31';
      const latest = 'true';
      const page = 1;
      const size = 10;
      const sort = ['name,asc', 'date,desc'];

      service.getParameterValuesByAssetIdentifierNoUsingGET(
        assetIdentiferNo, fromDate, toDate, latest, page, size, sort
      ).subscribe();

      const req = httpMock.expectOne((request) => {
        return request.url.includes('/api/v1/health-monitoring/parameters/assetIdentifierNo');
      });

      expect(req.request.method).toBe('GET');
      expect(req.request.params.get('assetIdentiferNo')).toBe(assetIdentiferNo);
      expect(req.request.params.get('fromDate')).toBe(fromDate);
      expect(req.request.params.get('toDate')).toBe(toDate);
      expect(req.request.params.get('latest')).toBe(latest);
      expect(req.request.params.get('page')).toBe(page.toString());
      expect(req.request.params.get('size')).toBe(size.toString());
      expect(req.request.params.getAll('sort')).toEqual(sort);

      req.flush([]);
    });

    it('should handle undefined optional parameters', () => {
      const assetIdentiferNo = 'ASSET001';
      const fromDate = '2023-01-01';
      const toDate = '2023-12-31';

      service.getParameterValuesByAssetIdentifierNoUsingGET(
        assetIdentiferNo, fromDate, toDate
      ).subscribe();

      const req = httpMock.expectOne((request) => {
        return request.url.includes('/api/v1/health-monitoring/parameters/assetIdentifierNo');
      });

      expect(req.request.method).toBe('GET');
      expect(req.request.params.has('latest')).toBeFalsy();
      expect(req.request.params.has('page')).toBeFalsy();
      expect(req.request.params.has('size')).toBeFalsy();
      expect(req.request.params.has('sort')).toBeFalsy();

      req.flush([]);
    });
  });

  describe('getAllTblParametersUsingGET', () => {
    it('should set query parameters correctly', () => {
      const page = 1;
      const size = 10;
      const sort = ['name,asc', 'date,desc'];

      service.getAllTblParametersUsingGET(page, size, sort).subscribe();

      const req = httpMock.expectOne((request) => {
        return request.url.includes('/api/v1/health-monitoring/parameters');
      });

      expect(req.request.method).toBe('GET');
      expect(req.request.params.get('page')).toBe(page.toString());
      expect(req.request.params.get('size')).toBe(size.toString());
      expect(req.request.params.getAll('sort')).toEqual(sort);

      req.flush([]);
    });

    it('should handle undefined optional parameters', () => {
      service.getAllTblParametersUsingGET().subscribe();

      const req = httpMock.expectOne((request) => {
        return request.url.includes('/api/v1/health-monitoring/parameters');
      });

      expect(req.request.method).toBe('GET');
      expect(req.request.params.has('page')).toBeFalsy();
      expect(req.request.params.has('size')).toBeFalsy();
      expect(req.request.params.has('sort')).toBeFalsy();

      req.flush([]);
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
  
});

import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TblFaultResourceService } from './tblFaultResource.service';
import { TblFault } from '../model/tblFault';
import { AssetListDTO } from '../model/assetListDTO';
import { AssetFaultDto } from '../model/assetFaultDto';
import { BASE_PATH } from '../variables';
import { TblFaultMaster, TblStatusMaster } from 'api-lib';
import { Configuration } from '../configuration';

describe('TblFaultResourceService', () => {
  let service: TblFaultResourceService;
  let httpMock: HttpTestingController;
  const mockBasePath = 'http://example.com/api';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        TblFaultResourceService,
        { provide: BASE_PATH, useValue: mockBasePath }
      ]
    });
    service = TestBed.inject(TblFaultResourceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create a TblFault', () => {
    const mockFault: TblFault = {
      assetId: 1,
      faultMasterId: { id: 1 } as any,
      statusMasterId: { id: 1 } as any
    };

    service.createTblFaultUsingPOST(mockFault).subscribe(result => {
      expect(result).toEqual(mockFault);
    });

    const req = httpMock.expectOne(req => req.url.endsWith('/api/v1/health-monitoring/faults'));
    expect(req.request.method).toBe('POST');
    req.flush(mockFault);
  });

  it('should get all TblFaults', () => {
    const mockFaults: TblFault[] = [
      { assetId: 1, faultMasterId: { id: 1 } as any, statusMasterId: { id: 1 } as any },
      { assetId: 2, faultMasterId: { id: 2 } as any, statusMasterId: { id: 2 } as any }
    ];

    service.getAllTblFaultsUsingGET().subscribe(result => {
      expect(result).toEqual(mockFaults);
    });

    const req = httpMock.expectOne(req => req.url.endsWith('/api/v1/health-monitoring/faults'));
    expect(req.request.method).toBe('GET');
    req.flush(mockFaults);
  });

  it('should get a TblFault by id', () => {
    const mockFault: TblFault = {
      assetId: 1,
      faultMasterId: { id: 1 } as any,
      statusMasterId: { id: 1 } as any
    };

    service.getTblFaultUsingGET(1).subscribe(result => {
      expect(result).toEqual(mockFault);
    });

    const req = httpMock.expectOne(req => req.url.endsWith('/api/v1/health-monitoring/faults/1'));
    expect(req.request.method).toBe('GET');
    req.flush(mockFault);
  });

  it('should update a TblFault', () => {
    const mockFault: TblFault = {
      assetId: 1,
      faultMasterId: { id: 1 } as any,
      statusMasterId: { id: 2 } as any
    };

    service.updateTblFaultUsingPUT(mockFault).subscribe(result => {
      expect(result).toEqual(mockFault);
    });

    const req = httpMock.expectOne(req => req.url.endsWith('/api/v1/health-monitoring/faults'));
    expect(req.request.method).toBe('PUT');
    req.flush(mockFault);
  });

  it('should delete a TblFault', () => {
    service.deleteTblFaultUsingDELETE(1).subscribe(result => {
      expect(result).toBeNull();
    });

    const req = httpMock.expectOne(req => req.url.endsWith('/api/v1/health-monitoring/faults/1'));
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  it('should get active faults by asset list', () => {
    const mockAssetListDTO: AssetListDTO = { assetIds: [1, 2, 3] };
    const mockResponse = {
      '1': [{ faultId: 1, description: 'Fault 1' }],
      '2': [{ faultId: 2, description: 'Fault 2' }],
      '3': []
    };

    service.getActiveFaultByAssetListUsingPOST(mockAssetListDTO).subscribe(result => {
      expect(result).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(req => req.url.endsWith('/api/v1/health-monitoring/faults/active/assetList'));
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should get all active faults by asset', () => {
    const mockAssetFaults: AssetFaultDto[] = [
      { assetId: 1, faultCount: 2, faultList: [] },
      { assetId: 2, faultCount: 1, faultList: [] }
    ];

    service.getAllActiveFaultByAssetUsingGET().subscribe(result => {
      expect(result).toEqual(mockAssetFaults);
    });

    const req = httpMock.expectOne(req => req.url.endsWith('/api/v1/health-monitoring/faults/assets'));
    expect(req.request.method).toBe('GET');
    req.flush(mockAssetFaults);
  });

  it('should get faults by area', () => {
    const mockAssetFaults: AssetFaultDto[] = [
      { assetId: 1, faultCount: 2, faultList: [] },
      { assetId: 2, faultCount: 1, faultList: [] }
    ];

    service.getFaultByAreaUsingGET('40.7128', '-74.0060', '10').subscribe(result => {
      expect(result).toEqual(mockAssetFaults);
    });

    const req = httpMock.expectOne((req) => {
      return req.method === 'GET' &&
             req.url.includes('api/v1/health-monitoring/faults/geofence') &&
             req.params.get('latitude') === '40.7128' &&
             req.params.get('longitude') === '-74.0060' &&
             req.params.get('radius') === '10';
    });
    
    expect(req.request.method).toBe('GET');
    req.flush(mockAssetFaults);
  });
  it('should handle pagination and sorting in getAllActiveFaultByAssetUsingGET', () => {
    const mockResponse = [{ assetId: 1, faultCount: 2, faultList: [] }];
    
    service.getAllActiveFaultByAssetUsingGET(1, 10, ['name,asc'], 'ACTIVE').subscribe(result => {
      expect(result).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(req => {
      return req.method === 'GET' &&
             req.url.includes('/api/v1/health-monitoring/faults/assets') &&
             req.params.get('page') === '1' &&
             req.params.get('size') === '10' &&
             req.params.get('sort') === 'name,asc' &&
             req.params.get('status') === 'ACTIVE';
    });
    
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should handle pagination and sorting in getAllTblFaultsUsingGET', () => {
    const mockFaultMaster: TblFaultMaster = {
      faultCode: 'FC001',
      faultName: 'Test Fault',
      assetType: 'TestAsset',
      description: 'Test Description',
      errorCode: 'EC001',
      isActive: true,
      severity: 'High'
    };

    const mockStatusMaster: TblStatusMaster = {
      status: 'Active',
      description: 'Active Status'
    };

    const mockResponse: TblFault[] = [{
      assetId: 1,
      faultMasterId: mockFaultMaster,
      statusMasterId: mockStatusMaster
    }];
    
    service.getAllTblFaultsUsingGET(1, 10, ['id,desc']).subscribe(result => {
      expect(result).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(req => {
      return req.method === 'GET' &&
             req.url.includes('/api/v1/health-monitoring/faults') &&
             req.params.get('page') === '1' &&
             req.params.get('size') === '10' &&
             req.params.get('sort') === 'id,desc';
    });
    
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should handle getFaultByAreaUsingGET with all parameters', () => {
    const mockResponse = [{ assetId: 1, faultCount: 2, faultList: [] }];
    
    service.getFaultByAreaUsingGET('40.7128', '-74.0060', '10', 1, 10, ['name,asc']).subscribe(result => {
      expect(result).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(req => {
      return req.method === 'GET' &&
             req.url.includes('/api/v1/health-monitoring/faults/geofence') &&
             req.params.get('latitude') === '40.7128' &&
             req.params.get('longitude') === '-74.0060' &&
             req.params.get('radius') === '10' &&
             req.params.get('page') === '1' &&
             req.params.get('size') === '10' &&
             req.params.get('sort') === 'name,asc';
    });
    
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should throw error for missing latitude in getFaultByAreaUsingGET', () => {
    expect(() => {
      service.getFaultByAreaUsingGET(null, '-74.0060', '10');
    }).toThrowError('Required parameter latitude was null or undefined when calling getFaultByAreaUsingGET.');
  });

  it('should throw error for missing longitude in getFaultByAreaUsingGET', () => {
    expect(() => {
      service.getFaultByAreaUsingGET('40.7128', null, '10');
    }).toThrowError('Required parameter longitude was null or undefined when calling getFaultByAreaUsingGET.');
  });

  it('should throw error for missing radius in getFaultByAreaUsingGET', () => {
    expect(() => {
      service.getFaultByAreaUsingGET('40.7128', '-74.0060', null);
    }).toThrowError('Required parameter radius was null or undefined when calling getFaultByAreaUsingGET.');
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
    const testService = new TblFaultResourceService(httpMock as any, testBasePath, null);
    expect((testService as any).basePath).toBe('http://test.comhealthmonitoring-management');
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
    const testService = new TblFaultResourceService(httpMock as any, null, testConfig);
    expect((testService as any).configuration).toEqual(testConfig);
  });
});

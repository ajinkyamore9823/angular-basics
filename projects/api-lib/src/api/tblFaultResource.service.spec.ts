import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TblFaultResourceService } from './tblFaultResource.service';
import { TblFault } from '../model/tblFault';
import { AssetListDTO } from '../model/assetListDTO';
import { AssetFaultDto } from '../model/assetFaultDto';
import { BASE_PATH } from '../variables';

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
});
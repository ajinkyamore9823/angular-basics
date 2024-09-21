import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ServicingResourceService } from './servicingResource.service';
import { LocalStorageService, CryptoServiceService } from 'common-lib';
// import { ServicingInfoDTO, TblServicing, AssetListDTO, TblServicingDto } from '../model/models';
import { ServicingInfoDTO } from '../model/servicingInfoDTO';
import { TblServicing } from '../model/tblServicing';
import { AssetListDTO } from '../model/assetListDTO';
import { TblServicingDto } from '../model/tblServicingDto';
import { HttpClient } from '@angular/common/http';
import { Configuration } from 'api-lib/configuration';

describe('ServicingResourceService', () => {
  let service: ServicingResourceService;
  let httpMock: HttpTestingController;
  let localStorageServiceMock: jasmine.SpyObj<LocalStorageService>;
  let cryptoServiceMock: jasmine.SpyObj<CryptoServiceService>;

  const mockConfig = {
    maintenanceServiceBasePath: 'https://api.example.com'
  };

  beforeEach(() => {
    localStorageServiceMock = jasmine.createSpyObj('LocalStorageService', ['getItem']);
    cryptoServiceMock = jasmine.createSpyObj('CryptoServiceService', ['decryptData']);

    localStorageServiceMock.getItem.and.returnValue('encrypted_config');
    cryptoServiceMock.decryptData.and.returnValue(mockConfig);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        {
          provide: ServicingResourceService,
          useFactory: (http: HttpClient, ls: LocalStorageService, cs: CryptoServiceService) => {
            return new ServicingResourceService(http, 'https://api.example.com', undefined, ls, cs);
          },
          deps: [HttpClient, LocalStorageService, CryptoServiceService]
        },
        { provide: LocalStorageService, useValue: localStorageServiceMock },
        { provide: CryptoServiceService, useValue: cryptoServiceMock }
      ]
    });

    service = TestBed.inject(ServicingResourceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should use the correct base path from decrypted config', () => {
    expect(service['basePath']).toBe('https://api.example.com');
    expect(localStorageServiceMock.getItem).toHaveBeenCalledWith('config');
    expect(cryptoServiceMock.decryptData).toHaveBeenCalledWith('encrypted_config');
  });

  describe('addServicingInfoUsingPOST', () => {
    it('should add servicing info successfully', fakeAsync(() => {
      const mockServicingInfo: ServicingInfoDTO = {
        assetId: 1,
        maintenanceType: 1,
        serviceDate: '2023-09-12'
      };
      const mockResponse: TblServicing = {
        assetId: 1,
        maintenanceType: {} as any,
        serviceDate: {} as any,
        jobId: 1,
        createdAt: {} as any,
        updatedAt: {} as any
      };

      let response: TblServicing | undefined;
      service.addServicingInfoUsingPOST(mockServicingInfo).subscribe(res => response = res);

      const req = httpMock.expectOne(`${mockConfig.maintenanceServiceBasePath}/api/v1/maintenance/info/`);
      expect(req.request.method).toBe('POST');
      req.flush(mockResponse);

      tick();

      expect(response).toEqual(mockResponse);
    }));

    it('should handle error when adding servicing info', fakeAsync(() => {
      const mockServicingInfo: ServicingInfoDTO = {
        assetId: 1,
        maintenanceType: 1,
        serviceDate: '2023-09-12'
      };

      let error: any;
      service.addServicingInfoUsingPOST(mockServicingInfo).subscribe(
        () => fail('should have failed with the 404 error'),
        (err) => { error = err; }
      );

      const req = httpMock.expectOne(`${mockConfig.maintenanceServiceBasePath}/api/v1/maintenance/info/`);
      req.flush('Not Found', { status: 404, statusText: 'Not Found' });

      tick();

      expect(error.status).toBe(404);
    }));
  });

  describe('getServicingSummaryUsingPOST', () => {
    it('should get servicing summary successfully', fakeAsync(() => {
      const mockAssetIds: AssetListDTO = { assetIds: [1, 2, 3] };
      const mockResponse: TblServicingDto[] = [
        {
          assetId: 1,
          jobId: 101,
          serviceDate: {} as any,
          maintenanceType: {} as any,
          createdAt: {} as any,
          updatedAt: {} as any
        }
      ];

      let response: TblServicingDto[] | undefined;
      service.getServicingSummaryUsingPOST(mockAssetIds, 0, 10, ['serviceDate,desc']).subscribe(res => response = res);

      const req = httpMock.expectOne((request) => 
        request.url === `${mockConfig.maintenanceServiceBasePath}/api/v1/maintenance/asset/servicing/summary` &&
        request.method === 'POST'
      );
      expect(req.request.params.get('page')).toBe('0');
      expect(req.request.params.get('size')).toBe('10');
      expect(req.request.params.get('sort')).toBe('serviceDate,desc');
      req.flush(mockResponse);

      tick();

      expect(response).toEqual(mockResponse);
    }));

    it('should handle empty asset list', fakeAsync(() => {
      const mockAssetIds: AssetListDTO = { assetIds: [] };
      const mockResponse: TblServicingDto[] = [];

      let response: TblServicingDto[] | undefined;
      service.getServicingSummaryUsingPOST(mockAssetIds).subscribe(res => response = res);

      const req = httpMock.expectOne(`${mockConfig.maintenanceServiceBasePath}/api/v1/maintenance/asset/servicing/summary`);
      req.flush(mockResponse);

      tick();

      expect(response).toEqual([]);
    }));

    it('should handle error when getting servicing summary', fakeAsync(() => {
      const mockAssetIds: AssetListDTO = { assetIds: [1, 2, 3] };

      let error: any;
      service.getServicingSummaryUsingPOST(mockAssetIds).subscribe(
        () => fail('should have failed with the 500 error'),
        (err) => { error = err; }
      );

      const req = httpMock.expectOne(`${mockConfig.maintenanceServiceBasePath}/api/v1/maintenance/asset/servicing/summary`);
      req.flush('Server error', { status: 500, statusText: 'Internal Server Error' });

      tick();

      expect(error.status).toBe(500);
    }));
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

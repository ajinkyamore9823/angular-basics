import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TriggerUpdateServiceForListOfVehicleService } from './triggerUpdateServiceForListOfVehicle.service';
import { StatusUpdateDTO } from '../model/statusUpdateDTO';
import { OTAUpdateStatusRespDTO } from '../model/oTAUpdateStatusRespDTO';
import { LocalStorageService, CryptoServiceService } from 'common-lib';
import { Configuration } from '../configuration';

describe('TriggerUpdateServiceForListOfVehicleService', () => {
  let service: TriggerUpdateServiceForListOfVehicleService;
  let httpMock: HttpTestingController;
  let localStorageServiceSpy: jasmine.SpyObj<LocalStorageService>;
  let cryptoServiceSpy: jasmine.SpyObj<CryptoServiceService>;

  beforeEach(() => {
    const localStorageSpy = jasmine.createSpyObj('LocalStorageService', ['getItem']);
    const cryptoServiceMock = jasmine.createSpyObj('CryptoServiceService', ['decryptData']);

    localStorageSpy.getItem.and.returnValue('encrypted-config');
    cryptoServiceMock.decryptData.and.returnValue({ otaServiceBasePath: 'http://test-api.com' });

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        TriggerUpdateServiceForListOfVehicleService,
        { provide: LocalStorageService, useValue: localStorageSpy },
        { provide: CryptoServiceService, useValue: cryptoServiceMock },
        { provide: Configuration, useValue: new Configuration({ accessToken: 'test-token' }) }
      ]
    });

    service = TestBed.inject(TriggerUpdateServiceForListOfVehicleService);
    httpMock = TestBed.inject(HttpTestingController);
    localStorageServiceSpy = TestBed.inject(LocalStorageService) as jasmine.SpyObj<LocalStorageService>;
    cryptoServiceSpy = TestBed.inject(CryptoServiceService) as jasmine.SpyObj<CryptoServiceService>;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should set basePath from decrypted config', () => {
    expect(service['basePath']).toBe('http://test-api.com');
  });

  describe('updateVehiclesOTAStatus', () => {
    it('should send a POST request with correct parameters', () => {
      const mockBody: StatusUpdateDTO[] = [
        { deviceId: 1, logicalDeviceId: 'device1', manifestVersionId: 1, srNo: 'SR001' }
      ];
      const mockResponse: OTAUpdateStatusRespDTO[] = [
        { deviceId: 1, manifestVersionId: 1, srNo: 'SR001' }
      ];

      service.updateVehiclesOTAStatus(mockBody).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/updates/vehicles/status/initiate/list`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockBody);
      expect(req.request.headers.get('Authorization')).toBe('Bearer test-token');
      expect(req.request.headers.get('Content-Type')).toBe('application/json');
      expect(req.request.headers.get('Accept')).toBe('application/json');

      req.flush(mockResponse);
    });

    it('should throw an error if body is null', () => {
      expect(() => service.updateVehiclesOTAStatus(null as any)).toThrowError('Required parameter body was null or undefined when calling updateVehiclesOTAStatus.');
    });
  });

  describe('canConsumeForm', () => {
    it('should return true if consumes array contains multipart/form-data', () => {
      expect(service['canConsumeForm'](['multipart/form-data'])).toBeTruthy();
    });

    it('should return false if consumes array does not contain multipart/form-data', () => {
      expect(service['canConsumeForm'](['application/json'])).toBeFalsy();
    });
  });
});

import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TriggerUpdateServiceForVehicleService } from './triggerUpdateServiceForVehicle.service';
import { StatusUpdateDTO } from '../model/statusUpdateDTO';
import { OTAUpdateStatusRespDTO } from '../model/oTAUpdateStatusRespDTO';
import { LocalStorageService, CryptoServiceService } from 'common-lib';
import { Configuration } from '../configuration';

describe('TriggerUpdateServiceForVehicleService', () => {
  let service: TriggerUpdateServiceForVehicleService;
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
        TriggerUpdateServiceForVehicleService,
        { provide: LocalStorageService, useValue: localStorageSpy },
        { provide: CryptoServiceService, useValue: cryptoServiceMock },
        { provide: Configuration, useValue: new Configuration({ accessToken: 'test-token' }) }
      ]
    });

    service = TestBed.inject(TriggerUpdateServiceForVehicleService);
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

  describe('changeUpdateStatus', () => {
    it('should send a POST request with correct parameters', () => {
      const mockBody: StatusUpdateDTO = { deviceId: 1, logicalDeviceId: 'device1', manifestVersionId: 1, srNo: 'SR001' };
      const mockResponse: OTAUpdateStatusRespDTO = { deviceId: 1, manifestVersionId: 1, srNo: 'SR001' };

      service.changeUpdateStatus(mockBody).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/updates/vehicles/status/initiate`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockBody);
      expect(req.request.headers.get('Authorization')).toBe('Bearer test-token');
      expect(req.request.headers.get('Content-Type')).toBe('application/json');
      expect(req.request.headers.get('Accept')).toBe('application/json');

      req.flush(mockResponse);
    });

    it('should throw an error if body is null', () => {
      expect(() => service.changeUpdateStatus(null as any)).toThrowError('Required parameter body was null or undefined when calling changeUpdateStatus.');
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

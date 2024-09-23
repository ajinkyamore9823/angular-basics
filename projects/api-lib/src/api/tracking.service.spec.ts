import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TrackingService } from './tracking.service';
import { LocalStorageService, CryptoServiceService } from 'common-lib';
import { Configuration } from '../configuration';
import { BASE_PATH } from '../variables';
// import { Tracking, VehicleIdFromDeviceId } from '../model/models';
import { Tracking } from '../model/tracking';
import { VehicleIdFromDeviceId } from '../model/vehicleIdFromDeviceId';

describe('TrackingService', () => {
  let service: TrackingService;
  let httpMock: HttpTestingController;
  let localStorageServiceMock: jasmine.SpyObj<LocalStorageService>;
  let cryptoServiceMock: jasmine.SpyObj<CryptoServiceService>;
  const mockBasePath = 'http://example.com';

  describe('TrackingService', () => {
    let service: TrackingService;
    let httpMock: HttpTestingController;
    let localStorageServiceMock: jasmine.SpyObj<LocalStorageService>;
    let cryptoServiceMock: jasmine.SpyObj<CryptoServiceService>;
    const mockBasePath = 'http://example.com';
  
    beforeEach(() => {
      const localStorageSpy = jasmine.createSpyObj('LocalStorageService', ['getItem']);
      const cryptoSpy = jasmine.createSpyObj('CryptoServiceService', ['decryptData']);
  
      const mockConfiguration: Configuration = {
        basePath: mockBasePath,
        selectHeaderAccept: jasmine.createSpy('selectHeaderAccept').and.returnValue('application/json'),
        selectHeaderContentType: jasmine.createSpy('selectHeaderContentType').and.returnValue('application/json'),
        withCredentials: false,
        isJsonMime: jasmine.createSpy('isJsonMime').and.callFake((mime: string) => {
          const jsonMime: RegExp = new RegExp('^(application\/json|[^;/ \t]+\/[^;/ \t]+[+]json)[ \t]*(;.*)?$', 'i');
          return mime !== null && (jsonMime.test(mime) || mime.toLowerCase() === 'application/json-patch+json');
        })
      };
  
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [
          TrackingService,
          { provide: LocalStorageService, useValue: localStorageSpy },
          { provide: CryptoServiceService, useValue: cryptoSpy },
          { provide: Configuration, useValue: mockConfiguration },
          { provide: BASE_PATH, useValue: mockBasePath }
        ]
      });
  
      localStorageServiceMock = TestBed.inject(LocalStorageService) as jasmine.SpyObj<LocalStorageService>;
      cryptoServiceMock = TestBed.inject(CryptoServiceService) as jasmine.SpyObj<CryptoServiceService>;
      
      localStorageServiceMock.getItem.and.returnValue('encrypted_config');
      cryptoServiceMock.decryptData.and.returnValue({ trackingServiceBasePath: mockBasePath });
  
      service = TestBed.inject(TrackingService);
      httpMock = TestBed.inject(HttpTestingController);
    });
  
    afterEach(() => {
      httpMock.verify();
    });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize with decrypted base path', () => {
    expect(service['basePath']).toBe(mockBasePath);
  });

  describe('getAUser', () => {
    it('should send a GET request to the correct URL', () => {
      const deviceId = 'test-device-id';
      service.getAUser(deviceId).subscribe();

      const req = httpMock.expectOne(`${mockBasePath}/tracking/${deviceId}`);
      expect(req.request.method).toBe('GET');
    });

    it('should throw an error if deviceId is null or undefined', () => {
      expect(() => service.getAUser(null)).toThrowError('Required parameter deviceId was null or undefined when calling getAUser.');
    });
  });

  describe('getAVehicleTracing', () => {
    it('should send a POST request to the correct URL with payload and authorization', () => {
      const payload: Tracking = { vehicleId: 'test-vehicle' };
      const authToken = 'Bearer token';
      service.getAVehicleTracing(payload, authToken).subscribe();

      const req = httpMock.expectOne(`${mockBasePath}/tracking/tracing`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(payload);
      expect(req.request.headers.get('Authorization')).toBe(authToken);
    });

    it('should throw an error if payload is null or undefined', () => {
      expect(() => service.getAVehicleTracing(null, 'token')).toThrowError('Required parameter payload was null or undefined when calling getAVehicleTracing.');
    });

    it('should throw an error if authorization is null or undefined', () => {
      expect(() => service.getAVehicleTracing({}, null)).toThrowError('Required parameter authorization was null or undefined when calling getAVehicleTracing.');
    });
  });

  describe('getLiveLatitudelongitudeOfTheDevice', () => {
    it('should send a POST request to the correct URL', () => {
      service.getLiveLatitudelongitudeOfTheDevice().subscribe();

      const req = httpMock.expectOne(`${mockBasePath}/tracking/poolId`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toBeNull();
    });
  });

  describe('getLiveLatitudelongitudeOfTheDevice_1', () => {
    it('should send a POST request to the correct URL with payload', () => {
      const payload: VehicleIdFromDeviceId = { vehicle_ids: ['id1', 'id2'] };
      service.getLiveLatitudelongitudeOfTheDevice_1(payload).subscribe();

      const req = httpMock.expectOne(`${mockBasePath}/tracking/latest/live`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(payload);
    });

    it('should throw an error if payload is null or undefined', () => {
      expect(() => service.getLiveLatitudelongitudeOfTheDevice_1(null)).toThrowError('Required parameter payload was null or undefined when calling getLiveLatitudelongitudeOfTheDevice_1.');
    });
  });

  describe('getTheUserAuthentication', () => {
    it('should send a POST request to the correct URL', () => {
      service.getTheUserAuthentication().subscribe();

      const req = httpMock.expectOne(`${mockBasePath}/tracking/authenticateUser`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toBeNull();
    });
  });

  describe('canConsumeForm', () => {
    it('should return true if consumes array contains multipart/form-data', () => {
      const result = service['canConsumeForm'](['multipart/form-data', 'application/json']);
      expect(result).toBe(true);
    });

    it('should return false if consumes array does not contain multipart/form-data', () => {
      const result = service['canConsumeForm'](['application/json']);
      expect(result).toBe(false);
    });
  });
  });
});
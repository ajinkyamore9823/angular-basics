import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TelemetryResourceService } from './telemetryResource.service';
import { LocalStorageService, CryptoServiceService } from 'common-lib';

import { TblTelemetry } from '../model/tblTelemetry';
import { GeofenceDTO } from '../model/geofenceDTO';
import { HttpClient } from '@angular/common/http';
import { Configuration } from 'api-lib/configuration';

describe('TelemetryResourceService', () => {
  let service: TelemetryResourceService;
  let httpMock: HttpTestingController;
  let localStorageMock: jasmine.SpyObj<LocalStorageService>;
  let cryptoServiceMock: jasmine.SpyObj<CryptoServiceService>;
  let httpClient: HttpClient;

  beforeEach(() => {
    localStorageMock = jasmine.createSpyObj('LocalStorageService', ['getItem']);
    cryptoServiceMock = jasmine.createSpyObj('CryptoServiceService', ['decryptData']);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        TelemetryResourceService,
        { provide: LocalStorageService, useValue: localStorageMock },
        { provide: CryptoServiceService, useValue: cryptoServiceMock }
      ]
    });

    localStorageMock.getItem.and.returnValue('encrypted_config');
    cryptoServiceMock.decryptData.and.returnValue({ activityServiceBasePath: 'https://example.com' });

    httpClient = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(TelemetryResourceService);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create TblTelemetry', () => {
    const mockTelemetry: TblTelemetry = {
      assetId: 1,
      deviceId: 1,
      packetId: 1,
      createdAt: { seconds: 1631318400, nanos: 0 }
    };

    service.createTblTelemetryUsingPOST(mockTelemetry).subscribe(response => {
      expect(response).toEqual(mockTelemetry);
    });

    const req = httpMock.expectOne('https://example.com/api/v1/activity/telemetries');
    expect(req.request.method).toBe('POST');
    req.flush(mockTelemetry);
  });

  it('should delete TblTelemetry', () => {
    service.deleteTblTelemetryUsingDELETE(1).subscribe(response => {
      expect(response).toBeNull();
    });

    const req = httpMock.expectOne('https://example.com/api/v1/activity/telemetries/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  it('should get all TblTelemetries', () => {
    const mockTelemetries: TblTelemetry[] = [
      { assetId: 1, deviceId: 1, packetId: 1, createdAt: { seconds: 1631318400, nanos: 0 } },
      { assetId: 2, deviceId: 2, packetId: 2, createdAt: { seconds: 1631318400, nanos: 0 } }
    ];

    service.getAllTblTelemetriesUsingGET().subscribe(response => {
      expect(response).toEqual(mockTelemetries);
    });

    const req = httpMock.expectOne('https://example.com/api/v1/activity/telemetries');
    expect(req.request.method).toBe('GET');
    req.flush(mockTelemetries);
  });

  it('should get TblTelemetry by id', () => {
    const mockTelemetry: TblTelemetry = {
      assetId: 1,
      deviceId: 1,
      packetId: 1,
      createdAt: { seconds: 1631318400, nanos: 0 }
    };

    service.getTblTelemetryUsingGET(1).subscribe(response => {
      expect(response).toEqual(mockTelemetry);
    });

    const req = httpMock.expectOne('https://example.com/api/v1/activity/telemetries/1');
    expect(req.request.method).toBe('GET');
    req.flush(mockTelemetry);
  });

  it('should locate assets in geofence', () => {
    const mockGeofence: GeofenceDTO = {
      latitude: 0,
      longitude: 0,
      radius: 100
    };
    const mockResponse: number[] = [1, 2, 3];

    service.locateAssetsInGeofenceUsingPOST(mockGeofence).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('https://example.com/api/v1/activity/telemetries/locate-asset-geofence');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should track assets', () => {
    const mockAssetIds: number[] = [1, 2, 3];
    const mockResponse: TblTelemetry[] = [
      { assetId: 1, deviceId: 1, packetId: 1, createdAt: { seconds: 1631318400, nanos: 0 } },
      { assetId: 2, deviceId: 2, packetId: 2, createdAt: { seconds: 1631318400, nanos: 0 } },
      { assetId: 3, deviceId: 3, packetId: 3, createdAt: { seconds: 1631318400, nanos: 0 } }
    ];

    service.trackUsingPOST(mockAssetIds).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('https://example.com/api/v1/activity/telemetries/track');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should track assets till current timestamp', () => {
    const mockAssetIds: number[] = [1, 2, 3];
    const mockResponse: TblTelemetry[] = [
      { assetId: 1, deviceId: 1, packetId: 1, createdAt: { seconds: 1631318400, nanos: 0 } },
      { assetId: 2, deviceId: 2, packetId: 2, createdAt: { seconds: 1631318400, nanos: 0 } },
      { assetId: 3, deviceId: 3, packetId: 3, createdAt: { seconds: 1631318400, nanos: 0 } }
    ];

    service.trackTillCurrentTimestampUsingPOST(mockAssetIds).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('https://example.com/api/v1/activity/telemetries/track/current');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should update TblTelemetry', () => {
    const mockTelemetry: TblTelemetry = {
      assetId: 1,
      deviceId: 1,
      packetId: 1,
      createdAt: { seconds: 1631318400, nanos: 0 }
    };

    service.updateTblTelemetryUsingPUT(mockTelemetry).subscribe(response => {
      expect(response).toEqual(mockTelemetry);
    });

    const req = httpMock.expectOne('https://example.com/api/v1/activity/telemetries');
    expect(req.request.method).toBe('PUT');
    req.flush(mockTelemetry);
  });

  it('should handle errors', () => {
    service.createTblTelemetryUsingPOST({} as TblTelemetry).subscribe(
      () => fail('should have failed with an error'),
      (error: Error) => {
        expect(error.message).toContain('Error');
      }
    );

    const req = httpMock.expectOne('https://example.com/api/v1/activity/telemetries');
    req.flush('Error occurred', { status: 500, statusText: 'Server Error' });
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

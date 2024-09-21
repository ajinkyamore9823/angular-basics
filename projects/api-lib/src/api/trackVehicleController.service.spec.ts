import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TrackVehicleControllerService } from './trackVehicleController.service';
import { Configuration } from '../configuration';
import { BASE_PATH } from '../variables';
import {
  TrackingSessionRequestDTO,
  TrackingSessionResponseDTO,
  ApiSessionResponseDTO,
  DeviceLocationDTO,
  PageOfTblTrackingSessionDTO,
  VehicleAdtnlDetailsReqDTO,
  VehicleAdtnlDetailsResDTO,
  UpdateVehicleAdtnlDetailsResDTO
} from '../model/models';

describe('TrackVehicleControllerService', () => {
  let service: TrackVehicleControllerService;
  let httpMock: HttpTestingController;
  const basePath = 'http://example.com';
  const fullBasePath = `${basePath}tracking`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        TrackVehicleControllerService,
        {
          provide: Configuration,
          useValue: new Configuration({
            basePath: basePath,
          })
        },
        { provide: BASE_PATH, useValue: basePath }
      ]
    });
    service = TestBed.inject(TrackVehicleControllerService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('initiateTrackingSessionUsingPOST1', () => {
    it('should send a POST request to initiate tracking session', () => {
      const mockRequest: TrackingSessionRequestDTO = { customerId: 1, deviceId: 2, durationHours: 3 };
      const mockResponse: TrackingSessionResponseDTO = { trackingSessionId: 1, customerId: 1, deviceId: 2 };
      const vehicleId = 123;

      service.initiateTrackingSessionUsingPOST1(mockRequest, vehicleId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${fullBasePath}/api/v1/track/vehicle/${vehicleId}/session/start`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockRequest);
      req.flush(mockResponse);
    });
  });

  describe('stopTrackingSessionForVehicleUsingPUT', () => {
    it('should send a PUT request to stop tracking session', () => {
      const vehicleId = 123;
      const customerId = 456;
      const trackingSessionId = 789;
      const mockResponse: ApiSessionResponseDTO[] = [{ trackingSessionId: 789, vehicleId: 123 }];

      service.stopTrackingSessionForVehicleUsingPUT(vehicleId, customerId, trackingSessionId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${fullBasePath}/api/v1/track/vehicle/${vehicleId}/session/stop?customer-id=${customerId}&tracking-session-id=${trackingSessionId}`);
      expect(req.request.method).toBe('PUT');
      req.flush(mockResponse);
    });
  });

  describe('getAllLocationsForVehicleSessionUsingGET', () => {
    it('should send a GET request to get all locations for vehicle session', () => {
      const trackingSessionId = 789;
      const vehicleId = 123;
      const mockResponse: DeviceLocationDTO[] = [{ deviceId: 2, latitude: 40.7128, longitude: -74.0060 }];

      service.getAllLocationsForVehicleSessionUsingGET(trackingSessionId, vehicleId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${fullBasePath}/api/v1/track/vehicle/${vehicleId}/session/locations?tracking-session-id=${trackingSessionId}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getTrackingSessionsForVehicleUsingGET', () => {
    it('should send a GET request to get tracking sessions for vehicle', () => {
      const vehicleId = 123;
      const mockResponse: PageOfTblTrackingSessionDTO = { content: [], totalElements: 0 };

      service.getTrackingSessionsForVehicleUsingGET(vehicleId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${fullBasePath}/api/v1/track/vehicle/${vehicleId}/sessions`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });

    it('should include query parameters when provided', () => {
      const vehicleId = 123;
      const fromDate = '2023-01-01 00:00:00';
      const page = 0;
      const size = 10;
      const sort = ['id,desc'];
      const toDate = '2023-12-31 23:59:59';
  
      service.getTrackingSessionsForVehicleUsingGET(vehicleId, fromDate, page, size, sort, toDate).subscribe();
  
      const expectedUrl = `${fullBasePath}/api/v1/track/vehicle/${vehicleId}/sessions?fromDate=2023-01-01%2000:00:00&page=${page}&size=${size}&sort=id,desc&toDate=2023-12-31%2023:59:59`;
      
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('GET');
      req.flush({});
    });
  });

  describe('getVehicleAdtnlDetailsUsingGET', () => {
    it('should send a GET request to get vehicle additional details', () => {
      const vehicleVIN = 'ABC123';
      const mockResponse: VehicleAdtnlDetailsResDTO = { vehicleVIN: 'ABC123', friendlyName: 'My Car' };

      service.getVehicleAdtnlDetailsUsingGET(vehicleVIN).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${fullBasePath}/api/v1/track/vehicle/adtnl/${vehicleVIN}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('updateVehicleAdtnlDetailsUsingPUT', () => {
    it('should send a PUT request to update vehicle additional details', () => {
      const vehicleVIN = 'ABC123';
      const mockRequest: VehicleAdtnlDetailsReqDTO = { friendlyName: 'My Updated Car' };
      const mockResponse: UpdateVehicleAdtnlDetailsResDTO = { message: 'Updated successfully', vehicleVIN: 'ABC123' };

      service.updateVehicleAdtnlDetailsUsingPUT(mockRequest, vehicleVIN).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${fullBasePath}/api/v1/track/vehicle/adtnl/${vehicleVIN}`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(mockRequest);
      req.flush(mockResponse);
    });
  });

  describe('getAllFaultsUsingGET', () => {
    it('should send a GET request to get all faults', () => {
      const vehicleId = 123;
      const mockResponse = 5; // Assuming 5 faults

      service.getAllFaultsUsingGET(vehicleId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${fullBasePath}/api/v1/track/vehicle/${vehicleId}/fault/count`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('canConsumeForm', () => {
    it('should return true if consumes array contains multipart/form-data', () => {
      expect(service['canConsumeForm'](['multipart/form-data'])).toBe(true);
    });

    it('should return false if consumes array does not contain multipart/form-data', () => {
      expect(service['canConsumeForm'](['application/json'])).toBe(false);
    });
  });
});

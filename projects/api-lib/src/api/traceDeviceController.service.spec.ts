import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TraceDeviceControllerService } from './traceDeviceController.service';
import { Configuration } from '../configuration';
import { TraceDetailsResponseDTO } from '../model/traceDetailsResponseDTO';

describe('TraceDeviceControllerService', () => {
  let service: TraceDeviceControllerService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        TraceDeviceControllerService,
        {
          provide: Configuration,
          useValue: new Configuration({ basePath: 'http://example.com' })
        }
      ]
    });
    service = TestBed.inject(TraceDeviceControllerService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAssetLastReportedLocationUsingGET', () => {
    it('should get last reported location for asset', () => {
      const assetId = 'ABC123';
      const mockResponse: TraceDetailsResponseDTO = {
        assetId: 'ABC123',
        assetType: 'VEHICLE',
        locationCount: 1,
        locations: [{ /* mock location data */ }],
        speedUnit: 'KMH'
      };

      service.getAssetLastReportedLocationUsingGET(assetId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/trace/device/${assetId}/location/last`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('traceAssetPastLocationsUsingGET', () => {
    it('should trace past locations for asset', () => {
      const assetId = 'ABC123';
      const assetType = 'VEHICLE';
      const fromDateTime = '2023-01-01 00:00:00';
      const toDateTime = '2023-01-02 00:00:00';
      const pastDurationHours = 24;

      const mockResponse: TraceDetailsResponseDTO = {
        assetId: 'ABC123',
        assetType: 'VEHICLE',
        fromDateTime: '2023-01-01 00:00:00',
        toDateTime: '2023-01-02 00:00:00',
        locationCount: 24,
        locations: [/* mock location data */],
        speedUnit: 'KMH'
      };

      service.traceAssetPastLocationsUsingGET(assetId, assetType, fromDateTime, pastDurationHours, toDateTime).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(req => req.url === `${service['basePath']}/api/v1/trace/device/${assetId}/location`);
      expect(req.request.method).toBe('GET');
      expect(req.request.params.get('assetType')).toBe(assetType);
      expect(req.request.params.get('fromDateTime')).toBe(fromDateTime);
      expect(req.request.params.get('pastDurationHours')).toBe(pastDurationHours.toString());
      expect(req.request.params.get('toDateTime')).toBe(toDateTime);
      req.flush(mockResponse);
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

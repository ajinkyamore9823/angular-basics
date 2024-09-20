import { TestBed } from '@angular/core/testing';  
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TripSessionControllerService } from './tripSessionController.service';
import { TrackingSessionDTO } from '../model/trackingSessionDTO';

describe('TripSessionControllerService', () => {
  let service: TripSessionControllerService;
  let httpMock: HttpTestingController;
  let basePath: string;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TripSessionControllerService]  
    });
    service = TestBed.inject(TripSessionControllerService);
    httpMock = TestBed.inject(HttpTestingController);
    basePath = (service as any).basePath;
  });

  afterEach(() => {
    httpMock.verify();  
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAllTrackingSessionsUsingGET', () => {
    it('should get all tracking sessions', () => {
      const mockResponse: TrackingSessionDTO[] = [
        {
          tripId: 1,
          tripName: 'Trip 1',
          vin: 'ABC123',
          status: TrackingSessionDTO.StatusEnum.ACTIVE
        } 
      ];

      service.getAllTrackingSessionsUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/trip/sessions/view/all`);
      expect(req.request.method).toBe('GET');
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
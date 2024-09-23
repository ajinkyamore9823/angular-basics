import { TestBed } from '@angular/core/testing';  
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TripSessionControllerService } from './tripSessionController.service';
import { TrackingSessionDTO } from '../model/trackingSessionDTO';
import { Configuration } from 'api-lib/configuration';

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
  it('should set basePath correctly when provided', () => {
    const testBasePath = 'http://test.com';
    const testService = new TripSessionControllerService(httpMock as any, testBasePath, null);
    expect((testService as any).basePath).toBe('http://test.comtracking');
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
    const testService = new TripSessionControllerService(httpMock as any, null, testConfig);
    expect((testService as any).configuration).toEqual(testConfig);
  });
});

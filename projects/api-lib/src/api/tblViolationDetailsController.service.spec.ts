import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TblViolationDetailsControllerService } from './tblViolationDetailsController.service';
import { BASE_PATH } from '../variables';
import { ViolationDetailsReqDTO, ViolationDetailsResponseDTO, PageOfViolationDetailDTO, ViolationDetailDTO, ViolationCountResponseDTO } from '../model/models';

// Mock Timestamp type if it's not available
type Timestamp = {
  nanos: number;
  seconds: number;
};

describe('TblViolationDetailsControllerService', () => {
  let service: TblViolationDetailsControllerService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        TblViolationDetailsControllerService,
        { provide: BASE_PATH, useValue: 'http://example.com' }
      ]
    });
    service = TestBed.inject(TblViolationDetailsControllerService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('createViolationTypeUsingPOST1', () => {
    it('should create a violation', () => {
      const mockReq: ViolationDetailsReqDTO = {
        assetId: '123',
        assetType: 'VEHICLE',
        geofenceId: 1,
        geofenceName: 'Test Geofence',
        violationType: 'INBOUND',
        violatedAt: '2023-09-11T12:00:00Z'
      };
      const mockRes: ViolationDetailsResponseDTO = {
        assetId: '123',
        assetType: 'VEHICLE',
        geofenceId: 1,
        geofenceName: 'Test Geofence',
        violationType: 'INBOUND',
        violatedAt: { seconds: 1631361600, nanos: 0 } // This represents '2023-09-11T12:00:00Z'
      };

      service.createViolationTypeUsingPOST1(mockReq).subscribe(res => {
        expect(res).toEqual(mockRes);
      });

      const req = httpMock.expectOne(req => req.url.includes('violations/create') && req.method === 'POST');
      expect(req.request.body).toEqual(mockReq);
      req.flush(mockRes);
    });
  });

  describe('getAllViolationsUsingGET', () => {
    it('should get all violations', () => {
      const mockRes: PageOfViolationDetailDTO = {
        content: [],
        totalElements: 0,
        totalPages: 0
      };

      service.getAllViolationsUsingGET().subscribe(res => {
        expect(res).toEqual(mockRes);
      });

      const req = httpMock.expectOne(req => req.url.includes('violations/view/all') && req.method === 'GET');
      req.flush(mockRes);
    });

    it('should handle pagination and sorting', () => {
      const mockRes: PageOfViolationDetailDTO = {
        content: [],
        totalElements: 0,
        totalPages: 0
      };

      service.getAllViolationsUsingGET(1, 10, ['id,desc']).subscribe(res => {
        expect(res).toEqual(mockRes);
      });

      const req = httpMock.expectOne(req => 
        req.url.includes('violations/view/all') && 
        req.method === 'GET' &&
        req.params.get('page') === '1' &&
        req.params.get('size') === '10' &&
        req.params.get('sort') === 'id,desc'
      );
      req.flush(mockRes);
    });
  });

  describe('getViolationCountForGeofenceIdUsingGET', () => {
    it('should get violation count for geofence ID', () => {
      const geofenceId = 1;
      const lastNDays = 7;
      const mockRes: ViolationCountResponseDTO[] = [{
        count: 5,
        date: '2023-09-11',
        dayNo: 1
      }];

      service.getViolationCountForGeofenceIdUsingGET(geofenceId, lastNDays).subscribe(res => {
        expect(res).toEqual(mockRes);
      });

      const req = httpMock.expectOne(req => 
        req.url.includes(`geofence/${geofenceId}/violations/counts/${lastNDays}`) && 
        req.method === 'GET'
      );
      req.flush(mockRes);
    });
  });

  describe('getViolationDetailsByGeofenceIDUsingGET', () => {
    it('should get violations by geofence ID', () => {
      const geofenceId = 1;
      const mockRes: ViolationDetailDTO[] = [{
        assetId: '123',
        assetType: 'VEHICLE',
        geofenceId: 1,
        geofenceName: 'Test Geofence',
        violationType: 'INBOUND'
      }];

      service.getViolationDetailsByGeofenceIDUsingGET(geofenceId).subscribe(res => {
        expect(res).toEqual(mockRes);
      });

      const req = httpMock.expectOne(req => 
        req.url.includes(`geofence/${geofenceId}/violations/view`) && 
        req.method === 'GET'
      );
      req.flush(mockRes);
    });
  });

  describe('getViolationDetailsByViolationIDUsingGET', () => {
    it('should get violation details by violation ID', () => {
      const violationId = 1;
      const mockRes: ViolationDetailDTO = {
        assetId: '123',
        assetType: 'VEHICLE',
        geofenceId: 1,
        geofenceName: 'Test Geofence',
        violationType: 'INBOUND'
      };

      service.getViolationDetailsByViolationIDUsingGET(violationId).subscribe(res => {
        expect(res).toEqual(mockRes);
      });

      const req = httpMock.expectOne(req => 
        req.url.includes(`violations/${violationId}/view`) && 
        req.method === 'GET'
      );
      req.flush(mockRes);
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

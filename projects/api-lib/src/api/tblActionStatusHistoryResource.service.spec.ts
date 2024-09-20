import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TblActionStatusHistoryResourceService } from './tblActionStatusHistoryResource.service';
import { BASE_PATH } from '../variables';
import { TblActionStatusHistory } from '../model/tblActionStatusHistory';

describe('TblActionStatusHistoryResourceService', () => {
  let service: TblActionStatusHistoryResourceService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        TblActionStatusHistoryResourceService,
        { provide: BASE_PATH, useValue: 'http://example.com' }
      ]
    });
    service = TestBed.inject(TblActionStatusHistoryResourceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('CRUD operations', () => {
    const dummyActionStatusHistory: TblActionStatusHistory = {
      actionStatusHistoryId: 1
    };

    it('should create a TblActionStatusHistory', () => {
      service.createTblActionStatusHistoryUsingPOST(dummyActionStatusHistory).subscribe(response => {
        expect(response).toEqual(dummyActionStatusHistory);
      });

      const req = httpMock.expectOne(request => request.url.includes('/api/action-status-histories') && request.method === 'POST');
      expect(req.request.body).toEqual(dummyActionStatusHistory);
      req.flush(dummyActionStatusHistory);
    });

    it('should get all TblActionStatusHistories', () => {
      const dummyActionStatusHistories: TblActionStatusHistory[] = [dummyActionStatusHistory];

      service.getAllTblActionStatusHistoriesUsingGET().subscribe(response => {
        expect(response).toEqual(dummyActionStatusHistories);
      });

      const req = httpMock.expectOne(request => request.url.includes('/api/action-status-histories') && request.method === 'GET');
      req.flush(dummyActionStatusHistories);
    });

    it('should get a TblActionStatusHistory by id', () => {
      const id = 1;

      service.getTblActionStatusHistoryUsingGET(id).subscribe(response => {
        expect(response).toEqual(dummyActionStatusHistory);
      });

      const req = httpMock.expectOne(request => request.url.includes(`/api/action-status-histories/${id}`) && request.method === 'GET');
      req.flush(dummyActionStatusHistory);
    });

    it('should update a TblActionStatusHistory', () => {
      service.updateTblActionStatusHistoryUsingPUT(dummyActionStatusHistory).subscribe(response => {
        expect(response).toEqual(dummyActionStatusHistory);
      });

      const req = httpMock.expectOne(request => request.url.includes('/api/action-status-histories') && request.method === 'PUT');
      expect(req.request.body).toEqual(dummyActionStatusHistory);
      req.flush(dummyActionStatusHistory);
    });

    it('should delete a TblActionStatusHistory', () => {
      const id = 1;

      service.deleteTblActionStatusHistoryUsingDELETE(id).subscribe(response => {
        expect(response).toBeNull();
      });

      const req = httpMock.expectOne(request => request.url.includes(`/api/action-status-histories/${id}`) && request.method === 'DELETE');
      req.flush(null);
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
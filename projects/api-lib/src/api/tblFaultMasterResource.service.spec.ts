import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TblFaultMasterResourceService } from './tblFaultMasterResource.service';
import { BASE_PATH } from '../variables';
import { TblFaultMaster } from '../model/tblFaultMaster';

describe('TblFaultMasterResourceService', () => {
  let service: TblFaultMasterResourceService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        TblFaultMasterResourceService,
        { provide: BASE_PATH, useValue: 'http://example.com' }
      ]
    });
    service = TestBed.inject(TblFaultMasterResourceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('CRUD operations', () => {
    const dummyFaultMaster: TblFaultMaster = {
      faultCode: 'FC001',
      faultName: 'Test Fault'
    };

    it('should create a TblFaultMaster', () => {
      service.createTblFaultMasterUsingPOST(dummyFaultMaster).subscribe(response => {
        expect(response).toEqual(dummyFaultMaster);
      });

      const req = httpMock.expectOne(request => request.url.includes('/api/fault-masters') && request.method === 'POST');
      expect(req.request.body).toEqual(dummyFaultMaster);
      req.flush(dummyFaultMaster);
    });

    it('should get all TblFaultMasters', () => {
      const dummyFaultMasters: TblFaultMaster[] = [dummyFaultMaster];

      service.getAllTblFaultMastersUsingGET().subscribe(response => {
        expect(response).toEqual(dummyFaultMasters);
      });

      const req = httpMock.expectOne(request => request.url.includes('/api/fault-masters') && request.method === 'GET');
      req.flush(dummyFaultMasters);
    });

    it('should get a TblFaultMaster by id', () => {
      const id = 1;

      service.getTblFaultMasterUsingGET(id).subscribe(response => {
        expect(response).toEqual(dummyFaultMaster);
      });

      const req = httpMock.expectOne(request => request.url.includes(`/api/fault-masters/${id}`) && request.method === 'GET');
      req.flush(dummyFaultMaster);
    });

    it('should update a TblFaultMaster', () => {
      service.updateTblFaultMasterUsingPUT(dummyFaultMaster).subscribe(response => {
        expect(response).toEqual(dummyFaultMaster);
      });

      const req = httpMock.expectOne(request => request.url.includes('/api/fault-masters') && request.method === 'PUT');
      expect(req.request.body).toEqual(dummyFaultMaster);
      req.flush(dummyFaultMaster);
    });

    it('should delete a TblFaultMaster', () => {
      const id = 1;

      service.deleteTblFaultMasterUsingDELETE(id).subscribe(response => {
        expect(response).toBeNull();
      });

      const req = httpMock.expectOne(request => request.url.includes(`/api/fault-masters/${id}`) && request.method === 'DELETE');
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

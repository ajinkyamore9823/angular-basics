import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TblActionMasterResourceService } from './tblActionMasterResource.service';
import { TblActionMaster } from '../model/tblActionMaster';

describe('TblActionMasterResourceService', () => {
  let service: TblActionMasterResourceService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TblActionMasterResourceService]
    });
    service = TestBed.inject(TblActionMasterResourceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('createTblActionMasterUsingPOST', () => {
    it('should create a TblActionMaster', () => {
      const mockTblActionMaster: TblActionMaster = {
        actionName: 'Test Action',
        description: 'Test Description',
        isActive: true
      };

      service.createTblActionMasterUsingPOST(mockTblActionMaster).subscribe(response => {
        expect(response).toEqual(mockTblActionMaster);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/action-masters`);
      expect(req.request.method).toBe('POST');
      req.flush(mockTblActionMaster);
    });
  });

  describe('deleteTblActionMasterUsingDELETE', () => {
    it('should delete a TblActionMaster', () => {
      const id = 1;

      service.deleteTblActionMasterUsingDELETE(id).subscribe(response => {
        expect(response).toBeNull();
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/action-masters/${id}`);
      expect(req.request.method).toBe('DELETE');
      req.flush(null);
    });
  });

  describe('getAllTblActionMastersUsingGET', () => {
    it('should get all TblActionMasters', () => {
      const mockResponse: TblActionMaster[] = [
        { actionName: 'Action 1', isActive: true },
        { actionName: 'Action 2', isActive: false }
      ];

      service.getAllTblActionMastersUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/action-masters`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getTblActionMasterUsingGET', () => {
    it('should get a specific TblActionMaster', () => {
      const id = 1;
      const mockResponse: TblActionMaster = { actionName: 'Action 1', isActive: true };

      service.getTblActionMasterUsingGET(id).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/action-masters/${id}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('updateTblActionMasterUsingPUT', () => {
    it('should update a TblActionMaster', () => {
      const mockTblActionMaster: TblActionMaster = {
        id: 1,
        actionName: 'Updated Action',
        isActive: true
      };

      service.updateTblActionMasterUsingPUT(mockTblActionMaster).subscribe(response => {
        expect(response).toEqual(mockTblActionMaster);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/action-masters`);
      expect(req.request.method).toBe('PUT');
      req.flush(mockTblActionMaster);
    });
  });
});
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TblParameterMasterResourceService } from './tblParameterMasterResource.service';
import { TblParameterMaster } from '../model/tblParameterMaster';

describe('TblParameterMasterResourceService', () => {
  let service: TblParameterMasterResourceService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TblParameterMasterResourceService]
    });

    service = TestBed.inject(TblParameterMasterResourceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('createTblParameterMasterUsingPOST', () => {
    it('should create a TblParameterMaster', () => {
      const dummyParameterMaster: TblParameterMaster = {
        paramName: 'Test Param',
        assetType: 'Test Asset',
        defaultMaxThreshold: 100,
        defaultMinThreshold: 0,
        description: 'Test Description'
      };

      service.createTblParameterMasterUsingPOST(dummyParameterMaster).subscribe(response => {
        expect(response).toEqual(dummyParameterMaster);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/parameter-masters`);
      expect(req.request.method).toBe('POST');
      req.flush(dummyParameterMaster);
    });
  });

  describe('deleteTblParameterMasterUsingDELETE', () => {
    it('should delete a TblParameterMaster', () => {
      const id = 1;

      service.deleteTblParameterMasterUsingDELETE(id).subscribe(response => {
        expect(response).toBeNull();
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/parameter-masters/${id}`);
      expect(req.request.method).toBe('DELETE');
      req.flush(null);
    });
  });

  describe('getAllTblParameterMastersUsingGET', () => {
    it('should return an array of TblParameterMaster', () => {
      const dummyParameterMasters: TblParameterMaster[] = [
        { id: 1, paramName: 'Param1', assetType: 'Asset1' },
        { id: 2, paramName: 'Param2', assetType: 'Asset2' }
      ];

      service.getAllTblParameterMastersUsingGET().subscribe(response => {
        expect(response.length).toBe(2);
        expect(response).toEqual(dummyParameterMasters);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/parameter-masters`);
      expect(req.request.method).toBe('GET');
      req.flush(dummyParameterMasters);
    });
  });

  describe('getTblParameterMasterUsingGET', () => {
    it('should return a TblParameterMaster by id', () => {
      const id = 1;
      const dummyParameterMaster: TblParameterMaster = { id: 1, paramName: 'Param1', assetType: 'Asset1' };

      service.getTblParameterMasterUsingGET(id).subscribe(response => {
        expect(response).toEqual(dummyParameterMaster);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/parameter-masters/${id}`);
      expect(req.request.method).toBe('GET');
      req.flush(dummyParameterMaster);
    });
  });

  describe('updateTblParameterMasterUsingPUT', () => {
    it('should update a TblParameterMaster', () => {
      const dummyParameterMaster: TblParameterMaster = {
        id: 1,
        paramName: 'Updated Param',
        assetType: 'Updated Asset',
        defaultMaxThreshold: 200,
        defaultMinThreshold: 50,
        description: 'Updated Description'
      };

      service.updateTblParameterMasterUsingPUT(dummyParameterMaster).subscribe(response => {
        expect(response).toEqual(dummyParameterMaster);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/parameter-masters`);
      expect(req.request.method).toBe('PUT');
      req.flush(dummyParameterMaster);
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

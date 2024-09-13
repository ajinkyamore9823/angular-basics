import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TblParameterResourceService } from './tblParameterResource.service';
import { TblParameter } from '../model/tblParameter';
import { ParameterDTO } from '../model/parameterDTO';

describe('TblParameterResourceService', () => {
  let service: TblParameterResourceService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TblParameterResourceService]
    });

    service = TestBed.inject(TblParameterResourceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('createTblParameterUsingPOST', () => {
    it('should create a TblParameter', () => {
      const dummyParameter: TblParameter = {
        value: 100,
        assetId: 1,
        metaData: 'Test Metadata'
      };

      service.createTblParameterUsingPOST(dummyParameter).subscribe(response => {
        expect(response).toEqual(dummyParameter);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/health-monitoring/parameters`);
      expect(req.request.method).toBe('POST');
      req.flush(dummyParameter);
    });
  });

  describe('deleteTblParameterUsingDELETE', () => {
    it('should delete a TblParameter', () => {
      const id = 1;

      service.deleteTblParameterUsingDELETE(id).subscribe(response => {
        expect(response).toBeNull();
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/health-monitoring/parameters/${id}`);
      expect(req.request.method).toBe('DELETE');
      req.flush(null);
    });
  });

  describe('getAllTblParametersUsingGET', () => {
    it('should return an array of TblParameter', () => {
      const dummyParameters: TblParameter[] = [
        { id: 1, value: 100, assetId: 1 },
        { id: 2, value: 200, assetId: 2 }
      ];

      service.getAllTblParametersUsingGET().subscribe(response => {
        expect(response.length).toBe(2);
        expect(response).toEqual(dummyParameters);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/health-monitoring/parameters`);
      expect(req.request.method).toBe('GET');
      req.flush(dummyParameters);
    });
  });

  describe('getParameterValuesByAssetIdentifierNoUsingGET', () => {
    it('should return an array of ParameterDTO', () => {
      const assetIdentiferNo = 'ASSET001';
      const fromDate = '2023-01-01';
      const toDate = '2023-12-31';
      const dummyParameterDTOs: ParameterDTO[] = [
        { assetId: 1, parameterName: 'Param1', value: 100 },
        { assetId: 1, parameterName: 'Param2', value: 200 }
      ];

      service.getParameterValuesByAssetIdentifierNoUsingGET(assetIdentiferNo, fromDate, toDate).subscribe(response => {
        expect(response.length).toBe(2);
        expect(response).toEqual(dummyParameterDTOs);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/health-monitoring/parameters/assetIdentifierNo?assetIdentiferNo=${assetIdentiferNo}&fromDate=${fromDate}&toDate=${toDate}`);
      expect(req.request.method).toBe('GET');
      req.flush(dummyParameterDTOs);
    });
  });

  describe('getTblParameterUsingGET', () => {
    it('should return a TblParameter by id', () => {
      const id = 1;
      const dummyParameter: TblParameter = { id: 1, value: 100, assetId: 1 };

      service.getTblParameterUsingGET(id).subscribe(response => {
        expect(response).toEqual(dummyParameter);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/health-monitoring/parameters/${id}`);
      expect(req.request.method).toBe('GET');
      req.flush(dummyParameter);
    });
  });

  describe('updateTblParameterUsingPUT', () => {
    it('should update a TblParameter', () => {
      const dummyParameter: TblParameter = {
        id: 1,
        value: 150,
        assetId: 1,
        metaData: 'Updated Metadata'
      };

      service.updateTblParameterUsingPUT(dummyParameter).subscribe(response => {
        expect(response).toEqual(dummyParameter);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/v1/health-monitoring/parameters`);
      expect(req.request.method).toBe('PUT');
      req.flush(dummyParameter);
    });
  });
});
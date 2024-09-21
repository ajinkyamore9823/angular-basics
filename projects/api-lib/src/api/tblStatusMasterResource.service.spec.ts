import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { TblStatusMasterResourceService } from './tblStatusMasterResource.service';
import { TblStatusMaster } from '../model/tblStatusMaster';

describe('TblStatusMasterResourceService', () => {
  let service: TblStatusMasterResourceService;
  let httpClientSpy: jasmine.SpyObj<HttpClient>;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    httpClientSpy = jasmine.createSpyObj('HttpClient', ['get', 'post', 'put', 'delete']);
    
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        TblStatusMasterResourceService,
        { provide: HttpClient, useValue: httpClientSpy },
        { provide: 'BASE_PATH', useValue: 'http://example.com' }
      ]
    });
    service = TestBed.inject(TblStatusMasterResourceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create a TblStatusMaster', (done: DoneFn) => {
    const dummyStatusMaster: TblStatusMaster = { status: 'Active', description: 'Test Status' };
    httpClientSpy.post.and.returnValue(of(dummyStatusMaster));

    service.createTblStatusMasterUsingPOST(dummyStatusMaster).subscribe({
      next: response => {
        expect(response).toEqual(dummyStatusMaster);
        done();
      },
      error: done.fail
    });
    expect(httpClientSpy.post.calls.count()).toBe(1);
  });

  it('should delete a TblStatusMaster', (done: DoneFn) => {
    const id = 1;
    httpClientSpy.delete.and.returnValue(of({}));

    service.deleteTblStatusMasterUsingDELETE(id).subscribe({
      next: response => {
        expect(response).toBeTruthy();
        done();
      },
      error: done.fail
    });
    expect(httpClientSpy.delete.calls.count()).toBe(1);
  });

  it('should get all TblStatusMasters', (done: DoneFn) => {
    const dummyStatusMasters: TblStatusMaster[] = [
      { id: 1, status: 'Active', description: 'Test Status 1' },
      { id: 2, status: 'Inactive', description: 'Test Status 2' }
    ];
    httpClientSpy.get.and.returnValue(of(dummyStatusMasters));

    service.getAllTblStatusMastersUsingGET().subscribe({
      next: response => {
        expect(response).toEqual(dummyStatusMasters);
        done();
      },
      error: done.fail
    });
    expect(httpClientSpy.get.calls.count()).toBe(1);
  });

  it('should get a TblStatusMaster by id', (done: DoneFn) => {
    const id = 1;
    const dummyStatusMaster: TblStatusMaster = { id: 1, status: 'Active', description: 'Test Status' };
    httpClientSpy.get.and.returnValue(of(dummyStatusMaster));

    service.getTblStatusMasterUsingGET(id).subscribe({
      next: response => {
        expect(response).toEqual(dummyStatusMaster);
        done();
      },
      error: done.fail
    });
    expect(httpClientSpy.get.calls.count()).toBe(1);
  });

  it('should update a TblStatusMaster', (done: DoneFn) => {
    const dummyStatusMaster: TblStatusMaster = { id: 1, status: 'Updated', description: 'Updated Test Status' };
    httpClientSpy.put.and.returnValue(of(dummyStatusMaster));

    service.updateTblStatusMasterUsingPUT(dummyStatusMaster).subscribe({
      next: response => {
        expect(response).toEqual(dummyStatusMaster);
        done();
      },
      error: done.fail
    });
    expect(httpClientSpy.put.calls.count()).toBe(1);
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
  it('should handle basePath in constructor', () => {
    expect((service as any).basePath).toBe(undefined);
  });

  // it('should handle configuration in constructor', () => {
  //   const testConfig = { apiKeys: { 'api_key': 'test-api-key' } };
  //   const serviceWithConfig = new TblStatusMasterResourceService(httpMock as any, 'http://example.com', testConfig);
  //   expect(serviceWithConfig.configuration).toEqual(testConfig);
  // });

  // it('should handle pagination and sorting parameters in getAllTblStatusMastersUsingGET', (done) => {
  //   const mockStatusMasters: TblStatusMaster[] = [
  //     { id: 1, status: 'Active', description: 'Test Status 1' },
  //     { id: 2, status: 'Inactive', description: 'Test Status 2' }
  //   ];

  //   service.getAllTblStatusMastersUsingGET(1, 10, ['status,asc']).subscribe(response => {
  //     expect(response).toEqual(mockStatusMasters);
  //     done();
  //   });

  //   const req = httpMock.expectOne(req => 
  //     req.url === `${(service as any).basePath}/api/status-masters` &&
  //     req.params.get('page') === '1' &&
  //     req.params.get('size') === '10' &&
  //     req.params.get('sort') === 'status,asc'
  //   );
  //   expect(req.request.method).toBe('GET');
  //   req.flush(mockStatusMasters);
  // });

  it('should handle error when tblStatusMaster is null in createTblStatusMasterUsingPOST', () => {
    expect(() => service.createTblStatusMasterUsingPOST(null)).toThrowError(
      'Required parameter tblStatusMaster was null or undefined when calling createTblStatusMasterUsingPOST.'
    );
  });

  it('should handle error when id is null in getTblStatusMasterUsingGET', () => {
    expect(() => service.getTblStatusMasterUsingGET(null)).toThrowError(
      'Required parameter id was null or undefined when calling getTblStatusMasterUsingGET.'
    );
  });

  it('should handle error when tblStatusMaster is null in updateTblStatusMasterUsingPUT', () => {
    expect(() => service.updateTblStatusMasterUsingPUT(null)).toThrowError(
      'Required parameter tblStatusMaster was null or undefined when calling updateTblStatusMasterUsingPUT.'
    );
  });

  // it('should set Accept and Content-Type headers correctly in createTblStatusMasterUsingPOST', (done) => {
  //   const mockStatusMaster: TblStatusMaster = { status: 'Active', description: 'Test Status' };

  //   service.createTblStatusMasterUsingPOST(mockStatusMaster).subscribe(() => {
  //     done();
  //   });

  //   const req = httpMock.expectOne(`${(service as any).basePath}/api/status-masters`);
  //   expect(req.request.method).toBe('POST');
  //   expect(req.request.headers.get('Accept')).toBe('*/*');
  //   expect(req.request.headers.get('Content-Type')).toBe('application/json');
  //   req.flush(mockStatusMaster);
  // });

  // it('should handle null values in query parameters for getAllTblStatusMastersUsingGET', (done) => {
  //   service.getAllTblStatusMastersUsingGET(null, null, null).subscribe(() => {
  //     done();
  //   });

  //   const req = httpMock.expectOne(req => 
  //     req.url === `${(service as any).basePath}/api/status-masters` &&
  //     !req.params.has('page') &&
  //     !req.params.has('size') &&
  //     !req.params.has('sort')
  //   );
  //   expect(req.request.method).toBe('GET');
  //   req.flush([]);
  // });
});

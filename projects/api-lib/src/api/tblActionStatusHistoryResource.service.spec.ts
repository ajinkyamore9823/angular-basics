import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TblActionStatusHistoryResourceService } from './tblActionStatusHistoryResource.service';
import { BASE_PATH } from '../variables';
import { TblActionStatusHistory } from '../model/tblActionStatusHistory';
import { Configuration } from 'api-lib/configuration';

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
  it('should handle null parameters in getAllTblActionStatusHistoriesUsingGET', () => {
    service.getAllTblActionStatusHistoriesUsingGET(null, null, null).subscribe();

    const req = httpMock.expectOne(`${service['basePath']}/api/action-status-histories`);
    expect(req.request.method).toBe('GET');
    req.flush([]);
  });

  it('should handle pagination and sorting parameters in getAllTblActionStatusHistoriesUsingGET', () => {
    const page = 1;
    const size = 10;
    const sort = ['name,asc'];

    service.getAllTblActionStatusHistoriesUsingGET(page, size, sort).subscribe();

    const req = httpMock.expectOne(`${service['basePath']}/api/action-status-histories?page=1&size=10&sort=name,asc`);
    expect(req.request.method).toBe('GET');
    req.flush([]);
  });

  it('should handle null id in getTblActionStatusHistoryUsingGET', () => {
    expect(() => service.getTblActionStatusHistoryUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getTblActionStatusHistoryUsingGET.');
  });

  it('should handle null tblActionStatusHistory in createTblActionStatusHistoryUsingPOST', () => {
    expect(() => service.createTblActionStatusHistoryUsingPOST(null)).toThrowError('Required parameter tblActionStatusHistory was null or undefined when calling createTblActionStatusHistoryUsingPOST.');
  });

  it('should handle null tblActionStatusHistory in updateTblActionStatusHistoryUsingPUT', () => {
    expect(() => service.updateTblActionStatusHistoryUsingPUT(null)).toThrowError('Required parameter tblActionStatusHistory was null or undefined when calling updateTblActionStatusHistoryUsingPUT.');
  });

  it('should handle null id in deleteTblActionStatusHistoryUsingDELETE', () => {
    expect(() => service.deleteTblActionStatusHistoryUsingDELETE(null)).toThrowError('Required parameter id was null or undefined when calling deleteTblActionStatusHistoryUsingDELETE.');
  });

  it('should set basePath correctly when provided', () => {
    const testBasePath = 'http://test.comhealthmonitoring-management';
    const testService = new TblActionStatusHistoryResourceService(httpMock as any, testBasePath, null);
    expect((testService as any).basePath).toBe(testBasePath + 'healthmonitoring-management');
  });

  it('should handle httpHeaderAcceptSelected when undefined', () => {
    const dummyActionStatusHistory: TblActionStatusHistory = { actionStatusHistoryId: 1 };
    
    // Mock the configuration to return undefined for selectHeaderAccept
    spyOn(service['configuration'], 'selectHeaderAccept').and.returnValue(undefined);

    service.createTblActionStatusHistoryUsingPOST(dummyActionStatusHistory).subscribe();

    const req = httpMock.expectOne(`${service['basePath']}/api/action-status-histories`);
    expect(req.request.headers.has('Accept')).toBeFalsy();
    req.flush(dummyActionStatusHistory);
  });

  it('should handle httpContentTypeSelected when undefined', () => {
    const dummyActionStatusHistory: TblActionStatusHistory = { actionStatusHistoryId: 1 };
    
    // Mock the configuration to return undefined for selectHeaderContentType
    spyOn(service['configuration'], 'selectHeaderContentType').and.returnValue(undefined);

    service.createTblActionStatusHistoryUsingPOST(dummyActionStatusHistory).subscribe();

    const req = httpMock.expectOne(`${service['basePath']}/api/action-status-histories`);
    expect(req.request.headers.has('Content-Type')).toBeFalsy();
    req.flush(dummyActionStatusHistory);
  });

  it('should set configuration correctly when provided', () => {
    const testConfig: Configuration = {
      apiKeys: { test: 'key' },
      username: 'testuser',
      password: 'testpass',
      accessToken: 'testtoken',
      basePath: 'http://test.comhealthmonitoring-management',
      withCredentials: true,
      selectHeaderContentType: (contentTypes: string[]) => contentTypes[0],
      selectHeaderAccept: (accepts: string[]) => accepts[0],
      isJsonMime: (mime: string) => /^application\/json/.test(mime)
    };
    const testService = new TblActionStatusHistoryResourceService(httpMock as any, null, testConfig);
    expect((testService as any).configuration).toEqual(testConfig);
  });
});

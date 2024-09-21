import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { StateDefinerDTO } from '../model/stateDefinerDTO';
import { TblStateDefiner } from '../model/tblStateDefiner';
import { StateDefinerResourceService } from './stateDefinerResource.service';
import { Configuration } from 'api-lib/configuration';

describe('StateDefinerResourceService', () => {
  let service: StateDefinerResourceService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [StateDefinerResourceService]
    });
    service = TestBed.inject(StateDefinerResourceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create a state definer', () => {
    const mockStateDefiner: StateDefinerDTO = {
      isActive: true,
      stateDefinerDesc: 'Test Description',
      stateDefinerName: 'Test Name'
    };

    service.createStateUsingPOST(mockStateDefiner).subscribe(response => {
      expect(response).toEqual(mockStateDefiner);
    });

    const req = httpMock.expectOne('https://localhost:8085/api/v1/vehicle/state/');
    expect(req.request.method).toBe('POST');
    req.flush(mockStateDefiner);
  });

  it('should get all state definers', () => {
    const mockStateDefiners: TblStateDefiner[] = [
      { active: true, stateDefinerDesc: 'Test 1', stateDefinerName: 'Name 1', stateDefinerId: 1 },
      { active: false, stateDefinerDesc: 'Test 2', stateDefinerName: 'Name 2', stateDefinerId: 2 }
    ];

    service.getAllStatesUsingGET().subscribe(response => {
      expect(response).toEqual(mockStateDefiners);
    });

    const req = httpMock.expectOne('https://localhost:8085/api/v1/vehicle/state/');
    expect(req.request.method).toBe('GET');
    req.flush(mockStateDefiners);
  });

  it('should get a state definer by id', () => {
    const mockStateDefiner: TblStateDefiner = {
      active: true,
      stateDefinerDesc: 'Test Description',
      stateDefinerName: 'Test Name',
      stateDefinerId: 1
    };

    service.getActiveStateByIdUsingGET(1).subscribe(response => {
      expect(response).toEqual(mockStateDefiner);
    });

    const req = httpMock.expectOne('https://localhost:8085/api/v1/vehicle/state/1');
    expect(req.request.method).toBe('GET');
    req.flush(mockStateDefiner);
  });

  it('should update a state definer', () => {
    const mockStateDefiner: StateDefinerDTO = {
      isActive: true,
      stateDefinerDesc: 'Updated Description',
      stateDefinerName: 'Updated Name',
      stateDefinerId: 1
    };

    service.updateStateDefinerUsingPUT(mockStateDefiner).subscribe(response => {
      expect(response).toEqual(mockStateDefiner);
    });

    const req = httpMock.expectOne('https://localhost:8085/api/v1/vehicle/state/');
    expect(req.request.method).toBe('PUT');
    req.flush(mockStateDefiner);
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
    const testService = new StateDefinerResourceService(httpMock as any, testBasePath, null);
    expect((testService as any).basePath).toBe('http://test.com');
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
    const testService = new StateDefinerResourceService(httpMock as any, null, testConfig);
    expect((testService as any).configuration).toEqual(testConfig);
  });
});

import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TblActionMasterResourceService } from './tblActionMasterResource.service';
import { TblActionMaster } from '../model/tblActionMaster';
import { BASE_PATH } from 'api-lib';
import { Configuration } from '../configuration';

describe('TblActionMasterResourceService', () => {
  let service: TblActionMasterResourceService;
  let httpMock: HttpTestingController;
  const mockBasePath = 'http://example.com/api';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TblActionMasterResourceService,
        { provide: BASE_PATH, useValue: mockBasePath }
      ]
    });
    service = TestBed.inject(TblActionMasterResourceService);
    httpMock = TestBed.inject(HttpTestingController);

    (service as any).basePath = 'http://example.com/api/healthmonitoring-management';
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
  it('should set basePath correctly', () => {
    expect((service as any).basePath).toBe('http://example.com/api/healthmonitoring-management');
  });

  // it('should handle undefined configuration', () => {
  //   const serviceWithoutConfig = new TblActionMasterResourceService(TestBed.inject(HttpClientTestingModule), '/api', undefined);
  //   expect((serviceWithoutConfig as any).configuration).toBeDefined();
  // });

  it('should return false for canConsumeForm when no "multipart/form-data"', () => {
    const result = (service as any).canConsumeForm(['application/json']);
    expect(result).toBeFalsy();
  });

  it('should return true for canConsumeForm when "multipart/form-data" is present', () => {
    const result = (service as any).canConsumeForm(['multipart/form-data', 'application/json']);
    expect(result).toBeTruthy();
  });

  it('should throw an error when createTblActionMasterUsingPOST is called with null', () => {
    expect(() => service.createTblActionMasterUsingPOST(null)).toThrowError('Required parameter tblActionMaster was null or undefined when calling createTblActionMasterUsingPOST.');
  });

  it('should throw an error when deleteTblActionMasterUsingDELETE is called with null', () => {
    expect(() => service.deleteTblActionMasterUsingDELETE(null)).toThrowError('Required parameter id was null or undefined when calling deleteTblActionMasterUsingDELETE.');
  });

  it('should throw an error when getTblActionMasterUsingGET is called with null', () => {
    expect(() => service.getTblActionMasterUsingGET(null)).toThrowError('Required parameter id was null or undefined when calling getTblActionMasterUsingGET.');
  });

  it('should throw an error when updateTblActionMasterUsingPUT is called with null', () => {
    expect(() => service.updateTblActionMasterUsingPUT(null)).toThrowError('Required parameter tblActionMaster was null or undefined when calling updateTblActionMasterUsingPUT.');
  });

  it('should handle getAllTblActionMastersUsingGET with no parameters', () => {
    const mockResponse: TblActionMaster[] = [
      { id: 1, actionName: 'Action 1', isActive: true },
      { id: 2, actionName: 'Action 2', isActive: false }
    ];

    service.getAllTblActionMastersUsingGET().subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${(service as any).basePath}/api/action-masters`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should handle getAllTblActionMastersUsingGET with all parameters', () => {
    const mockResponse: TblActionMaster[] = [
      { id: 1, actionName: 'Action 1', isActive: true },
      { id: 2, actionName: 'Action 2', isActive: false }
    ];

    service.getAllTblActionMastersUsingGET(1, 10, ['name,asc']).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(request => 
      request.url === `${(service as any).basePath}/api/action-masters` &&
      request.method === 'GET' &&
      request.params.get('page') === '1' &&
      request.params.get('size') === '10' &&
      request.params.get('sort') === 'name,asc'
    );
    req.flush(mockResponse);
  });
  it('should set basePath correctly when provided', () => {
    const testBasePath = 'http://test.com';
    const testService = new TblActionMasterResourceService(httpMock as any, testBasePath, null);
    expect((testService as any).basePath).toBe('http://test.comhealthmonitoring-management');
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
    const testService = new TblActionMasterResourceService(httpMock as any, null, testConfig);
    expect((testService as any).configuration).toEqual(testConfig);
  });

});

import { TestBed } from '@angular/core/testing'; 
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { UpdateResourceService } from './updateResource.service';
import { PageOfDeviceUpdateRespDTO } from '../model/pageOfDeviceUpdateRespDTO';
import { DeviceUpdateRespDTO } from '../model/deviceUpdateRespDTO';
import { ApiAuthorityMapDTO } from '../model/apiAuthorityMapDTO';
import { Configuration } from 'api-lib/configuration';

describe('UpdateResourceService', () => {
  let service: UpdateResourceService;
  let httpMock: HttpTestingController;
  let basePath: string;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [UpdateResourceService]
    });
    service = TestBed.inject(UpdateResourceService);
    httpMock = TestBed.inject(HttpTestingController);  
    basePath = (service as any).basePath;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy(); 
  });

  describe('getAllCampaignUsingGET', () => {
    it('should get all campaigns', () => {
      const deviceId = 1;
      const mockResponse: PageOfDeviceUpdateRespDTO = {
        content: [],
        totalElements: 0
      };

      service.getAllCampaignUsingGET(deviceId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/updates/device/${deviceId}/status`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getAllUpdatePkgUsingGET', () => {
    it('should get update package by device update ID', () => {
      const deviceUpdateId = 'abc123';
      const mockResponse: DeviceUpdateRespDTO = {
        deviceId: 1,
        campaignId: 1,
        status: DeviceUpdateRespDTO.StatusEnum.UPDATEAVAILABLE
      };

      service.getAllUpdatePkgUsingGET(deviceUpdateId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/updates/devices/${deviceUpdateId}/check`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getApiAuthoritiesUsingGET', () => {
    it('should get API authorities', () => {
      const mockResponse: ApiAuthorityMapDTO[] = [];

      service.getApiAuthoritiesUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/api-authorities`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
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
  it('should set basePath correctly when provided', () => {
    const testBasePath = 'http://test.com';
    const testService = new UpdateResourceService(httpMock as any, testBasePath, null);
    expect((testService as any).basePath).toBe('http://test.comupdatemgmt');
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
    const testService = new UpdateResourceService(httpMock as any, null, testConfig);
    expect((testService as any).configuration).toEqual(testConfig);
  });
  describe('getAllCampaignUsingGET', () => {
    it('should handle null deviceId', () => {
      expect(() => service.getAllCampaignUsingGET(null)).toThrowError('Required parameter deviceId was null or undefined when calling getAllCampaignUsingGET.');
    });

    it('should handle all query parameters', () => {
      const deviceId = 1;
      const contentType = 'application/json';
      const page = 1;
      const size = 10;
      const sort = ['name,asc'];

      service.getAllCampaignUsingGET(deviceId, contentType, page, size, sort).subscribe();

      const req = httpMock.expectOne(`${basePath}/api/updates/device/${deviceId}/status?contentType=${contentType}&page=${page}&size=${size}&sort=name,asc`);
      expect(req.request.method).toBe('GET');
      req.flush({});
    });

    it('should handle undefined query parameters', () => {
      const deviceId = 1;

      service.getAllCampaignUsingGET(deviceId, undefined, undefined, undefined, undefined).subscribe();

      const req = httpMock.expectOne(`${basePath}/api/updates/device/${deviceId}/status`);
      expect(req.request.method).toBe('GET');
      req.flush({});
    });
  });

  describe('getAllUpdatePkgUsingGET', () => {
    it('should handle null deviceUpdateId', () => {
      expect(() => service.getAllUpdatePkgUsingGET(null)).toThrowError('Required parameter deviceUpdateId was null or undefined when calling getAllUpdatePkgUsingGET.');
    });
  });

  describe('getApiAuthoritiesUsingGET', () => {
    it('should handle different observe options', () => {
      service.getApiAuthoritiesUsingGET('response').subscribe(response => {
        expect(response.status).toBe(200);
      });

      const req = httpMock.expectOne(`${basePath}/api/api-authorities`);
      expect(req.request.method).toBe('GET');
      req.flush({}, { status: 200, statusText: 'OK' });
    });
  });

  it('should handle httpHeaderAcceptSelected when undefined', () => {
    // Mock the configuration to return undefined for selectHeaderAccept
    spyOn(service['configuration'], 'selectHeaderAccept').and.returnValue(undefined);

    service.getAllCampaignUsingGET(1).subscribe();

    const req = httpMock.expectOne(`${basePath}/api/updates/device/1/status`);
    expect(req.request.headers.has('Accept')).toBeFalsy();
    req.flush({});
  });

  it('should handle different reportProgress options', () => {
    service.getAllCampaignUsingGET(1, undefined, undefined, undefined, undefined, 'body', true).subscribe();

    const req = httpMock.expectOne(`${basePath}/api/updates/device/1/status`);
    expect(req.request.reportProgress).toBeTruthy();
    req.flush({});
  });
});

import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { SoftwareVersionResourceService } from './softwareVersionResource.service';
// import { SoftwareVersionDTO, SoftwareVersion, SoftwareVersionRespDTO } from '../model/models';
import { SoftwareVersionDTO } from 'api-lib/model/softwareVersionDTO';
import { SoftwareVersion } from 'api-lib/model/softwareVersion';
import { SoftwareVersionRespDTO } from '../model/softwareVersionRespDTO';
import { Configuration } from 'api-lib/configuration';

describe('SoftwareVersionResourceService', () => {
  let service: SoftwareVersionResourceService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [SoftwareVersionResourceService]
    });
    service = TestBed.inject(SoftwareVersionResourceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('createSoftwareVersionUsingPOST', () => {
    it('should create a new software version', () => {
      const mockDto: SoftwareVersionDTO = {
        name: 'Test Version',
        description: 'Test Description'
      };
      const mockResponse: SoftwareVersion = {
        id: 1,
        name: 'Test Version',
        description: 'Test Description',
        createdBy: 'Test User',
        createdOn: new Date(),
        isActive: true
      };

      service.createSoftwareVersionUsingPOST(mockDto).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/create-software-version`);
      expect(req.request.method).toBe('POST');
      req.flush(mockResponse);
    });
  });

  describe('disableSoftwareVersionUsingPUT', () => {
    it('should disable a software version', () => {
      const mockId = 1;
      const mockResponse: SoftwareVersionRespDTO = {
        id: 1,
        name: 'Test Version',
        isActive: false
      };

      service.disableSoftwareVersionUsingPUT(mockId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/disable-software-version/${mockId}`);
      expect(req.request.method).toBe('PUT');
      req.flush(mockResponse);
    });
  });

  describe('enableSoftwareVersionUsingPUT', () => {
    it('should enable a software version', () => {
      const mockName = 'Test Version';
      const mockResponse: SoftwareVersionRespDTO = {
        id: 1,
        name: 'Test Version',
        isActive: true
      };

      service.enableSoftwareVersionUsingPUT(mockName).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'PUT' && 
        request.url.includes('/api/enable-software-version/') &&
        decodeURIComponent(request.url).endsWith(mockName)
      );
      
      expect(req.request.method).toBe('PUT');
      req.flush(mockResponse);
    });
  });

  describe('getAllSoftwareVersionUsingGET', () => {
    it('should get all software versions', () => {
      const mockResponse: SoftwareVersion[] = [
        {
          id: 1,
          name: 'Version 1',
          description: 'Description 1',
          createdBy: 'User 1',
          createdOn: new Date(),
          isActive: true
        },
        {
          id: 2,
          name: 'Version 2',
          description: 'Description 2',
          createdBy: 'User 2',
          createdOn: new Date(),
          isActive: true
        }
      ];

      service.getAllSoftwareVersionUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/get-all-software-version`);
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
    const testService = new SoftwareVersionResourceService(httpMock as any, testBasePath, null);
    expect((testService as any).basePath).toBe('http://test.compackaging');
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
    const testService = new SoftwareVersionResourceService(httpMock as any, null, testConfig);
    expect((testService as any).configuration).toEqual(testConfig);
  });
});

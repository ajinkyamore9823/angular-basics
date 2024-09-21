import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { PackageVersionRuleResourceService } from './packageVersionRuleResource.service';
import { PackageVersionRule } from '../model/models';
import { Configuration } from 'api-lib/configuration';

// Create a mock service to expose the protected basePath
class MockPackageVersionRuleResourceService extends PackageVersionRuleResourceService {
  getBasePath() {
    return this.basePath;
  }
}

describe('PackageVersionRuleResourceService', () => {
  let service: MockPackageVersionRuleResourceService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        {
          provide: PackageVersionRuleResourceService,
          useClass: MockPackageVersionRuleResourceService
        }
      ]
    });
    service = TestBed.inject(PackageVersionRuleResourceService) as MockPackageVersionRuleResourceService;
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create a package version rule', () => {
    const mockRule: PackageVersionRule = {
      major: 1,
      minor: 0,
      release: 0,
      createdOn: new Date(),
      packageData: {} as any
    };

    service.createPackageVersionRuleUsingPOST(mockRule).subscribe(response => {
      expect(response).toEqual(mockRule);
    });

    const req = httpMock.expectOne(`${service.getBasePath()}/api/package-version-rules`);
    expect(req.request.method).toBe('POST');
    req.flush(mockRule);
  });

  it('should delete a package version rule', () => {
    const id = 1;

    service.deletePackageVersionRuleUsingDELETE(id).subscribe(response => {
      expect(response).toBeNull();
    });

    const req = httpMock.expectOne(`${service.getBasePath()}/api/package-version-rules/${id}`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  it('should get all package version rules', () => {
    const mockRules: PackageVersionRule[] = [
      {
        id: 1,
        major: 1,
        minor: 0,
        release: 0,
        createdOn: new Date(),
        packageData: {} as any
      }
    ];

    service.getAllPackageVersionRulesUsingGET().subscribe(response => {
      expect(response).toEqual(mockRules);
    });

    const req = httpMock.expectOne(`${service.getBasePath()}/api/package-version-rules`);
    expect(req.request.method).toBe('GET');
    req.flush(mockRules);
  });

  it('should get a package version rule by id', () => {
    const id = 1;
    const mockRule: PackageVersionRule = {
      id: 1,
      major: 1,
      minor: 0,
      release: 0,
      createdOn: new Date(),
      packageData: {} as any
    };

    service.getPackageVersionRuleUsingGET(id).subscribe(response => {
      expect(response).toEqual(mockRule);
    });

    const req = httpMock.expectOne(`${service.getBasePath()}/api/package-version-rules/${id}`);
    expect(req.request.method).toBe('GET');
    req.flush(mockRule);
  });

  it('should update a package version rule', () => {
    const mockRule: PackageVersionRule = {
      id: 1,
      major: 1,
      minor: 1,
      release: 0,
      createdOn: new Date(),
      packageData: {} as any
    };

    service.updatePackageVersionRuleUsingPUT(mockRule).subscribe(response => {
      expect(response).toEqual(mockRule);
    });

    const req = httpMock.expectOne(`${service.getBasePath()}/api/package-version-rules`);
    expect(req.request.method).toBe('PUT');
    req.flush(mockRule);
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
  it('should handle pagination parameters in getAllPackageVersionRulesUsingGET', () => {
    const mockRules: PackageVersionRule[] = [
      { id: 1, major: 1, minor: 0, release: 0, createdOn: new Date(), packageData: {} as any }
    ];

    service.getAllPackageVersionRulesUsingGET(1, 10, ['name,asc']).subscribe(response => {
      expect(response).toEqual(mockRules);
    });

    const req = httpMock.expectOne(req => 
      req.url === `${(service as any).basePath}/api/package-version-rules` &&
      req.params.get('page') === '1' &&
      req.params.get('size') === '10' &&
      req.params.get('sort') === 'name,asc'
    );
    expect(req.request.method).toBe('GET');
    req.flush(mockRules);
  });

  it('should handle error when id is null in getPackageVersionRuleUsingGET', () => {
    expect(() => service.getPackageVersionRuleUsingGET(null)).toThrowError(
      'Required parameter id was null or undefined when calling getPackageVersionRuleUsingGET.'
    );
  });

  it('should handle error when packageVersionRule is null in createPackageVersionRuleUsingPOST', () => {
    expect(() => service.createPackageVersionRuleUsingPOST(null)).toThrowError(
      'Required parameter packageVersionRule was null or undefined when calling createPackageVersionRuleUsingPOST.'
    );
  });

  it('should handle error when packageVersionRule is null in updatePackageVersionRuleUsingPUT', () => {
    expect(() => service.updatePackageVersionRuleUsingPUT(null)).toThrowError(
      'Required parameter packageVersionRule was null or undefined when calling updatePackageVersionRuleUsingPUT.'
    );
  });

  it('should correctly set Accept header in getPackageVersionRuleUsingGET', () => {
    const mockRule: PackageVersionRule = { id: 1, major: 1, minor: 0, release: 0, createdOn: new Date(), packageData: {} as any };

    service.getPackageVersionRuleUsingGET(1).subscribe(response => {
      expect(response).toEqual(mockRule);
    });

    const req = httpMock.expectOne(`${(service as any).basePath}/api/package-version-rules/1`);
    expect(req.request.method).toBe('GET');
    expect(req.request.headers.get('Accept')).toBe('*/*');
    req.flush(mockRule);
  });

  it('should correctly set Content-Type header in updatePackageVersionRuleUsingPUT', () => {
    const mockRule: PackageVersionRule = { id: 1, major: 1, minor: 0, release: 0, createdOn: new Date(), packageData: {} as any };

    service.updatePackageVersionRuleUsingPUT(mockRule).subscribe(response => {
      expect(response).toEqual(mockRule);
    });

    const req = httpMock.expectOne(`${(service as any).basePath}/api/package-version-rules`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.headers.get('Content-Type')).toBe('application/json');
    req.flush(mockRule);
  });
  it('should set basePath correctly when provided', () => {
    const testBasePath = 'http://test.com';
    const testService = new PackageVersionRuleResourceService(httpMock as any, testBasePath, null);
    expect((testService as any).basePath).toBe(testBasePath + 'packaging');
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
    const testService = new PackageVersionRuleResourceService(httpMock as any, null, testConfig);
    expect((testService as any).configuration).toEqual(testConfig);
  });
});

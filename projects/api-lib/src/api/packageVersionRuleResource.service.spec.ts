import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { PackageVersionRuleResourceService } from './packageVersionRuleResource.service';
import { PackageVersionRule } from '../model/models';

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
});
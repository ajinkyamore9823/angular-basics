import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { PackageVersionResourceService } from './packageVersionResource.service';
import { CreatePackageVersionDTO, PackageVersionResultDTO, PackageVersionFilterDTO, PageOfPackageVersionNewResponseDTO, PackageVersionSearchParamDTO, PackageVersionInfoDTO, UpdatePackageVersionDTO, UpdatePackageVersionRespDTO, IPackageVersion, IPackageSearchVersion } from '../model/models';

// Mock interfaces that were not found
interface PageOfPackagesVersionDTO {
  content: any[];
  totalElements: number;
}

interface PageOfPackageVersionInfoDTO {
  content: PackageVersionInfoDTO[];
  totalElements: number;
}

// Create a mock service to expose the protected basePath
class MockPackageVersionResourceService extends PackageVersionResourceService {
  getBasePath() {
    return this.basePath;
  }
}

describe('PackageVersionResourceService', () => {
  let service: MockPackageVersionResourceService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        {
          provide: PackageVersionResourceService,
          useClass: MockPackageVersionResourceService
        }
      ]
    });
    service = TestBed.inject(PackageVersionResourceService) as MockPackageVersionResourceService;
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create a package version', () => {
    const mockDto: CreatePackageVersionDTO = {
      activationTime: new Date(),
      description: 'Test',
      packageDataId: 1,
      version: '1.0.0'
    };
    const mockResponse: PackageVersionResultDTO = {
      packageVersionId: 1,
      version: '1.0.0'
    };

    service.createPackageVersionUsingPOST(mockDto).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.getBasePath()}/api/package-version`);
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should delete a package version', () => {
    const id = 1;

    service.deletePackageVersionUsingDELETE(id).subscribe(response => {
      expect(response).toBeNull();
    });

    const req = httpMock.expectOne(`${service.getBasePath()}/api/package-version/${id}`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  it('should get content versions for content', () => {
    const id = 1;
    const mockResponse: PageOfPackagesVersionDTO = {
      content: [],
      totalElements: 0
    };

    service.getContentVersionsForContentUsingGET1(id).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.getBasePath()}/api/packages/${id}/versions`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should get package version by id', () => {
    const id = 1;
    const mockResponse: PackageVersionInfoDTO = {
      versionId: 1,
      version: '1.0.0'
    };

    service.getPackageVersionByIdUsingGET(id).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.getBasePath()}/api/packages/versions/${id}`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should get package version by search criteria', () => {
    const deviceType = 'test';
    const mockResponse: IPackageVersion[] = [{
      packageVersionId: 1,
      version: '1.0.0'
    }];

    service.getPackageVersionBySearchCriteriaUsingGET(deviceType).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.getBasePath()}/api/package-versions?deviceType=${deviceType}`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should get package version by search criteria (POST)', () => {
    const mockDto: PackageVersionFilterDTO = {
      filterCriteria: 'test'
    };
    const mockResponse: PageOfPackageVersionNewResponseDTO = {
      content: [],
      totalElements: 0
    };

    service.getPackageVersionBySearchCriteriaUsingPOST(mockDto).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.getBasePath()}/api/package-versions/filter`);
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should get package version by search param', () => {
    const contentType = 'test';
    const dmsTargetType = 'test';
    const filename = 'test.zip';
    const hardwareType = 'test';
    const version = '1.0.0';
    const mockResponse: PackageVersionSearchParamDTO = {
      version: '1.0.0'
    };

    service.getPackageVersionBySearchParamUsingPOST(contentType, dmsTargetType, filename, hardwareType, version).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.getBasePath()}/api/package-versions/search-criteria?contentType=${contentType}&dmsTargetType=${dmsTargetType}&filename=${filename}&hardwareType=${hardwareType}&version=${version}`);
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should get package version by search', () => {
    const targetTypeId = 1;
    const mockResponse: IPackageSearchVersion[] = [{
      packageVersionId: 1,
      version: '1.0.0'
    }];

    service.getPackageVersionBySearchUsingPOST(targetTypeId).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.getBasePath()}/api/package-versions/search?targetTypeId=${targetTypeId}`);
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should get package versions', () => {
    const mockResponse: PageOfPackageVersionInfoDTO = {
      content: [],
      totalElements: 0
    };

    service.getPackageVersionUsingGET().subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.getBasePath()}/api/package-version`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should update package version', () => {
    const mockDto: UpdatePackageVersionDTO = {
      packageVersionId: 1,
      description: 'Updated'
    };
    const mockResponse: UpdatePackageVersionRespDTO = {
      description: 'Updated'
    };

    service.updatePackageVersionUsingPUT(mockDto).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.getBasePath()}/api/package-version`);
    expect(req.request.method).toBe('PUT');
    req.flush(mockResponse);
  });
});
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { PackageVersionResourceService } from './packageVersionResource.service';
import { CreatePackageVersionDTO, PackageVersionResultDTO, PackageVersionFilterDTO, PageOfPackageVersionNewResponseDTO, PackageVersionSearchParamDTO, PackageVersionInfoDTO, UpdatePackageVersionDTO, UpdatePackageVersionRespDTO, IPackageVersion, IPackageSearchVersion } from '../model/models';
import { Configuration } from 'api-lib/configuration';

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
  it('should handle error when creating package version', () => {
    const mockDto: CreatePackageVersionDTO = null;
  
    try {
      service.createPackageVersionUsingPOST(mockDto).subscribe(
        () => fail('expected an error, not package version'),
        (error: any) => {
          expect(error.message).toContain('Required parameter createPackageVersionDTO was null or undefined');
        }
      );
    } catch (error) {
      expect(error.message).toContain('Required parameter createPackageVersionDTO was null or undefined');
    }
  });

  it('should get content versions for content with parameters', () => {
    const id = 1;
    const page = 1;
    const size = 10;
    const sort = ['name,asc', 'id,desc'];
    const mockResponse: PageOfPackagesVersionDTO = {
      content: [],
      totalElements: 0
    };

    service.getContentVersionsForContentUsingGET1(id, page, size, sort).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.getBasePath()}/api/packages/${id}/versions?page=${page}&size=${size}&sort=${sort[0]}&sort=${sort[1]}`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);    
  });

  it('should get package version by search criteria with parameters', () => {
    const packageVersionFilterDTO: PackageVersionFilterDTO = {
      filterCriteria: 'test'  
    };
    const customerId = 123;
    const myPackages = true;
    const packageApprovalStatus = 'APPROVED';
    const page = 1;
    const size = 10;
    const sort = ['name,asc', 'id,desc'];

    const mockResponse: PageOfPackageVersionNewResponseDTO = {
      content: [],
      totalElements: 0
    };

    service.getPackageVersionBySearchCriteriaUsingPOST(packageVersionFilterDTO, customerId, myPackages, packageApprovalStatus, page, size, sort)
      .subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

    const req = httpMock.expectOne(r => 
      r.url === `${service.getBasePath()}/api/package-versions/filter` &&
      r.params.get('customerId') === `${customerId}` &&
      r.params.get('myPackages') === `${myPackages}` && 
      r.params.get('packageApprovalStatus') === packageApprovalStatus &&
      r.params.get('page') === `${page}` &&
      r.params.get('size') === `${size}` &&
      r.params.getAll('sort').length === sort.length
    );
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should get package version by search param with parameters', () => {
    const contentType = 'test';
    const dmsTargetType = 'test'; 
    const filename = 'test.zip';
    const hardwareType = 'test';
    const version = '1.0.0';
    const title = 'test';

    const mockResponse: PackageVersionSearchParamDTO = {
      version: '1.0.0'  
    };

    service.getPackageVersionBySearchParamUsingPOST(contentType, dmsTargetType, filename, hardwareType, version, title)
      .subscribe(response => {
        expect(response).toEqual(mockResponse);  
      });

    const expectedUrl = `${service.getBasePath()}/api/package-versions/search-criteria?` +
      `contentType=${contentType}&dmsTargetType=${dmsTargetType}&filename=${filename}` +
      `&hardwareType=${hardwareType}&title=${title}&version=${version}`;
    
    const req = httpMock.expectOne(expectedUrl);
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should handle error when required id is undefined', () => {
    try {
      service.getPackageVersionByIdUsingGET(undefined).subscribe(
        () => fail('expected an error, not package version'),
        (error: any) => {
          expect(error.message).toContain('Required parameter id was null or undefined');
        }
      );
    } catch (error) {
      expect(error.message).toContain('Required parameter id was null or undefined');
    }
  });
  describe('getPackageVersionBySearchParamUsingPOST', () => {
    it('should throw an error when contentType is null or undefined', () => {
      const dmsTargetType = 'test';
      const filename = 'test.zip';
      const hardwareType = 'test';
      const version = '1.0.0';
      const title = 'test';
  
      expect(() => {
        service.getPackageVersionBySearchParamUsingPOST(null, dmsTargetType, filename, hardwareType, version, title);
      }).toThrowError('Required parameter contentType was null or undefined when calling getPackageVersionBySearchParamUsingPOST.');
  
      expect(() => {
        service.getPackageVersionBySearchParamUsingPOST(undefined, dmsTargetType, filename, hardwareType, version, title);
      }).toThrowError('Required parameter contentType was null or undefined when calling getPackageVersionBySearchParamUsingPOST.');
    });
  
    it('should throw an error when dmsTargetType is null or undefined', () => {
      const contentType = 'test';
      const filename = 'test.zip';
      const hardwareType = 'test';
      const version = '1.0.0';
      const title = 'test';
  
      expect(() => {
        service.getPackageVersionBySearchParamUsingPOST(contentType, null, filename, hardwareType, version, title);
      }).toThrowError('Required parameter dmsTargetType was null or undefined when calling getPackageVersionBySearchParamUsingPOST.');
  
      expect(() => {
        service.getPackageVersionBySearchParamUsingPOST(contentType, undefined, filename, hardwareType, version, title);
      }).toThrowError('Required parameter dmsTargetType was null or undefined when calling getPackageVersionBySearchParamUsingPOST.');
    });
  
    it('should throw an error when filename is null or undefined', () => {
      const contentType = 'test';
      const dmsTargetType = 'test';
      const hardwareType = 'test';
      const version = '1.0.0'; 
      const title = 'test';
  
      expect(() => {
        service.getPackageVersionBySearchParamUsingPOST(contentType, dmsTargetType, null, hardwareType, version, title);
      }).toThrowError('Required parameter filename was null or undefined when calling getPackageVersionBySearchParamUsingPOST.');
  
      expect(() => {
        service.getPackageVersionBySearchParamUsingPOST(contentType, dmsTargetType, undefined, hardwareType, version, title);
      }).toThrowError('Required parameter filename was null or undefined when calling getPackageVersionBySearchParamUsingPOST.');
    });
  
    it('should throw an error when hardwareType is null or undefined', () => {
      const contentType = 'test';
      const dmsTargetType = 'test';
      const filename = 'test.zip';
      const version = '1.0.0';
      const title = 'test';
  
      expect(() => {
        service.getPackageVersionBySearchParamUsingPOST(contentType, dmsTargetType, filename, null, version, title);
      }).toThrowError('Required parameter hardwareType was null or undefined when calling getPackageVersionBySearchParamUsingPOST.');
  
      expect(() => {
        service.getPackageVersionBySearchParamUsingPOST(contentType, dmsTargetType, filename, undefined, version, title);      
      }).toThrowError('Required parameter hardwareType was null or undefined when calling getPackageVersionBySearchParamUsingPOST.');
    });
  
    it('should throw an error when version is null or undefined', () => {
      const contentType = 'test';
      const dmsTargetType = 'test';
      const filename = 'test.zip';
      const hardwareType = 'test';
      const title = 'test';
  
      expect(() => {  
        service.getPackageVersionBySearchParamUsingPOST(contentType, dmsTargetType, filename, hardwareType, null, title);
      }).toThrowError('Required parameter version was null or undefined when calling getPackageVersionBySearchParamUsingPOST.');
  
      expect(() => {
        service.getPackageVersionBySearchParamUsingPOST(contentType, dmsTargetType, filename, hardwareType, undefined, title);
      }).toThrowError('Required parameter version was null or undefined when calling getPackageVersionBySearchParamUsingPOST.');
    });
  
    it('should get package version by search param with valid parameters', () => {
      const contentType = 'test';
      const dmsTargetType = 'test';
      const filename = 'test.zip'; 
      const hardwareType = 'test';
      const version = '1.0.0';
      const title = 'test';
  
      const mockResponse: PackageVersionSearchParamDTO = {
        version: '1.0.0'
      };
  
      service.getPackageVersionBySearchParamUsingPOST(contentType, dmsTargetType, filename, hardwareType, version, title)
        .subscribe(response => {
          expect(response).toEqual(mockResponse);
        });
  
      const expectedUrl = `${service.getBasePath()}/api/package-versions/search-criteria?` +
        `contentType=${contentType}&dmsTargetType=${dmsTargetType}&filename=${filename}` +
        `&hardwareType=${hardwareType}&title=${title}&version=${version}`;
  
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('POST');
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
  it('should handle null deviceType in getPackageVersionBySearchCriteriaUsingGET', () => {
    expect(() => {
      service.getPackageVersionBySearchCriteriaUsingGET(null);
    }).toThrowError('Required parameter deviceType was null or undefined when calling getPackageVersionBySearchCriteriaUsingGET.');
  });

  it('should handle contentType and target parameters in getPackageVersionBySearchCriteriaUsingGET', () => {
    const deviceType = 'testDevice';
    const contentType = 'testContent';
    const target = 'testTarget';

    service.getPackageVersionBySearchCriteriaUsingGET(deviceType, contentType, target).subscribe();

    const req = httpMock.expectOne(
      `${(service as any).basePath}/api/package-versions?contentType=${contentType}&deviceType=${deviceType}&target=${target}`
    );
    expect(req.request.method).toBe('GET');
  });

  it('should handle null targetTypeId in getPackageVersionBySearchUsingPOST', () => {
    expect(() => {
      service.getPackageVersionBySearchUsingPOST(null);
    }).toThrowError('Required parameter targetTypeId was null or undefined when calling getPackageVersionBySearchUsingPOST.');
  });

  it('should handle pagination parameters in getPackageVersionUsingGET', () => {
    const page = 0;
    const size = 10;
    const sort = ['name,asc', 'version,desc'];

    service.getPackageVersionUsingGET(page, size, sort).subscribe();

    const req = httpMock.expectOne(
      `${(service as any).basePath}/api/package-version?page=${page}&size=${size}&sort=${sort[0]}&sort=${sort[1]}`
    );
    expect(req.request.method).toBe('GET');
  });

  it('should handle all parameters in getPackageVersionBySearchCriteriaUsingPOST', () => {
    const packageVersionFilterDTO = { filterCriteria: 'test' };
    const customerId = 123;
    const myPackages = true;
    const packageApprovalStatus = 'APPROVED';
    const page = 0;
    const size = 10;
    const sort = ['name,asc'];

    service.getPackageVersionBySearchCriteriaUsingPOST(
      packageVersionFilterDTO,
      customerId,
      myPackages,
      packageApprovalStatus,
      page,
      size,
      sort
    ).subscribe();

    const req = httpMock.expectOne((request) => {
      return request.url === `${(service as any).basePath}/api/package-versions/filter` &&
             request.params.get('customerId') === customerId.toString() &&
             request.params.get('myPackages') === myPackages.toString() &&
             request.params.get('packageApprovalStatus') === packageApprovalStatus &&
             request.params.get('page') === page.toString() &&
             request.params.get('size') === size.toString() &&
             request.params.get('sort') === sort[0];
    });
    expect(req.request.method).toBe('POST');
  });

  it('should handle all parameters in getPackageVersionBySearchParamUsingPOST', () => {
    const contentType = 'testContent';
    const dmsTargetType = 'testTarget';
    const filename = 'test.zip';
    const hardwareType = 'testHardware';
    const version = '1.0.0';
    const title = 'Test Title';

    service.getPackageVersionBySearchParamUsingPOST(
      contentType,
      dmsTargetType,
      filename,
      hardwareType,
      version,
      title
    ).subscribe();

    const req = httpMock.expectOne((request) => {
      return request.url === `${(service as any).basePath}/api/package-versions/search-criteria` &&
             request.params.get('contentType') === contentType &&
             request.params.get('dmsTargetType') === dmsTargetType &&
             request.params.get('filename') === filename &&
             request.params.get('hardwareType') === hardwareType &&
             request.params.get('version') === version &&
             request.params.get('title') === title;
    });
    expect(req.request.method).toBe('POST');
  });
  it('should set basePath correctly when provided', () => {
    const testBasePath = 'http://test.com';
    const testService = new PackageVersionResourceService(httpMock as any, testBasePath, null);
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
    const testService = new PackageVersionResourceService(httpMock as any, null, testConfig);
    expect((testService as any).configuration).toEqual(testConfig);
  });
});
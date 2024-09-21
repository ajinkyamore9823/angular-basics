import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProgramDataResourceService } from './programDataResource.service';
import { CreateProgramDTO, EmulatorCreateDTO, ProjectProgramMappingDTO, CreateProgramUserDTO, ThisModelUsedAsRequestToModifyPrjectAndProgramMapping, RequestBodyToCreateDocument, GetProgramDTO, PageOfGetProgramDTO, ProgramRespDTO } from '../model/models';
import { Configuration } from 'api-lib/configuration';

describe('ProgramDataResourceService', () => {
  let service: ProgramDataResourceService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProgramDataResourceService]
    });
    service = TestBed.inject(ProgramDataResourceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('createProgramDataUsingPOST', () => {
    it('should create program data', () => {
      const mockProgramData: CreateProgramDTO = {
        description: 'Test description',
        documentationUrl: 'http://test.com',
        email: 'test@example.com',
        name: 'Test Program'
      };
      const mockResponse = { successMessage: 'Program created successfully' };

      service.createProgramDataUsingPOST(mockProgramData).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/program`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockProgramData);
      req.flush(mockResponse);
    });
  });

  describe('getAllProgramByNameUsingGET', () => {
    it('should get program by name', () => {
      const mockResponse: GetProgramDTO = {
        id: 1,
        name: 'Test Program',
        description: 'Test description',
        createdBy: 'Test User',
        createdOn: new Date(),
        documentationUrl: 'http://test.com',
        email: 'test@example.com',
        updatedBy: 'Test User',
        updatedOn: new Date()
      };

      service.getAllProgramByNameUsingGET('Test Program').subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/program/name?tag=Test%20Program`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getAllProgramUsingGET', () => {
    it('should get all programs', () => {
      const mockResponse: PageOfGetProgramDTO = {
        content: [
          {
            id: 1,
            name: 'Program 1',
            description: 'Description 1',
            createdBy: 'User 1',
            createdOn: new Date(),
            documentationUrl: 'http://test1.com',
            email: 'test1@example.com'
          },
          {
            id: 2,
            name: 'Program 2',
            description: 'Description 2',
            createdBy: 'User 2',
            createdOn: new Date(),
            documentationUrl: 'http://test2.com',
            email: 'test2@example.com'
          }
        ],
        totalElements: 2,
        totalPages: 1,
        size: 10,
        number: 0,
        numberOfElements: 2,
        first: true,
        last: true,
        empty: false
      };

      service.getAllProgramUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/programs`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('updateProgramProjectMappingDataUsingPUT', () => {
    it('should update program project mapping', () => {
      const mockMappingData: ThisModelUsedAsRequestToModifyPrjectAndProgramMapping = {
        programId: 1,
        projectId: 2
      };
      const mockResponse = { successMessage: 'Mapping updated successfully' };

      service.updateProgramProjectMappingDataUsingPUT(mockMappingData).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/program/mapping`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(mockMappingData);
      req.flush(mockResponse);
    });
  });

  describe('createDocumentDataUsingPOST', () => {
    it('should create document data', () => {
      const mockDocumentData: RequestBodyToCreateDocument = {
        author: 'Test Author',
        description: 'Test description',
        documentUrl: 'http://test-doc.com',
        fileSource: 'local',
        name: 'Test Document',
        programId: 1,
        size: 1024,
        version: '1.0'
      };
      const mockResponse = { successMessage: 'Document created successfully' };

      service.createDocumentDataUsingPOST(mockDocumentData).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/program/document`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockDocumentData);
      req.flush(mockResponse);
    });
  });
  describe('getAllProgramByUserMappingUsingGET', () => {
    it('should get all programs by user mapping', () => {
      const mockResponse: PageOfGetProgramDTO = {
        content: [
          {
            id: 1,
            name: 'Program 1',
            description: 'Description 1',
            createdBy: 'User 1',
            createdOn: new Date(),
            documentationUrl: 'http://test1.com',
            email: 'test1@example.com'
          },
          {
            id: 2,
            name: 'Program 2',
            description: 'Description 2',
            createdBy: 'User 2',
            createdOn: new Date(),
            documentationUrl: 'http://test2.com',
            email: 'test2@example.com'
          }
        ],
        totalElements: 2,
        totalPages: 1,
        size: 10,
        number: 0,
        numberOfElements: 2,
        first: true,
        last: true,
        empty: false
      };

      service.getAllProgramByUserMappingUsingGET(true, 1).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/programs/user?mapped=true&userId=1`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });
  describe('createProgramProjectMappingDataUsingPOST', () => {
    it('should create program project mapping data', () => {
      const mockProjectProgramMappingDTO: ProjectProgramMappingDTO = {
        programId: 1,
        projectId: 2
      };
      const mockResponse: ProgramRespDTO = { successMessage: 'Mapping created successfully' };

      service.createProgramProjectMappingDataUsingPOST(mockProjectProgramMappingDTO).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/program/mapping`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockProjectProgramMappingDTO);
      req.flush(mockResponse);
    });

    it('should handle null programMappingData', () => {
      expect(() => service.createProgramProjectMappingDataUsingPOST(null)).toThrowError(
        'Required parameter programMappingData was null or undefined when calling createProgramProjectMappingDataUsingPOST.'
      );
    });
  });

  describe('createProgramUserMappingUsingPOST', () => {
    it('should create program user mapping', () => {
      const mockCreateProgramUserDTO: CreateProgramUserDTO = {
        programId: 1,
        userId: 2
      };
      const mockResponse: ProgramRespDTO = { successMessage: 'User mapping created successfully' };

      service.createProgramUserMappingUsingPOST(mockCreateProgramUserDTO).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/program/join`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockCreateProgramUserDTO);
      req.flush(mockResponse);
    });

    it('should handle null programUserMapping', () => {
      expect(() => service.createProgramUserMappingUsingPOST(null)).toThrowError(
        'Required parameter progrmaUserMapping was null or undefined when calling createProgramUserMappingUsingPOST.'
      );
    });
  });

  describe('getAllProgramByUserMappingUsingGET', () => {
    it('should get all programs by user mapping with all parameters', () => {
      const mockResponse: PageOfGetProgramDTO = {
        content: [
          {
            id: 1,
            name: 'Test Program',
            description: 'Test Description',
            documentationUrl: 'http://test.com',
            email: 'test@example.com',
            createdBy: 'Test User',
            createdOn: new Date(),
            updatedBy: 'Test User',
            updatedOn: new Date()
          }
        ],
        totalElements: 1,
        totalPages: 1,
        size: 10,
        number: 0,
        numberOfElements: 1,
        first: true,
        last: true,
        empty: false
      };

      service.getAllProgramByUserMappingUsingGET(true, 1, 0, 10, ['name,asc']).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(req => req.url === `${service['basePath']}/api/programs/user` &&
        req.params.get('mapped') === 'true' &&
        req.params.get('userId') === '1' &&
        req.params.get('page') === '0' &&
        req.params.get('size') === '10' &&
        req.params.get('sort') === 'name,asc'
      );
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });

    it('should handle null mapped parameter', () => {
      expect(() => service.getAllProgramByUserMappingUsingGET(null, 1)).toThrowError(
        'Required parameter mapped was null or undefined when calling getAllProgramByUserMappingUsingGET.'
      );
    });

    it('should handle null userId parameter', () => {
      expect(() => service.getAllProgramByUserMappingUsingGET(true, null)).toThrowError(
        'Required parameter userId was null or undefined when calling getAllProgramByUserMappingUsingGET.'
      );
    });

    it('should set query parameters correctly', () => {
      const mockResponse: PageOfGetProgramDTO = { content: [], totalElements: 0, totalPages: 0 };

      service.getAllProgramByUserMappingUsingGET(false, 2, 1, 20, ['name,desc', 'id,asc']).subscribe();

      const req = httpMock.expectOne(req => req.url === `${service['basePath']}/api/programs/user` &&
        req.params.get('mapped') === 'false' &&
        req.params.get('userId') === '2' &&
        req.params.get('page') === '1' &&
        req.params.get('size') === '20' &&
        req.params.getAll('sort').join(',') === 'name,desc,id,asc'
      );
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('canConsumeForm', () => {
    it('should return true when consumes includes multipart/form-data', () => {
      const result = service['canConsumeForm'](['multipart/form-data', 'application/json']);
      expect(result).toBe(true);
    });

    it('should return false when consumes does not include multipart/form-data', () => {
      const result = service['canConsumeForm'](['application/json']);
      expect(result).toBe(false);
    });
  });

  describe('createToolForProgramUsingPOST', () => {
    it('should create tool for program', () => {
      const mockEmulatorData: EmulatorCreateDTO = {
        description: 'Test Emulator',
        emulatorUrl: 'http://test-emulator.com',
        fileSource: 'local',
        fileType: EmulatorCreateDTO.FileTypeEnum.BINARYFILE,
        isActive: true,
        name: 'Test Emulator',
        programId: 1,
        size: 1024,
        version: '1.0'
      };
      const mockResponse: ProgramRespDTO = { successMessage: 'Tool created successfully' };

      service.createToolForProgramUsingPOST(mockEmulatorData).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/program/tool`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockEmulatorData);
      expect(req.request.headers.get('Content-Type')).toBe('application/json');
      expect(req.request.headers.get('Accept')).toBe('*/*');
      req.flush(mockResponse);
    });

    it('should handle null emulatorData', () => {
      expect(() => service.createToolForProgramUsingPOST(null)).toThrowError(
        'Required parameter emulatorData was null or undefined when calling createToolForProgramUsingPOST.'
      );
    });
  });

  describe('getAllProgramUsingGET', () => {
    it('should get all programs with all parameters', () => {
      const mockResponse: PageOfGetProgramDTO = {
        content: [
          {
            id: 1,
            name: 'Test Program',
            description: 'Test Description',
            documentationUrl: 'http://test.com',
            email: 'test@example.com',
            createdBy: 'Test User',
            createdOn: new Date(),
            updatedBy: 'Test User',
            updatedOn: new Date()
          }
        ],
        totalElements: 1,
        totalPages: 1,
        size: 10,
        number: 0,
        numberOfElements: 1,
        first: true,
        last: true,
        empty: false
      };

      service.getAllProgramUsingGET(1, 10, ['name,asc', 'id,desc']).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(req => {
        return req.url === `${service['basePath']}/api/programs` &&
               req.params.get('page') === '1' &&
               req.params.get('size') === '10' &&
               req.params.getAll('sort').join(',') === 'name,asc,id,desc';
      });
      expect(req.request.method).toBe('GET');
      expect(req.request.headers.get('Accept')).toBe('*/*');
      req.flush(mockResponse);
    });

    it('should get all programs with minimal parameters', () => {
      const mockResponse: PageOfGetProgramDTO = { content: [], totalElements: 0, totalPages: 0 };

      service.getAllProgramUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/programs`);
      expect(req.request.method).toBe('GET');
      expect(req.request.params.keys().length).toBe(0);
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
    const testService = new ProgramDataResourceService(httpMock as any, testBasePath, null);
    expect((testService as any).basePath).toBe('http://test.cominfotainmentmgmt');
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
    const testService = new ProgramDataResourceService(httpMock as any, null, testConfig);
    expect((testService as any).configuration).toEqual(testConfig);
  });
});

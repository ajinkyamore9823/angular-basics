import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProgramDataResourceService } from './programDataResource.service';
import { CreateProgramDTO, EmulatorCreateDTO, ProjectProgramMappingDTO, CreateProgramUserDTO, ThisModelUsedAsRequestToModifyPrjectAndProgramMapping, RequestBodyToCreateDocument, GetProgramDTO, PageOfGetProgramDTO } from '../model/models';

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
});
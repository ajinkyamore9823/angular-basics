import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProjectDataResourceService } from './projectDataResource.service';
import { CreateProjectDTO, ProjectUpdateDTO, BinaryFileReqDTO, BinaryFileUpdateRequestDTO } from '../model/models';
import { AllProjectDataDTO } from 'api-lib';
import { GetProjectDTO } from '../model/getProjectDTO';
import { PageOfGetAllProjectDataDTO } from '../model/models';
import { PageOfGetProjectDTO } from '../model/models';

describe('ProjectDataResourceService', () => {
  let service: ProjectDataResourceService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProjectDataResourceService]
    });
    service = TestBed.inject(ProjectDataResourceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('createFlUpldReqUsingGET', () => {
    it('should create file upload request', () => {
      const mockResponse = {
        fileStorageUrl: 'http://test-storage.com',
        uploadSecurityData: 'test-sas-token'
      };

      service.createFlUpldReqUsingGET('test-path', 'test-file.txt', 'BINARY_FILE').subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/file-upload?blob-path=test-path&file-name=test-file.txt&file-type=BINARY_FILE&signing-agent=CLIENT_SIGNED`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('createProjectDataUsingPOST', () => {
    it('should create project data with binary file', () => {
      const mockBinaryFileReq: BinaryFileReqDTO = {
        description: 'Test binary file',
        fileSize: 1024,
        fileSource: 'local',
        fileStorageUrl: 'http://test-storage.com/test-file.bin',
        fileType: BinaryFileReqDTO.FileTypeEnum.BINARYFILE,
        filename: 'test-file.bin',
        isActive: true,
        signingAgent: BinaryFileReqDTO.SigningAgentEnum.CLIENTSIGNED,
        status: 'ACTIVE',
        uploadSecurityData: ['test-sas-token'],
        version: '1.0'
      };

      const mockProjectData: CreateProjectDTO = {
        binaryFileName: mockBinaryFileReq,
        description: 'Test description',
        email: 'test@example.com',
        heroImgUrl: 'http://test-hero-img.com',
        locals: 'en-US',
        name: 'Test Project',
        reviewerComment: 'Test comment',
        screenshotDetails: [],
        status: 'DRAFT',
        termsConditionsFlag: 'ACCEPTED'
      };
      const mockResponse = { successMessage: 'Project created successfully' };

      service.createProjectDataUsingPOST(mockProjectData).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/project`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockProjectData);
      req.flush(mockResponse);
    });
  });


  describe('deleteProjectFileUsingDELETE', () => {
    it('should delete project file', () => {
      const mockResponse = { successMessage: 'Project file deleted successfully' };

      service.deleteProjectFileUsingDELETE(1).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/project/1`);
      expect(req.request.method).toBe('DELETE');
      req.flush(mockResponse);
    });
  });

  describe('getAllProgramByIdUsingGET', () => {
    it('should get all programs by id', () => {
      const mockResponse: AllProjectDataDTO = {
        id: 1,
        name: 'Test Project',
        description: 'Test description',
        email: 'test@example.com',
        heroImgUrl: 'http://test.com/hero.jpg',
        locals: 'en-US',
        reviewerComment: 'Test comment',
        status: 'ACTIVE',
        termsConditionsFlag: 'ACCEPTED',
        createdBy: 'Test User',
        createdOn: new Date(),
        updatedBy: 'Test User',
        updatedOn: new Date(),
        binaryFile: [],
        programs: [],
        screenshotDetails: []
      };

      service.getAllProgramByIdUsingGET(1).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/project/1`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getAllProjectByNameUsingGET', () => {
    it('should get project by name', () => {
      const mockResponse: GetProjectDTO = {
        id: 1,
        name: 'Test Project',
        description: 'Test description',
        email: 'test@example.com',
        heroImgUrl: 'http://test.com/hero.jpg',
        locals: 'en-US',
        reviewerComment: 'Test comment',
        status: 'ACTIVE',
        termsConditionsFlag: 'ACCEPTED',
        createdBy: 'Test User',
        createdOn: new Date(),
        updatedBy: 'Test User',
        updatedOn: new Date()
      };

      service.getAllProjectByNameUsingGET('Test Project').subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/project/name?name=Test%20Project`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });


  describe('getAllProjectDataUsingGET', () => {
    it('should get all project data', () => {
      const mockResponse: PageOfGetAllProjectDataDTO = {
        content: [
          {
            id: 1,
            name: 'Project 1',
            description: 'Description 1',
            email: 'test1@example.com',
            heroImgUrl: 'http://test.com/hero1.jpg',
            locals: 'en-US',
            reviewerComment: 'Comment 1',
            status: 'ACTIVE',
            termsConditionsFlag: 'ACCEPTED',
            createdBy: 'User 1',
            createdOn: new Date(),
            binaryFile: [],
            programs: [],
            // screenshotDetails: []
          },
          {
            id: 2,
            name: 'Project 2',
            description: 'Description 2',
            email: 'test2@example.com',
            heroImgUrl: 'http://test.com/hero2.jpg',
            locals: 'en-US',
            reviewerComment: 'Comment 2',
            status: 'ACTIVE',
            termsConditionsFlag: 'ACCEPTED',
            createdBy: 'User 2',
            createdOn: new Date(),
            binaryFile: [],
            programs: [],
            // screenshotDetails: []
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

      service.getAllProjectDataUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/projects`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getAllProjectUsingGET', () => {
    it('should get all projects', () => {
      const mockResponse: PageOfGetProjectDTO = {
        content: [
          {
            id: 1,
            name: 'Project 1',
            description: 'Description 1',
            email: 'test1@example.com',
            heroImgUrl: 'http://test.com/hero1.jpg',
            locals: 'en-US',
            reviewerComment: 'Comment 1',
            status: 'ACTIVE',
            termsConditionsFlag: 'ACCEPTED',
            createdBy: 'User 1',
            createdOn: new Date()
          },
          {
            id: 2,
            name: 'Project 2',
            description: 'Description 2',
            email: 'test2@example.com',
            heroImgUrl: 'http://test.com/hero2.jpg',
            locals: 'en-US',
            reviewerComment: 'Comment 2',
            status: 'ACTIVE',
            termsConditionsFlag: 'ACCEPTED',
            createdBy: 'User 2',
            createdOn: new Date()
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

      service.getAllProjectUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/get-project-data`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });
  describe('getProjectStatusUsingGET', () => {
    it('should get project status', () => {
      const mockResponse = {
        totalProject: 10,
        approvedProject: 5,
        rejectedProject: 2,
        submittedProject: 3
      };

      service.getProjectStatusUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/project-status`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getProjectVersionsByNameUsingGET', () => {
    it('should get project versions by name', () => {
      const mockResponse = {
        name: 'Test Project',
        binaryFileVersion: [
          { id: 1, version: '1.0', binaryFileName: 'test1.bin' },
          { id: 2, version: '2.0', binaryFileName: 'test2.bin' }
        ]
      };

      service.getProjectVersionsByNameUsingGET('Test Project').subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/project/version?name=Test%20Project`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getSASTokenUsingGET', () => {
    it('should get SAS token', () => {
      const mockResponse = {
        token: 'test-sas-token'
      };

      service.getSASTokenUsingGET(1, 'BINARY_FILE').subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/sas-token?fileId=1&fileType=BINARY_FILE`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('updateProjectDataUsingPUT', () => {
    it('should update project data with binary file update', () => {
      const mockBinaryFileUpdate: BinaryFileUpdateRequestDTO = {
        createdBy: 'Test User',
        createdOn: new Date('2023-01-01T00:00:00Z'),
        description: 'Updated binary file',
        fileSize: 2048,
        fileSource: 'local',
        fileStorageUrl: 'http://updated-storage.com/updated-file.bin',
        fileType: BinaryFileUpdateRequestDTO.FileTypeEnum.BINARYFILE,
        filename: 'updated-file.bin',
        id: 1,
        isActive: true,
        signingAgent: BinaryFileUpdateRequestDTO.SigningAgentEnum.CLIENTSIGNED,
        status: 'ACTIVE',
        uploadSecurityData: ['updated-sas-token'],
        version: '2.0'
      };

      const mockProjectData: ProjectUpdateDTO = {
        id: 1,
        name: 'Updated Project',
        description: 'Updated description',
        email: 'updated@example.com',
        heroImgUrl: 'http://updated-hero-img.com',
        locals: 'en-US',
        status: 'DRAFT',
        termsConditionsFlag: 'ACCEPTED',
        createdBy: 'Test User',
        createdOn: new Date('2023-01-01T00:00:00Z'),
        binaryFileName: mockBinaryFileUpdate,
        reviewerComment: 'Updated comment',
        screenshotDetails: []
      };
      const mockResponse = { successMessage: 'Project updated successfully' };

      service.updateProjectDataUsingPUT(mockProjectData).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/project`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(mockProjectData);
      req.flush(mockResponse);
    });
  });

  describe('updateProjectStatusUsingPUT', () => {
    it('should update project status', () => {
      const mockResponse = { successMessage: 'Project status updated successfully' };

      service.updateProjectStatusUsingPUT(1).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/project/submit?id=1`);
      expect(req.request.method).toBe('PUT');
      req.flush(mockResponse);
    });
  });

  describe('getAllProjectByProgramIdUsingGET', () => {
    it('should get all projects by program id', () => {
      const mockResponse: PageOfGetProjectDTO = {
        content: [
          {
            id: 1,
            name: 'Project 1',
            description: 'Description 1',
            email: 'test1@example.com',
            heroImgUrl: 'http://test.com/hero1.jpg',
            locals: 'en-US',
            reviewerComment: 'Comment 1',
            status: 'ACTIVE',
            termsConditionsFlag: 'ACCEPTED',
            createdBy: 'User 1',
            createdOn: new Date()
          },
          {
            id: 2,
            name: 'Project 2',
            description: 'Description 2',
            email: 'test2@example.com',
            heroImgUrl: 'http://test.com/hero2.jpg',
            locals: 'en-US',
            reviewerComment: 'Comment 2',
            status: 'ACTIVE',
            termsConditionsFlag: 'ACCEPTED',
            createdBy: 'User 2',
            createdOn: new Date()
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

      service.getAllProjectByProgramIdUsingGET(1).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/projects/1`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getProjectStatusByProgramIdUsingGET', () => {
    it('should get project status by program id', () => {
      const mockResponse = {
        totalProject: 5,
        approvedProject: 3,
        rejectedProject: 1,
        submittedProject: 1
      };

      service.getProjectStatusByProgramIdUsingGET(1).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${service['basePath']}/api/project-status/1`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });
});
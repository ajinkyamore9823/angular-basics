import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { UserAssetPermissionResourceService } from './userAssetPermissionResource.service';
import { TblUserResourcePermissionMapping } from '../model/tblUserResourcePermissionMapping';

describe('UserAssetPermissionResourceService', () => {
  let service: UserAssetPermissionResourceService;
  let httpMock: HttpTestingController;
  let basePath: string;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [UserAssetPermissionResourceService]
    });
    service = TestBed.inject(UserAssetPermissionResourceService);
    httpMock = TestBed.inject(HttpTestingController);
    basePath = (service as any).basePath;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAllPermissionsForLoggedUserUsingGET', () => {
    it('should get all permissions for logged in user', () => {
      const mockResponse: TblUserResourcePermissionMapping[] = [
        {
          userResourcePermissionId: 1,
          resourceId: 1,
          resourceType: {} as any,
          tblUser: {} as any,
          readPermission: true,
          writePermission: true,
          managePermission: true
        }
      ];

      service.getAllPermissionsForLoggedUserUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/getAllPermissionsForLoggedUser/`);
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
});
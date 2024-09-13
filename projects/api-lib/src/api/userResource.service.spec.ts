import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { UserResourceService } from './userResource.service';

// Import the required interfaces and models
import { RoleGroupAuthoritiesDTO } from '../model/roleGroupAuthoritiesDTO';
import { CustomerDTO } from '../model/customerDTO';
import { TblCustomer } from '../model/tblCustomer';
import { PageOfCustomerUserCountDTO } from '../model/pageOfCustomerUserCountDTO';
import { PageOfIRoleDetails } from '../model/pageOfIRoleDetails';  
import { RoleDTO } from '../model/roleDTO';
import { PageOfUserDTO } from '../model/pageOfUserDTO';
import { ApiAuthorityMapDTO } from '../model/apiAuthorityMapDTO';
import { CustomerInfoDTO } from '../model/customerInfoDTO';
import { IDashBoardName } from '../model/iDashBoardName'; 
import { UserRoleDTO } from '../model/userRoleDTO';
import { PageOfCustomerSummaryDTO } from '../model/pageOfCustomerSummaryDTO';
import { IQuickLinksData } from '../model/iQuickLinksData';
import { CustomerDetailsDTO } from '../model/customerDetailsDTO';
import { UserDetailsResponseDto } from '../model/userDetailsResponseDto';
import { UserDTO } from '../model/userDTO';  

describe('UserResourceService', () => {
  let service: UserResourceService;
  let httpMock: HttpTestingController;
  let basePath: string;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [UserResourceService]
    });
    service = TestBed.inject(UserResourceService);  
    httpMock = TestBed.inject(HttpTestingController);
    basePath = (service as any).basePath;
  });

  afterEach(() => {
    httpMock.verify(); 
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('authorityGroupsByRoleUsingGET', () => {
    it('should get authority groups by role name', () => {
      const roleName = 'ADMIN';
      const mockResponse: RoleGroupAuthoritiesDTO = {
        authorities: [],
        description: 'Admin role',
        name: roleName
      };

      service.authorityGroupsByRoleUsingGET(roleName).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/roles/${roleName}/authorities`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('createCustomerUsingPOST', () => {
    it('should create a new customer', () => {
      const newCustomer: CustomerDTO = {
        email: 'test@example.com',
        isActive: true,
        location: 'Test Location',
        name: 'Test Customer'  
      };
      const mockResponse: TblCustomer = {
        ...newCustomer,
        id: 1
      };

      service.createCustomerUsingPOST(newCustomer).subscribe(response => {
        expect(response).toEqual(mockResponse);  
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/customers`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(newCustomer);
      req.flush(mockResponse);
    });
  });

  describe('getAllCustomerCountUsingGET', () => {
    it('should get customer user counts', () => {
      const mockResponse: PageOfCustomerUserCountDTO = {
        content: [],
        totalElements: 0  
      };

      service.getAllCustomerCountUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/customers/user-count`);
      expect(req.request.method).toBe('GET'); 
      req.flush(mockResponse);
    });
  });

  describe('getAllRolesForCustomerUsingGET', () => {
    it('should get all roles for a customer', () => {
      const customerId = 1;
      const mockResponse: PageOfIRoleDetails = {
        content: [],
        totalElements: 0
      };

      service.getAllRolesForCustomerUsingGET(customerId).subscribe(response => {
        expect(response).toEqual(mockResponse);  
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/customers/${customerId}/users/roles`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);  
    });
  });

  describe('getAllRolesUsingGET', () => {
    it('should get all roles for a specific customer', () => {
      const customerId = 1;  
      const mockResponse: RoleDTO[] = [];

      service.getAllRolesUsingGET(customerId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      }); 

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/customer/${customerId}/roles`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });

    it('should get all roles in the system', () => {
      const mockResponse: RoleDTO[] = [];

      service.getAllRolesUsingGET1().subscribe(response => {
        expect(response).toEqual(mockResponse);  
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/users/roles`);
      expect(req.request.method).toBe('GET');  
      req.flush(mockResponse);
    });  
  });

  describe('getAllUsersUsingGET', () => {
    it('should get all users', () => {
      const mockResponse: PageOfUserDTO = {
        content: [],
        totalElements: 0
      };  

      service.getAllUsersUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/users`);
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

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/api-authorities`);  
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });  
  });

  describe('getAuthoritiesUsingGET', () => {
    it('should get user authorities', () => {
      const mockResponse: string[] = [];  

      service.getAuthoritiesUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/users/authorities`);
      expect(req.request.method).toBe('GET');  
      req.flush(mockResponse);
    });
  });

  describe('getCustomersByIdUsingGET', () => {
    it('should get customer info by ID', () => {
      const customerId = 1;
      const mockResponse: CustomerInfoDTO = {
        customerId,
        name: 'Test Customer',  
        email: 'test@example.com',
        isActive: true,
        location: 'Test Location'
      };

      service.getCustomersByIdUsingGET(customerId).subscribe(response => {
        expect(response).toEqual(mockResponse);  
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/customers/${customerId}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });  
  });

  describe('getCustomersUsingGET', () => {
    it('should get all customer info', () => {
      const mockResponse: CustomerInfoDTO[] = [];

      service.getCustomersUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });  

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/customers`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);  
    });
  });

  describe('getDashboardNameUsingGET', () => {
    it('should get all dashboard names', () => {
      const mockResponse: IDashBoardName[] = [];  

      service.getDashboardNameUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/getDashboardName`);  
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);  
    });
  });

  describe('getOrganizationUsingGET', () => {
    it('should get the organization for a customer', () => {
      const customerId = 1;
      const mockResponse: UserRoleDTO = {
        userId: 1,
        email: 'test@example.com' 
      };

      service.getOrganizationUsingGET(customerId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/customers/${customerId}/roles/users`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getSpecificDetailsForCustomerUsingGET', () => {
    it('should get customer summary for a user', () => {
      const userId = 1;
      const page = 0;
      const size = 10000;
      const mockResponse: PageOfCustomerSummaryDTO = {
        content: [],
        totalElements: 0
      };
  
      service.getSpecificDetailsForCustomerUsingGET(userId, page, size).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });
  
      const req = httpMock.expectOne(`${basePath}/api/v1/profile/users/${userId}/customers?page=${page}&size=${size}`);
      expect(req.request.method).toBe('GET');
      expect(req.request.params.get('page')).toBe(page.toString());
      expect(req.request.params.get('size')).toBe(size.toString());
      req.flush(mockResponse);
    });
  });

  describe('getQuickLinksUsingGET', () => {
    it('should get quick links permitted to the user', () => {
      const mockResponse: IQuickLinksData[] = [];

      service.getQuickLinksUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/users/quick-links`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getSummaryByIdUsingGET', () => {
    it('should get system summary for a specific customer', () => {
      const customerId = 1;
      const mockResponse: CustomerDetailsDTO = {
        customerId, 
        name: 'Test Customer'
      };

      service.getSummaryByIdUsingGET(customerId).subscribe(response => {
        expect(response).toEqual(mockResponse);  
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/customers/${customerId}/summary`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });  
  });

  describe('getSummaryUsingGET', () => {
    it('should get system summary for customers', () => { 
      const mockResponse: PageOfCustomerSummaryDTO = {
        content: [],
        totalElements: 0  
      };

      service.getSummaryUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/customers/summary`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);  
    });
  });

  describe('getUserDetailsByIdUsingGET', () => {
    it('should get user details by ID', () => {
      const userId = 1;
      const mockResponse: UserDetailsResponseDto = {
        userId,
        firstName: 'John',
        lastName: 'Doe'  
      };

      service.getUserDetailsByIdUsingGET(userId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/users/details/${userId}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getUserUsingGET', () => {
    it('should get user by login', () => {
      const login = 'johndoe';
      const mockResponse: UserDTO = {
        login,  
        email: 'johndoe@example.com'
      };

      service.getUserUsingGET(login).subscribe(response => {
        expect(response).toEqual(mockResponse);  
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/users/${login}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);  
    }); 
  });
});
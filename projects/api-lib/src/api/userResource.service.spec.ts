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
import { AssignCustomerDTO, AssignRoleDTO, Configuration, CustomerUpdateDTO, CustomerUserCountDTO, LoggedInUserDTO, PageOfIUserDetails, RoleUsersDTO, TblUser, UserDetailDTO, UserUpdateDTO } from 'api-lib';
import { HttpClient } from '@angular/common/http';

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
  it('should logout all sessions', () => {
    service.logoutAllUsingGET().subscribe(response => {
      expect(response).toBeTruthy();
    });

    const req = httpMock.expectOne(`${basePath}/api/v1/profile/users/logoutAll`);
    expect(req.request.method).toBe('GET');
    req.flush({});
  });

  it('should logout current session', () => {
    service.logoutCurrentUsingGET().subscribe(response => {
      expect(response).toBeTruthy();
    });

    const req = httpMock.expectOne(`${basePath}/api/v1/profile/users/logoutCurrent`);
    expect(req.request.method).toBe('GET');
    req.flush({});
  });

  it('should partially update user', () => {
    const userId = 1;
    const userUpdateDTO: UserUpdateDTO = {
      email: 'test@example.com',
      firstName: 'John',
      lastName: 'Doe',
      langKey: 'en'
    };
    const mockResponse: TblUser = {
      userId: userId,
      email: userUpdateDTO.email,
      firstName: userUpdateDTO.firstName,
      lastName: userUpdateDTO.lastName
    };

    service.partiallyupdateUserUsingPATCH(userId, userUpdateDTO).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${basePath}/api/v1/profile/users/partial-update/${userId}`);
    expect(req.request.method).toBe('PATCH');
    expect(req.request.body).toEqual(userUpdateDTO);
    req.flush(mockResponse);
  });

  it('should get roles and permissions', () => {
    const mockResponse: UserDetailDTO = {
      id: 1,
      login: 'testuser',
      email: 'test@example.com',
      authorities: ['ROLE_USER'],
      userRoles: ['User']
    };

    service.rolesAndPermissionUsingGET().subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${basePath}/api/v1/profile/users/loggedin-auth-details`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should get roles with authority groups', () => {
    const customerId = 1;
    const mockResponse: RoleGroupAuthoritiesDTO[] = [{
      name: 'ROLE_ADMIN',
      description: 'Administrator',
      authorities: []
    }];

    service.rolesWithAuthorityGroupsUsingGET(customerId).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${basePath}/api/v1/profile/roles/authorities/${customerId}`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should update customer', () => {
    const customerUpdateDTO: CustomerUpdateDTO = {
      customerId: 1,
      name: 'Test Customer',
      email: 'customer@example.com',
      location: 'Test Location',
      isActive: true,
      contactNo: '1234567890'
    };
    const mockResponse: TblCustomer = {
      id: customerUpdateDTO.customerId,
      name: customerUpdateDTO.name,
      email: customerUpdateDTO.email,
      location: customerUpdateDTO.location,
      isActive: customerUpdateDTO.isActive,
      contactNo: customerUpdateDTO.contactNo
    };

    service.updateCustomerUsingPUT(customerUpdateDTO).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${basePath}/api/v1/profile/customers`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(customerUpdateDTO);
    req.flush(mockResponse);
  });

  it('should update user customer', () => {
    const userId = 1;
    const assignCustomerDTO: AssignCustomerDTO = {
      customers: ['Customer1', 'Customer2']
    };
    const mockResponse: TblUser = {
      userId: userId,
      email: 'test@example.com',
      firstName: 'John',
      lastName: 'Doe'
    };

    service.updateUserCustomerUsingPUT(assignCustomerDTO, userId).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${basePath}/api/v1/profile/users/update-customer/${userId}/customers`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(assignCustomerDTO);
    req.flush(mockResponse);
  });

  it('should update user role', () => {
    const userId = 1;
    const assignRoleDTO: AssignRoleDTO = {
      roles: ['ROLE_USER', 'ROLE_ADMIN']
    };
    const mockResponse: TblUser = {
      userId: userId,
      email: 'test@example.com',
      firstName: 'John',
      lastName: 'Doe'
    };

    service.updateUserRoleUsingPUT(userId, assignRoleDTO).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${basePath}/api/v1/profile/users/update/${userId}/roles`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(assignRoleDTO);
    req.flush(mockResponse);
  });

  it('should update user', () => {
    const userId = 1;
    const userUpdateDTO: UserUpdateDTO = {
      email: 'test@example.com',
      firstName: 'John',
      lastName: 'Doe',
      langKey: 'en'
    };
    const mockResponse: TblUser = {
      userId: userId,
      email: userUpdateDTO.email,
      firstName: userUpdateDTO.firstName,
      lastName: userUpdateDTO.lastName
    };

    service.updateUserUsingPUT(userId, userUpdateDTO).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${basePath}/api/v1/profile/users/update/${userId}`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(userUpdateDTO);
    req.flush(mockResponse);
  });

  it('should get user count with customer id', () => {
    const customerId = 1;
    const mockResponse: CustomerUserCountDTO = {
      id: customerId,
      customerName: 'Test Customer',
      location: 'Test Location',
      userCount: 5
    };

    service.userCountWithCustomerIdUsingGET(customerId).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${basePath}/api/v1/profile/customers/${customerId}/user-count`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should get user role permission', () => {
    const mockResponse: LoggedInUserDTO = {
      id: 1,
      login: 'testuser',
      email: 'test@example.com',
      firstName: 'John',
      lastName: 'Doe',
      roles: []
    };

    service.userRolePermissionUsingGET().subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${basePath}/api/v1/profile/users/loggedin`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should get users by role', () => {
    const roleName = 'ROLE_ADMIN';
    const mockResponse: RoleUsersDTO = {
      name: roleName,
      description: 'Administrator',
      roleId: 1,
      totalUser: 2,
      activeUser: 2,
      users: []
    };

    service.usersByRoleUsingGET(roleName).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${basePath}/api/v1/profile/roles/${roleName}/users`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should get users with customer id', () => {
    const customerId = 1;
    const mockResponse: PageOfIUserDetails = {
      content: [],
      totalElements: 0,
      totalPages: 0,
      size: 10,
      number: 0
    };

    service.usersWithCustomerIdUsingGET(customerId).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${basePath}/api/v1/profile/customers/${customerId}/users`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });
  it('should set basePath correctly when provided', () => {
    const testBasePath = '/test-base-path';
    const serviceWithBasePath = new UserResourceService(
      TestBed.inject(HttpClient),
      testBasePath,
      new Configuration()
    );
    expect((serviceWithBasePath as any).basePath).toBe(testBasePath + 'profileservice');
  });

  it('should set configuration correctly when provided', () => {
    const testConfig = new Configuration({ apiKeys: { 'api_key': 'test-key' } });
    const serviceWithConfig = new UserResourceService(
      TestBed.inject(HttpClient),
      undefined,
      testConfig
    );
    expect((serviceWithConfig as any).configuration).toBe(testConfig);
  });

  it('should handle null or undefined id in getAllRolesForCustomerUsingGET', () => {
    expect(() => service.getAllRolesForCustomerUsingGET(null as any)).toThrowError('Required parameter id was null or undefined when calling getAllRolesForCustomerUsingGET.');
    expect(() => service.getAllRolesForCustomerUsingGET(undefined as any)).toThrowError('Required parameter id was null or undefined when calling getAllRolesForCustomerUsingGET.');
  });

  it('should set query parameters correctly in getAllCustomerCountUsingGET', () => {
    const page = 1;
    const size = 10;
    const sort = ['name,asc', 'id,desc'];

    service.getAllCustomerCountUsingGET(page, size, sort).subscribe();

    const req = httpMock.expectOne((request) => request.url.includes('/api/v1/profile/customers/user-count'));
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('page')).toBe(page.toString());
    expect(req.request.params.get('size')).toBe(size.toString());
    expect(req.request.params.getAll('sort')).toEqual(sort);
  });

  it('should handle undefined page and size in getAllCustomerCountUsingGET', () => {
    service.getAllCustomerCountUsingGET().subscribe();

    const req = httpMock.expectOne((request) => request.url.includes('/api/v1/profile/customers/user-count'));
    expect(req.request.method).toBe('GET');
    expect(req.request.params.has('page')).toBeFalsy();
    expect(req.request.params.has('size')).toBeFalsy();
  });
  describe('getAllUsersUsingGET', () => {
    it('should set query parameters correctly', () => {
      const page = 1;
      const size = 10;
      const sort = ['name,asc', 'id,desc'];

      service.getAllUsersUsingGET(page, size, sort).subscribe();

      const req = httpMock.expectOne((request) => request.url.includes('/api/v1/profile/users'));
      expect(req.request.method).toBe('GET');
      expect(req.request.params.get('page')).toBe(page.toString());
      expect(req.request.params.get('size')).toBe(size.toString());
      expect(req.request.params.getAll('sort')).toEqual(sort);
    });

    it('should handle null page and size', () => {
      service.getAllUsersUsingGET(null, null).subscribe();

      const req = httpMock.expectOne((request) => request.url.includes('/api/v1/profile/users'));
      expect(req.request.method).toBe('GET');
      expect(req.request.params.has('page')).toBeFalsy();
      expect(req.request.params.has('size')).toBeFalsy();
    });
  });

  describe('getSpecificDetailsForCustomerUsingGET', () => {
    it('should throw error for null or undefined id', () => {
      expect(() => service.getSpecificDetailsForCustomerUsingGET(null as any)).toThrowError('Required parameter id was null or undefined when calling getSpecificDetailsForCustomerUsingGET.');
      expect(() => service.getSpecificDetailsForCustomerUsingGET(undefined as any)).toThrowError('Required parameter id was null or undefined when calling getSpecificDetailsForCustomerUsingGET.');
    });

    it('should set default values for page and size', () => {
      const id = 1;
      service.getSpecificDetailsForCustomerUsingGET(id).subscribe();

      const req = httpMock.expectOne((request) => request.url.includes(`/api/v1/profile/users/${id}/customers`));
      expect(req.request.method).toBe('GET');
      expect(req.request.params.get('page')).toBe('0');
      expect(req.request.params.get('size')).toBe('10000');
    });
  });

  describe('getSummaryUsingGET', () => {
    it('should set query parameters correctly', () => {
      const page = 1;
      const size = 10;
      const sort = ['name,asc', 'id,desc'];

      service.getSummaryUsingGET(page, size, sort).subscribe();

      const req = httpMock.expectOne((request) => request.url.includes('/api/v1/profile/customers/summary'));
      expect(req.request.method).toBe('GET');
      expect(req.request.params.get('page')).toBe(page.toString());
      expect(req.request.params.get('size')).toBe(size.toString());
      expect(req.request.params.getAll('sort')).toEqual(sort);
    });

    it('should handle null page, size, and sort', () => {
      service.getSummaryUsingGET(null, null, null).subscribe();

      const req = httpMock.expectOne((request) => request.url.includes('/api/v1/profile/customers/summary'));
      expect(req.request.method).toBe('GET');
      expect(req.request.params.has('page')).toBeFalsy();
      expect(req.request.params.has('size')).toBeFalsy();
      expect(req.request.params.has('sort')).toBeFalsy();
    });
  });

  describe('updateUserCustomerUsingPUT', () => {
    it('should throw error for null or undefined customerNames', () => {
      expect(() => service.updateUserCustomerUsingPUT(null as any, 1)).toThrowError('Required parameter customerNames was null or undefined when calling updateUserCustomerUsingPUT.');
      expect(() => service.updateUserCustomerUsingPUT(undefined as any, 1)).toThrowError('Required parameter customerNames was null or undefined when calling updateUserCustomerUsingPUT.');
    });

    it('should throw error for null or undefined userId', () => {
      const customerNames: AssignCustomerDTO = { customers: ['Customer1'] };
      expect(() => service.updateUserCustomerUsingPUT(customerNames, null as any)).toThrowError('Required parameter userId was null or undefined when calling updateUserCustomerUsingPUT.');
      expect(() => service.updateUserCustomerUsingPUT(customerNames, undefined as any)).toThrowError('Required parameter userId was null or undefined when calling updateUserCustomerUsingPUT.');
    });

    it('should send correct request', () => {
      const customerNames: AssignCustomerDTO = { customers: ['Customer1', 'Customer2'] };
      const userId = 1;
      const mockResponse: TblUser = { userId: 1, email: 'test@example.com' };

      service.updateUserCustomerUsingPUT(customerNames, userId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/users/update-customer/${userId}/customers`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(customerNames);
      req.flush(mockResponse);
    });
  });

  describe('updateUserRoleUsingPUT', () => {
    it('should throw error for null or undefined userId', () => {
      const userRoles: AssignRoleDTO = { roles: ['ROLE_USER'] };
      expect(() => service.updateUserRoleUsingPUT(null as any, userRoles)).toThrowError('Required parameter userId was null or undefined when calling updateUserRoleUsingPUT.');
      expect(() => service.updateUserRoleUsingPUT(undefined as any, userRoles)).toThrowError('Required parameter userId was null or undefined when calling updateUserRoleUsingPUT.');
    });

    it('should throw error for null or undefined userRoles', () => {
      expect(() => service.updateUserRoleUsingPUT(1, null as any)).toThrowError('Required parameter userRoles was null or undefined when calling updateUserRoleUsingPUT.');
      expect(() => service.updateUserRoleUsingPUT(1, undefined as any)).toThrowError('Required parameter userRoles was null or undefined when calling updateUserRoleUsingPUT.');
    });

    it('should send correct request', () => {
      const userId = 1;
      const userRoles: AssignRoleDTO = { roles: ['ROLE_USER', 'ROLE_ADMIN'] };
      const mockResponse: TblUser = { userId: 1, email: 'test@example.com' };

      service.updateUserRoleUsingPUT(userId, userRoles).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/users/update/${userId}/roles`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(userRoles);
      req.flush(mockResponse);
    });
  });
  describe('updateUserUsingPUT', () => {
    it('should throw error for null or undefined userId', () => {
      const userUpdateDTO: UserUpdateDTO = {
        email: 'test@example.com',
        firstName: '',
        langKey: '',
        lastName: ''
      };
      expect(() => service.updateUserUsingPUT(null as any, userUpdateDTO)).toThrowError('Required parameter userId was null or undefined when calling updateUserUsingPUT.');
      expect(() => service.updateUserUsingPUT(undefined as any, userUpdateDTO)).toThrowError('Required parameter userId was null or undefined when calling updateUserUsingPUT.');
    });

    it('should throw error for null or undefined userUpdateDTO', () => {
      expect(() => service.updateUserUsingPUT(1, null as any)).toThrowError('Required parameter userUpdateDTO was null or undefined when calling updateUserUsingPUT.');
      expect(() => service.updateUserUsingPUT(1, undefined as any)).toThrowError('Required parameter userUpdateDTO was null or undefined when calling updateUserUsingPUT.');
    });

    it('should send correct request with headers', () => {
      const userId = 1;
      const userUpdateDTO: UserUpdateDTO = {
        email: 'test@example.com',
        firstName: 'John',
        lastName: 'Doe',
        langKey: ''
      };
      const mockResponse: TblUser = { 
        userId: 1, 
        email: 'test@example.com',
        firstName: 'John',
        lastName: 'Doe'
      };

      service.updateUserUsingPUT(userId, userUpdateDTO).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/users/update/${userId}`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(userUpdateDTO);
      
      // Check headers
      expect(req.request.headers.get('Accept')).toBe('*/*');
      expect(req.request.headers.get('Content-Type')).toBe('application/json');

      req.flush(mockResponse);
    });

    it('should handle different observe options', () => {
      const userId = 1;
      const userUpdateDTO: UserUpdateDTO = {
        email: 'test@example.com',
        firstName: '',
        langKey: '',
        lastName: ''
      };

      service.updateUserUsingPUT(userId, userUpdateDTO, 'response').subscribe(response => {
        expect(response.body).toBeTruthy();
        expect(response.status).toBe(200);
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/users/update/${userId}`);
      req.flush({}, { status: 200, statusText: 'OK' });
    });
  });

  describe('usersWithCustomerIdUsingGET', () => {
    it('should throw error for null or undefined id', () => {
      expect(() => service.usersWithCustomerIdUsingGET(null as any)).toThrowError('Required parameter id was null or undefined when calling usersWithCustomerIdUsingGET.');
      expect(() => service.usersWithCustomerIdUsingGET(undefined as any)).toThrowError('Required parameter id was null or undefined when calling usersWithCustomerIdUsingGET.');
    });

    it('should set query parameters correctly', () => {
      const id = 1;
      const page = 0;
      const size = 10;
      const sort = ['name,asc', 'email,desc'];

      service.usersWithCustomerIdUsingGET(id, page, size, sort).subscribe();

      const req = httpMock.expectOne((request) => request.url.includes(`/api/v1/profile/customers/${id}/users`));
      expect(req.request.method).toBe('GET');
      expect(req.request.params.get('page')).toBe(page.toString());
      expect(req.request.params.get('size')).toBe(size.toString());
      expect(req.request.params.getAll('sort')).toEqual(sort);
    });

    it('should handle undefined page, size, and sort', () => {
      const id = 1;
      service.usersWithCustomerIdUsingGET(id).subscribe();

      const req = httpMock.expectOne((request) => request.url.includes(`/api/v1/profile/customers/${id}/users`));
      expect(req.request.method).toBe('GET');
      expect(req.request.params.has('page')).toBeFalsy();
      expect(req.request.params.has('size')).toBeFalsy();
      expect(req.request.params.has('sort')).toBeFalsy();
    });

    it('should return correct data', () => {
      const id = 1;
      const mockResponse: PageOfIUserDetails = {
        // content: [{ id: 1, username: 'user1' }, { id: 2, username: 'user2' }],
        totalElements: 2,
        totalPages: 1,
        size: 10,
        number: 0
      };

      service.usersWithCustomerIdUsingGET(id).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne((request) => request.url.includes(`/api/v1/profile/customers/${id}/users`));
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

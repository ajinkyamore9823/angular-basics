import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { DashbordDropdwonComponent } from './dashbord-dropdwon.component';
import { UserResourceService } from 'api-lib';
import { IntercomService } from '../../services/intercom.service';
import { LocalStorageService } from '../../services/local-storage.service';
import { of, BehaviorSubject } from 'rxjs';
import { COMPONENT_STATE } from '../../kpit-component/models/all.enum';
import { HttpResponse } from '@angular/common/http';
import { PageOfCustomerSummaryDTO, CustomerInfoDTO, CustomerSummaryDTO } from 'api-lib';

describe('DashbordDropdwonComponent', () => {
  let component: DashbordDropdwonComponent;
  let fixture: ComponentFixture<DashbordDropdwonComponent>;
  let userResourceServiceSpy: jasmine.SpyObj<UserResourceService>;
  let intercomServiceSpy: jasmine.SpyObj<IntercomService>;
  let localStorageServiceSpy: jasmine.SpyObj<LocalStorageService>;

  beforeEach(() => {
    const userResourceSpy = jasmine.createSpyObj('UserResourceService', ['getSpecificDetailsForCustomerUsingGET', 'getCustomersByIdUsingGET']);
    const intercomSpy = jasmine.createSpyObj('IntercomService', ['getPersist', 'setPersist', 'publish', 'subscribeComponentState']);
    const localStorageSpy = jasmine.createSpyObj('LocalStorageService', ['getItem', 'setItem']);

    TestBed.configureTestingModule({
      declarations: [DashbordDropdwonComponent],
      providers: [
        { provide: UserResourceService, useValue: userResourceSpy },
        { provide: IntercomService, useValue: intercomSpy },
        { provide: LocalStorageService, useValue: localStorageSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DashbordDropdwonComponent);
    component = fixture.componentInstance;
    userResourceServiceSpy = TestBed.inject(UserResourceService) as jasmine.SpyObj<UserResourceService>;
    intercomServiceSpy = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
    localStorageServiceSpy = TestBed.inject(LocalStorageService) as jasmine.SpyObj<LocalStorageService>;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it('allCustomers has default value', () => {
    expect(component.allCustomers).toEqual([]);
  });

  it('filteredCustomers has default value', () => {
    expect(component.filteredCustomers).toEqual([]);
  });

  it('dropdownToggle has default value', () => {
    expect(component.dropdownToggle).toEqual(false);
  });

  it('componentState has default value', () => {
    expect(component.componentState).toEqual(COMPONENT_STATE.SHOW);
  });

  describe('toggle', () => {
    it('should toggle dropdownToggle property', () => {
      component.dropdownToggle = false;
      component.toggle();
      expect(component.dropdownToggle).toBe(true);
      component.toggle();
      expect(component.dropdownToggle).toBe(false);
    });
  });

  describe('updateSearchModel', () => {
    beforeEach(() => {
      component.allCustomers = [
        { name: 'Customer A' },
        { name: 'Customer B' },
        { name: 'Another Customer' }
      ];
    });

    it('should filter customers based on search text', () => {
      component.updateSearchModel({ toLowerCase: () => 'customer' });
      expect(component.filteredContents.length).toBe(3);
      expect(component.filteredContents[0].name).toBe('Customer A');
      expect(component.filteredContents[1].name).toBe('Customer B');
    });

    it('should set filteredContents to null when search text is empty', () => {
      component.updateSearchModel({ toLowerCase: () => '' });
      expect(component.filteredContents).toBeNull();
    });
  });

  describe('selectCustomer', () => {
    it('should update selectedContent and call changeCustomer', () => {
      const mockCustomer = { customerId: 1, name: 'Test Customer' };
      spyOn(component, 'changeCustomer');
      
      component.selectCustomer(mockCustomer);

      expect(component.selectedContent).toEqual(mockCustomer);
      expect(component.dropdownToggle).toBe(false);
      expect(component.changeCustomer).toHaveBeenCalledWith(mockCustomer);
      expect(component.filteredContents).toBeUndefined();
    });
  });

  describe('changeCustomer', () => {
    it('should update customer and publish event', () => {
      const mockCustomer: CustomerInfoDTO = {
        customerId: 1,
        name: 'Test Customer',
        email: 'test@example.com',
        isActive: true,
        location: 'Test Location',
      };
      
      const mockResponse = new HttpResponse<CustomerInfoDTO>({
        body: mockCustomer,
        headers: null,
        status: 200,
        statusText: 'OK',
        url: null
      });

      userResourceServiceSpy.getCustomersByIdUsingGET.and.returnValue(of(mockResponse));

      component.changeCustomer(mockCustomer);

      expect(userResourceServiceSpy.getCustomersByIdUsingGET).toHaveBeenCalledWith(1);
      expect(intercomServiceSpy.setPersist).toHaveBeenCalledWith('selectedCustomer', mockResponse);
      expect(intercomServiceSpy.publish).toHaveBeenCalledWith('customerChangeEvent', mockCustomer);
      expect(localStorageServiceSpy.setItem).toHaveBeenCalledWith('selectedCustomer', JSON.stringify(mockResponse));
    });
  });

  describe('getCustomerProfileLetters', () => {
    it('should return first letters of first and last name', () => {
      expect(component.getCustomerProfileLetters('John Doe')).toBe('JD');
    });

    it('should handle single name', () => {
      expect(component.getCustomerProfileLetters('John')).toBe('JJ');
    });

    it('should handle undefined or null name', () => {
      expect(component.getCustomerProfileLetters(undefined)).toBe('');
      expect(component.getCustomerProfileLetters(null)).toBe('');
    });

    it('should handle empty string', () => {
      expect(component.getCustomerProfileLetters('')).toBe('');
    });
  });

  describe('getProfileLetters', () => {
    it('should return first letters of first and last name', () => {
      expect(component.getProfileLetters('John', 'Doe')).toBe('JD');
    });

    it('should handle undefined or empty names', () => {
      expect(component.getProfileLetters()).toBe('');
      expect(component.getProfileLetters('', '')).toBe('');
    });

    it('should handle single letter names', () => {
      expect(component.getProfileLetters('J', 'D')).toBe('JD');
    });

    it('should handle names with spaces', () => {
      expect(component.getProfileLetters('John ', ' Doe')).toBe('J');
    });
  });
  describe('ngOnInit', () => {
    beforeEach(() => {
      spyOn(document, 'addEventListener');
    });

    it('should add click event listener to document', fakeAsync(() => {
      setupMocks();
      component.ngOnInit();
      tick();
      expect(document.addEventListener).toHaveBeenCalledWith('click', jasmine.any(Function));
    }));

    // it('should set loggedUser if authTokens and userData exist in localStorage', fakeAsync(() => {
    //   const mockUserData = { id: 1, name: 'Test User' };
    //   setupMocks(mockUserData);
    //   component.ngOnInit();
    //   tick();
    //   expect(component.loggedUser).toEqual(mockUserData);
    // }));

    it('should not set loggedUser if authTokens or userData are missing', fakeAsync(() => {
      setupMocks(null);
      component.ngOnInit();
      tick();
      expect(component.loggedUser).toBeUndefined();
    }));

    // it('should fetch customer details if loggedUser exists', fakeAsync(() => {
    //   const mockUserData = { id: 1, name: 'Test User' };
    //   const mockCustomers = setupMocks(mockUserData);
    //   component.ngOnInit();
    //   tick();
    //   expect(userResourceServiceSpy.getSpecificDetailsForCustomerUsingGET).toHaveBeenCalledWith(1);
    //   expect(component.allCustomers).toEqual(mockCustomers);
    //   expect(component.allCustomers[0].imageUrl).toBeDefined();
    //   expect(component.allCustomers[1].imageUrl).toBeDefined();
    // }));
    
    // it('should handle selectedCustomer from intercom', fakeAsync(() => {
    //   const mockUserData = { id: 1, name: 'Test User' };
    //   const mockCustomers = setupMocks(mockUserData);
    //   const mockSelectedCustomer = { customerId: 1, name: 'Customer 1' };
    //   intercomServiceSpy.getPersist.and.returnValue(mockSelectedCustomer);
    //   component.ngOnInit();
    //   tick();
    //   expect(intercomServiceSpy.getPersist).toHaveBeenCalledWith('selectedCustomer');
    //   expect(component.selectedContent).toEqual(mockSelectedCustomer);
    //   expect(component.selectedCustomerId).toBe(1);
    // }));
    
    // it('should select first customer if no selectedCustomer in intercom', fakeAsync(() => {
    //   const mockUserData = { id: 1, name: 'Test User' };
    //   const mockCustomers = setupMocks(mockUserData);
    //   intercomServiceSpy.getPersist.and.returnValue(null);
    //   component.ngOnInit();
    //   tick();
    //   expect(component.selectedContent).toEqual(mockCustomers[0]);
    // }));
  });

  function setupMocks(userData: any = null, customCustomers: any[] = null) {
    localStorageServiceSpy.getItem.and.callFake((key: string) => {
      if (key === 'authTokens') return userData ? 'mockToken' : null;
      if (key === 'userData') return userData ? JSON.stringify(userData) : null;
      return null;
    });
  
    const mockCustomers = customCustomers || [
      { customerId: 1, name: 'Customer 1', userCount: 10, deviceCount: 5 },
      { customerId: 2, name: 'Customer 2', userCount: 20, deviceCount: 10 }
    ];
  
    const mockResponse: PageOfCustomerSummaryDTO = {
      content: mockCustomers,
      totalElements: mockCustomers.length,
      totalPages: 1,
      size: mockCustomers.length,
      number: 0
    };
  
    const httpResponse = new HttpResponse<PageOfCustomerSummaryDTO>({
      body: mockResponse,
      status: 200,
      statusText: 'OK'
    });
  
    userResourceServiceSpy.getSpecificDetailsForCustomerUsingGET.and.returnValue(of(httpResponse));
  
    const mockCustomerInfo: CustomerInfoDTO = {
      customerId: 1,
      name: 'Customer 1',
      email: 'customer1@example.com',
      isActive: true,
      location: 'New York',
    };
  
    userResourceServiceSpy.getCustomersByIdUsingGET.and.returnValue(of(new HttpResponse<CustomerInfoDTO>({
      body: mockCustomerInfo
    })));
  
    intercomServiceSpy.subscribeComponentState.and.returnValue(new BehaviorSubject<COMPONENT_STATE>(COMPONENT_STATE.SHOW));
  
    return mockCustomers;
  }
});
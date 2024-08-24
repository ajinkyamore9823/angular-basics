import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { DashbordDropdwonComponent } from './dashbord-dropdwon.component';
import { UserResourceService } from 'api-lib';
import { IntercomService } from '../../services/intercom.service';
import { LocalStorageService } from '../../services/local-storage.service';
import { of, BehaviorSubject } from 'rxjs';
import { COMPONENT_STATE } from '../../kpit-component/models/all.enum';
import { HttpResponse } from '@angular/common/http';
import { PageOfCustomerSummaryDTO, CustomerInfoDTO, CustomerSummaryDTO } from 'api-lib'; // Add these imports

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

  // describe('ngOnInit', () => {
  //   it('should initialize component correctly under various conditions', fakeAsync(() => {
  //     // Mock document.addEventListener
  //     spyOn(document, 'addEventListener').and.callFake((event, handler) => {
  //       if (event === 'click') {
  //         (handler as EventListener)(new Event('click'));
  //       }
  //     });

  //     // Mock local storage data
  //     localStorageServiceSpy.getItem.and.callFake((key) => {
  //       if (key === 'authTokens') return 'mockToken';
  //       if (key === 'userData') return JSON.stringify({ id: 1 });
  //       return null;
  //     });

  //     // Mock IntercomService
  //     intercomServiceSpy.subscribeComponentState.and.returnValue(new BehaviorSubject(COMPONENT_STATE.SHOW));
      
  //     // Test case 1: No customers returned
  //     userResourceServiceSpy.getSpecificDetailsForCustomerUsingGET.and.returnValue(of(new HttpResponse<PageOfCustomerSummaryDTO>({
  //       body: { content: [] }
  //     })));
  //     intercomServiceSpy.getPersist.and.returnValue(null);

  //     component.ngOnInit();
  //     tick();

  //     expect(component.allCustomers).toEqual([]);
  //     expect(component.selectedContent).toBeUndefined();

  //     // Test case 2: Customers returned, no selected customer
  //     const mockCustomers = [
  //       { customerId: 1, name: 'Customer 1', imageUrl: 'url1' },
  //       { customerId: 2, name: 'Customer 2', imageUrl: null }
  //     ];
  //     userResourceServiceSpy.getSpecificDetailsForCustomerUsingGET.and.returnValue(of(new HttpResponse<PageOfCustomerSummaryDTO>({
  //       body: { content: mockCustomers }
  //     })));
  //     intercomServiceSpy.getPersist.and.returnValue(null);

  //     component.ngOnInit();
  //     tick();

  //     expect(component.allCustomers.length).toBe(2);
  //     expect(component.allCustomers[1].imageUrl).toEqual(component.getCustomerProfileLetters('Customer 2'));
  //     expect(component.selectedContent).toEqual(mockCustomers[0]);

  //     // Test case 3: Customers returned, with selected customer
  //     const selectedCustomer = { customerId: 2, name: 'Customer 2', imageUrl: 'url2' };
  //     intercomServiceSpy.getPersist.and.returnValue(selectedCustomer);

  //     component.ngOnInit();
  //     tick();

  //     expect(component.selectedContent).toEqual(selectedCustomer);

  //     // Test case 4: Selected customer not found in the list
  //     intercomServiceSpy.getPersist.and.returnValue({ customerId: 3, name: 'Non-existent Customer' });

  //     component.ngOnInit();
  //     tick();

  //     expect(component.selectedContent).toEqual(mockCustomers[0]);

  //     // Verify method calls
  //     expect(document.addEventListener).toHaveBeenCalledWith('click', jasmine.any(Function));
  //     expect(localStorageServiceSpy.getItem).toHaveBeenCalledWith('authTokens');
  //     expect(localStorageServiceSpy.getItem).toHaveBeenCalledWith('userData');
  //     expect(userResourceServiceSpy.getSpecificDetailsForCustomerUsingGET).toHaveBeenCalledWith(1);
  //     expect(intercomServiceSpy.getPersist).toHaveBeenCalledWith('selectedCustomer');
  //     expect(intercomServiceSpy.subscribeComponentState).toHaveBeenCalledWith('lib-customer-selection-dropdown');
  //   }));
  // });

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
});
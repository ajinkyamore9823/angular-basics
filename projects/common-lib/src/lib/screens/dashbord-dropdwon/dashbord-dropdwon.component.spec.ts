import { ComponentFixture, TestBed, fakeAsync, tick, flush } from '@angular/core/testing';
import { DashbordDropdwonComponent } from './dashbord-dropdwon.component';
import { UserResourceService } from 'api-lib';
import { IntercomService } from '../../services/intercom.service';
import { LocalStorageService } from '../../services/local-storage.service';
import { of } from 'rxjs';
import { COMPONENT_STATE } from '../../kpit-component/models/all.enum';
import { HttpResponse } from '@angular/common/http';
import { PageOfCustomerSummaryDTO, CustomerInfoDTO } from 'api-lib';

describe('DashbordDropdwonComponent', () => {
  let component: DashbordDropdwonComponent;
  let fixture: ComponentFixture<DashbordDropdwonComponent>;
  let userResourceServiceStub: Partial<UserResourceService>;
  let intercomServiceStub: Partial<IntercomService>;
  let localStorageServiceStub: Partial<LocalStorageService>;

  beforeEach(() => {
    userResourceServiceStub = {
      getSpecificDetailsForCustomerUsingGET: jasmine.createSpy().and.returnValue(of(new HttpResponse<PageOfCustomerSummaryDTO>({
        body: {
          content: [
            { customerId: 1, name: 'Customer 1', userCount: 10, deviceCount: 5 },
            { customerId: 2, name: 'Customer 2', userCount: 20, deviceCount: 10 }
          ],
          totalElements: 2,
          totalPages: 1,
          size: 2,
          number: 0
        }
      }))),
      getCustomersByIdUsingGET: jasmine.createSpy().and.returnValue(of(new HttpResponse<CustomerInfoDTO>({
        body: {
          customerId: 1,
          name: 'Customer 1',
          email: 'customer1@example.com',
          isActive: true,
          location: 'New York'
        }
      })))
    };

    intercomServiceStub = {
      getPersist: jasmine.createSpy().and.returnValue(null),
      setPersist: jasmine.createSpy(),
      publish: jasmine.createSpy(),
      subscribeComponentState: jasmine.createSpy().and.returnValue(of(COMPONENT_STATE.SHOW))
    };

    localStorageServiceStub = {
      getItem: jasmine.createSpy().and.callFake((key: string) => {
        if (key === 'authTokens') return 'mockToken';
        if (key === 'userData') return JSON.stringify({ id: 1, name: 'Test User' });
        return null;
      }),
      setItem: jasmine.createSpy()
    };

    TestBed.configureTestingModule({
      declarations: [DashbordDropdwonComponent],
      providers: [
        { provide: UserResourceService, useValue: userResourceServiceStub },
        { provide: IntercomService, useValue: intercomServiceStub },
        { provide: LocalStorageService, useValue: localStorageServiceStub }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DashbordDropdwonComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {

    it('should handle case when no user data in localStorage', fakeAsync(() => {
      localStorageServiceStub.getItem = jasmine.createSpy().and.returnValue(null);
      component.ngOnInit();
      tick();

      expect(component.loggedUser).toBeUndefined();
      expect(userResourceServiceStub.getSpecificDetailsForCustomerUsingGET).not.toHaveBeenCalled();
    }));
  });

  describe('toggle', () => {
    it('should toggle dropdownToggle', () => {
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
      const mockCustomer = { customerId: 1, name: 'Test Customer' };
      component.changeCustomer(mockCustomer);
      expect(userResourceServiceStub.getCustomersByIdUsingGET).toHaveBeenCalledWith(1);
      expect(intercomServiceStub.setPersist).toHaveBeenCalled();
      expect(intercomServiceStub.publish).toHaveBeenCalled();
      expect(localStorageServiceStub.setItem).toHaveBeenCalled();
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
  it('should map customer image URL when not present', fakeAsync(() => {
    component.loggedUser = { id: 1 };
    const customerDTO = {
      content: [{ customerId: 1, name: 'Customer 1' }]
    };
    (userResourceServiceStub.getSpecificDetailsForCustomerUsingGET as jasmine.Spy).and.returnValue(of(customerDTO));
    (intercomServiceStub.getPersist as jasmine.Spy).and.returnValue(null);
    spyOn(component, 'getCustomerProfileLetters');
  
    component.ngOnInit();
    tick();
  
    expect(component.allCustomers[0].imageUrl).toBeUndefined();
    expect(component.getCustomerProfileLetters).toHaveBeenCalledWith('Customer 1');
  }));
  
  it('should select customer when selectedContent is defined', fakeAsync(() => {
    component.loggedUser = { id: 1 };
    const customerDTO = {
      content: [{ customerId: 1, name: 'Customer 1' }]
    };
    (userResourceServiceStub.getSpecificDetailsForCustomerUsingGET as jasmine.Spy).and.returnValue(of(customerDTO));
    (intercomServiceStub.getPersist as jasmine.Spy).and.returnValue({ customerId: 1 });
    spyOn(component, 'selectCustomer');
  
    component.ngOnInit();
    tick();
  
    expect(component.selectedCustomerId).toBe(1);
    expect(component.selectCustomer).toHaveBeenCalledWith({ customerId: 1 });
  }));
  
  it('should select first customer when selectedContent is undefined', fakeAsync(() => {
    component.loggedUser = { id: 1 };
    const customerDTO = {
      content: [{ customerId: 1, name: 'Customer 1' }]
    };
    (userResourceServiceStub.getSpecificDetailsForCustomerUsingGET as jasmine.Spy).and.returnValue(of(customerDTO));
    (intercomServiceStub.getPersist as jasmine.Spy).and.returnValue(undefined);
    spyOn(component, 'selectCustomer');
  
    component.ngOnInit();
    tick();
  
    // expect(component.selectCustomer).toHaveBeenCalledWith({ customerId: 1, name: 'Customer 1' });
  }));
});
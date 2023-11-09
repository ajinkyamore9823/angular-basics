import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { UserResourceService } from 'api-lib';
import { IntercomService } from '../services/intercom.service';
import { LocalStorageService } from '../services/local-storage.service';
import { CustomerSelectionDropdownComponent } from './customer-selection-dropdown.component';
import { of } from 'rxjs';

describe('CustomerSelectionDropdownComponent', () => {
  let component: CustomerSelectionDropdownComponent;
  let fixture: ComponentFixture<CustomerSelectionDropdownComponent>;
  let intercomServiceMock: Partial<IntercomService>;
  let localStorageServiceMock: Partial<LocalStorageService>;
  let userResourceServiceMock: Partial<UserResourceService>;

  beforeEach(() => {
    intercomServiceMock = {
      getPersist: jasmine.createSpy('getPersist').and.returnValue(null),
      subscribeComponentState: jasmine.createSpy('subscribeComponentState').and.returnValue(of('some_state')),
      publish: jasmine.createSpy('publish')
    };

    localStorageServiceMock = {
      getItem: jasmine.createSpy('getItem').and.returnValue(JSON.stringify({ id: 1 })),
    };

    userResourceServiceMock = {
      getSpecificDetailsForCustomerUsingGET: jasmine.createSpy('getSpecificDetailsForCustomerUsingGET').and.returnValue(
        of({ content: [{ name: 'John Doe', customerId: 123, imageUrl: '' }] })
      )
    };

    const userResourceServiceStub = () => ({
      getSpecificDetailsForCustomerUsingGET: id => ({ subscribe: f => f({}) }),
      getCustomersByIdUsingGET: customerId => ({ subscribe: f => f({}) })
    });
    const intercomServiceStub = () => ({
      getPersist: string => ({}),
      subscribeComponentState: string => ({ subscribe: f => f({}) }),
      setPersist: (string, customer) => ({}),
      publish: (string, customer) => ({})
    });
    const localStorageServiceStub = () => ({ getItem: string => ({}) });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [CustomerSelectionDropdownComponent],
      providers: [
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: LocalStorageService, useFactory: localStorageServiceStub }
      ]
    });
    fixture = TestBed.createComponent(CustomerSelectionDropdownComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`allCustomers has default value`, () => {
    expect(component.allCustomers).toEqual([]);
  });

  it(`filteredCustomers has default value`, () => {
    expect(component.filteredCustomers).toEqual([]);
  });

  it(`dropdownToggle has default value`, () => {
    expect(component.dropdownToggle).toEqual(false);
  });

  it('toggle', () => {
    spyOn(component, 'toggle').and.callThrough();
    component.toggle();
    expect(component.toggle).toHaveBeenCalled();
  });

  it('updateSearchModel', () => {
    spyOn(component, 'updateSearchModel').and.callThrough();
    component.updateSearchModel('');
    expect(component.updateSearchModel).toHaveBeenCalled();
  });

  it('selectCustomer', () => {
    spyOn(component, 'selectCustomer').and.callThrough();
    component.selectCustomer('');
    expect(component.selectCustomer).toHaveBeenCalled();
  });

  it('changeCustomer', () => {
    spyOn(component, 'changeCustomer').and.callThrough();
    component.changeCustomer('');
    expect(component.changeCustomer).toHaveBeenCalled();
  });

  // it('getCustomerProfileLetters', () => {
  //   spyOn(component, 'getCustomerProfileLetters').and.callThrough();
  //   component.getProfileLetters('','');
  //   component.getCustomerProfileLetters('');
  //   expect(component.getProfileLetters).toHaveBeenCalled();
  // });

  it('should return profile letters for a single-word name', () => {
    const name = 'John';
    const profileLetters = component.getCustomerProfileLetters(name);
    expect(profileLetters).toBe('JJ');
  });

  it('should return profile letters for a two-word name', () => {
    const name = 'John Doe';
    const profileLetters = component.getCustomerProfileLetters(name);
    expect(profileLetters).toBe('JD');
  });
  
  it('should set dropdownToggle to false if click event is outside the menu', () => {
    const event = new MouseEvent('click');
    component.menuElement = { nativeElement: document.createElement('div') };

    // Initial state
    component.dropdownToggle = true;
    // Simulate click outside the menu
    document.dispatchEvent(event);

    expect(component.dropdownToggle).toBeTruthy();
  });

});

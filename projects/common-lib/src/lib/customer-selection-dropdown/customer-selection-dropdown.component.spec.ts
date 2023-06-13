import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { UserResourceService } from 'api-lib';
import { IntercomService } from '../services/intercom.service';
import { LocalStorageService } from '../services/local-storage.service';
import { CustomerSelectionDropdownComponent } from './customer-selection-dropdown.component';

describe('CustomerSelectionDropdownComponent', () => {
  let component: CustomerSelectionDropdownComponent;
  let fixture: ComponentFixture<CustomerSelectionDropdownComponent>;

  beforeEach(() => {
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

  

  
  

});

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

  // it(`componentState has default value`, () => {
  //   expect(component.componentState).toEqual(COMPONENT_STATE.SHOW);
  // });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const userResourceServiceStub: UserResourceService = fixture.debugElement.injector.get(
  //       UserResourceService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     const localStorageServiceStub: LocalStorageService = fixture.debugElement.injector.get(
  //       LocalStorageService
  //     );
  //     spyOn(component, 'selectCustomer').and.callThrough();
  //     spyOn(component, 'getCustomerProfileLetters').and.callThrough();
  //     spyOn(
  //       userResourceServiceStub,
  //       'getSpecificDetailsForCustomerUsingGET'
  //     ).and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     spyOn(intercomServiceStub, 'subscribeComponentState').and.callThrough();
  //     spyOn(localStorageServiceStub, 'getItem').and.callThrough();
  //     component.ngOnInit();
  //     expect(component.selectCustomer).toHaveBeenCalled();
  //     expect(component.getCustomerProfileLetters).toHaveBeenCalled();
  //     expect(
  //       userResourceServiceStub.getSpecificDetailsForCustomerUsingGET
  //     ).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //     expect(intercomServiceStub.subscribeComponentState).toHaveBeenCalled();
  //     expect(localStorageServiceStub.getItem).toHaveBeenCalled();
  //   });
  // });
});

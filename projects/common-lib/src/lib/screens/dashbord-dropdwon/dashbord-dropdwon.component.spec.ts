import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { UserResourceService } from 'api-lib';
import { IntercomService } from '../../services/intercom.service';
import { LocalStorageService } from '../../services/local-storage.service';
import { DashbordDropdwonComponent } from './dashbord-dropdwon.component';

describe('DashbordDropdwonComponent', () => {
  let component: DashbordDropdwonComponent;
  let fixture: ComponentFixture<DashbordDropdwonComponent>;

  beforeEach(() => {
    const userResourceServiceStub = () => ({
      getSpecificDetailsForCustomerUsingGET: id => ({ subscribe: f => f({}) }),
      getCustomersByIdUsingGET: customerId => ({ subscribe: f => f({}) })
    });
    const intercomServiceStub = () => ({
      getPersist: string => ({}),
      subscribeComponentState: string => ({ subscribe: f => f({}) }),
      setPersist: (string, d) => ({}),
      publish: (string, item) => ({})
    });
    const localStorageServiceStub = () => ({
      getItem: string => ({}),
      setItem: (string, arg) => ({})
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [DashbordDropdwonComponent],
      providers: [
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: LocalStorageService, useFactory: localStorageServiceStub }
      ]
    });
    fixture = TestBed.createComponent(DashbordDropdwonComponent);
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
  //     spyOn(component, 'getCustomerProfileLetters').and.callThrough();
  //     spyOn(component, 'selectCustomer').and.callThrough();
  //     spyOn(
  //       userResourceServiceStub,
  //       'getSpecificDetailsForCustomerUsingGET'
  //     ).and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     spyOn(intercomServiceStub, 'subscribeComponentState').and.callThrough();
  //     spyOn(localStorageServiceStub, 'getItem').and.callThrough();
  //     component.ngOnInit();
  //     expect(component.getCustomerProfileLetters).toHaveBeenCalled();
  //     expect(component.selectCustomer).toHaveBeenCalled();
  //     expect(
  //       userResourceServiceStub.getSpecificDetailsForCustomerUsingGET
  //     ).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //     expect(intercomServiceStub.subscribeComponentState).toHaveBeenCalled();
  //     expect(localStorageServiceStub.getItem).toHaveBeenCalled();
  //   });
  // });

  // it('should toggle dropdownToggle property when toggle() is called', () => {
  //   // Initially, the dropdownToggle property should be false
  //   expect(component.dropdownToggle).toBe(false);

  //   // Call the toggle() method
  //   component.toggle();

  //   // After calling toggle(), the dropdownToggle property should be true
  //   expect(component.dropdownToggle).toBe(true);

  //   // Call the toggle() method again
  //   component.toggle();

  //   // After the second call to toggle(), the dropdownToggle property should be false again
  //   expect(component.dropdownToggle).toBe(false);
  // });

  it('should set filteredContents to matching customers when updateSearchModel is called with a non-empty string', () => {
    // Set up test data
    component.allCustomers = [
      { name: 'John Doe' },
      { name: 'Jane Smith' },
      { name: 'Bob Johnson' },
    ];

    // Call the updateSearchModel method with a non-empty string
    component.updateSearchModel('Jo');

    // Expect filteredContents to be an array containing matching customers
    expect(component.filteredContents).toEqual([
      { name: 'John Doe' },
      { name: 'Bob Johnson' },
    ]);
  });

  it('should set filteredContents to null when updateSearchModel is called with an empty string', () => {
    // Set up test data
    component.allCustomers = [
      { name: 'John Doe' },
      { name: 'Jane Smith' },
      { name: 'Bob Johnson' },
    ];

    // Call the updateSearchModel method with an empty string
    component.updateSearchModel('');

    // Expect filteredContents to be null
    expect(component.filteredContents).toBeNull();
  });

  it('should set selectedContent, dropdownToggle, and call changeCustomer when selectCustomer is called', () => {
    // Set up test data
    const customer = { name: 'John Doe', customerId: 1 };

    // Call the selectCustomer method with the test data
    component.selectCustomer(customer);

    // Expect selectedContent to be the provided customer
    expect(component.selectedContent).toBe(customer);

    // Expect dropdownToggle to be false
    expect(component.dropdownToggle).toBe(false);

    // Verify that the changeCustomer method was called with the provided customer
    // You can use Jasmine's spyOn to spy on the changeCustomer method
    spyOn(component, 'changeCustomer');
    component.selectCustomer(customer);
    expect(component.changeCustomer).toHaveBeenCalledWith(customer);

    // Expect filteredContents to be set to undefined
    expect(component.filteredContents).toBeUndefined();
  });

  it('should return empty string when name is undefined or null', () => {
    // Test with undefined name
    expect(component.getCustomerProfileLetters(undefined)).toBe('');

    // Test with null name
    expect(component.getCustomerProfileLetters(null)).toBe('');
  });

  it('should return first letter of the first name when only one name is provided', () => {
    // Test with a single name
    expect(component.getCustomerProfileLetters('John')).toBe('JJ');
  });

  it('should return first letters of the first and last names when multiple names are provided', () => {
    // Test with first name and last name provided
    expect(component.getCustomerProfileLetters('John Doe')).toBe('JD');
  });

});

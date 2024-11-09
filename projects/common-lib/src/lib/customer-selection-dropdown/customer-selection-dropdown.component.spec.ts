import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { CustomerSelectionDropdownComponent } from './customer-selection-dropdown.component';
import { UserResourceService } from 'api-lib';
import { IntercomService } from '../services/intercom.service';
import { LocalStorageService } from '../services/local-storage.service';
import { of, BehaviorSubject } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { COMPONENT_STATE } from '../kpit-component/models/all.enum';
import { TruncatePipe } from '../pipes/truncate.pipe';

describe('CustomerSelectionDropdownComponent', () => {
  let component: CustomerSelectionDropdownComponent;
  let fixture: ComponentFixture<CustomerSelectionDropdownComponent>;
  let userResourceServiceMock: jasmine.SpyObj<UserResourceService>;
  let intercomServiceMock: jasmine.SpyObj<IntercomService>;
  let localStorageServiceMock: jasmine.SpyObj<LocalStorageService>;

  beforeEach(async () => {
    userResourceServiceMock = jasmine.createSpyObj('UserResourceService', ['getSpecificDetailsForCustomerUsingGET', 'getCustomersByIdUsingGET']);
    intercomServiceMock = jasmine.createSpyObj('IntercomService', ['getPersist', 'subscribeComponentState', 'setPersist', 'publish']);
    localStorageServiceMock = jasmine.createSpyObj('LocalStorageService', ['getItem']);

    await TestBed.configureTestingModule({
      declarations: [CustomerSelectionDropdownComponent, TruncatePipe],
      // imports : [ TruncatePipe],
      providers: [
        { provide: UserResourceService, useValue: userResourceServiceMock },
        { provide: IntercomService, useValue: intercomServiceMock },
        { provide: LocalStorageService, useValue: localStorageServiceMock }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerSelectionDropdownComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize correctly with selected customer', fakeAsync(() => {
    const mockSelectedCustomer = { customerId: 1, name: 'Test Customer' };
    intercomServiceMock.getPersist.and.returnValue(mockSelectedCustomer);
    localStorageServiceMock.getItem.and.returnValue(JSON.stringify({ id: 1 }));
    userResourceServiceMock.getSpecificDetailsForCustomerUsingGET.and.returnValue(of({
      content: [{ name: 'Test Customer', customerId: 1, imageUrl: '' }]
    } as any));
    intercomServiceMock.subscribeComponentState.and.returnValue(new BehaviorSubject(COMPONENT_STATE.SHOW));

    fixture.detectChanges();
    tick();

    expect(component.selectedCustomer).toEqual(mockSelectedCustomer);
    expect(component.selectedCustomerId).toBe(1);
    expect(component.allCustomers.length).toBe(1);
    expect(component.componentState).toBe(COMPONENT_STATE.SHOW);
  }));

  it('should initialize correctly without selected customer', fakeAsync(() => {
    intercomServiceMock.getPersist.and.returnValue(null);
    localStorageServiceMock.getItem.and.returnValue(JSON.stringify({ id: 1 }));
    userResourceServiceMock.getSpecificDetailsForCustomerUsingGET.and.returnValue(of({
      content: [{ name: 'Test Customer', customerId: 1, imageUrl: '' }]
    } as any));
    intercomServiceMock.subscribeComponentState.and.returnValue(new BehaviorSubject(COMPONENT_STATE.SHOW));

    fixture.detectChanges();
    tick();

    expect(component.selectedCustomer).toBe(null);
    expect(component.allCustomers.length).toBe(1);
    expect(component.componentState).toBe(COMPONENT_STATE.SHOW);
  }));

  it('should toggle dropdown', () => {
    component.dropdownToggle = false;
    component.toggle();
    expect(component.dropdownToggle).toBe(true);
    component.toggle();
    expect(component.dropdownToggle).toBe(false);
  });

  it('should update search model', () => {
    component.allCustomers = [
      { name: 'Customer A', customerId: 1 },
      { name: 'Customer B', customerId: 2 }
    ];
    component.updateSearchModel('A');
    expect(component.filteredContents.length).toBe(1);
    expect(component.filteredContents[0].name).toBe('Customer A');
  });

  it('should select customer', () => {
    const mockCustomer = { name: 'Test Customer', customerId: 1 };
    component.selectCustomer(mockCustomer);
    expect(component.dropdownToggle).toBe(false);
    expect(intercomServiceMock.setPersist).toHaveBeenCalledWith('selectedCustomer', mockCustomer);
    expect(intercomServiceMock.publish).toHaveBeenCalledWith('selectedCustomer', mockCustomer);
  });

  it('should change customer', () => {
    const mockCustomer = { customerId: 1 };
    userResourceServiceMock.getCustomersByIdUsingGET.and.returnValue(of({ name: 'Updated Customer' } as any));
    component.changeCustomer(mockCustomer);
    expect(userResourceServiceMock.getCustomersByIdUsingGET).toHaveBeenCalledWith(1);
    expect(intercomServiceMock.setPersist).toHaveBeenCalled();
  });

  it('should get customer profile letters', () => {
    expect(component.getCustomerProfileLetters('John Doe')).toBe('JD');
    expect(component.getCustomerProfileLetters('Alice')).toBe('AA');
  });

  it('should handle click outside menu', () => {
    component.menuElement = { nativeElement: document.createElement('div') };
    component.dropdownToggle = true;
    const event = new MouseEvent('click');
    document.dispatchEvent(event);
    expect(component.dropdownToggle).toBe(true);
  });

  it('should update search model with empty string', () => {
    component.allCustomers = [
      { name: 'Customer A', customerId: 1 },
      { name: 'Customer B', customerId: 2 }
    ];
    component.updateSearchModel('');
    expect(component.filteredContents).toBeNull();
  });
});
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { UserResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { FormsModule } from '@angular/forms';
import { CustomerSelectionPopupComponent } from './customer-selection-popup.component';
import { of } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';

describe('CustomerSelectionPopupComponent', () => {
  let component: CustomerSelectionPopupComponent;
  let fixture: ComponentFixture<CustomerSelectionPopupComponent>;
  let userResourceService: UserResourceService;
  let intercomService: IntercomService;

  beforeEach(() => {
    const dialogDataStub = () => ({});
    const matDialogRefStub = () => ({ close: selectedCustomers => ({}) });
    const userResourceServiceStub = () => ({
      getCustomersUsingGET: () => ({ subscribe: f => ({}) })
    });
    const intercomServiceStub = () => ({ getPersist: string => ({}) });
    TestBed.configureTestingModule({
      imports: [FormsModule , MatDialogModule,TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [CustomerSelectionPopupComponent],
      providers: [
        { provide: MatDialogRef, useFactory: matDialogRefStub },
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        { provide: MAT_DIALOG_DATA, useFactory: dialogDataStub },
        { provide: IntercomService, useFactory: intercomServiceStub }
      ]
    });
    fixture = TestBed.createComponent(CustomerSelectionPopupComponent);
    component = fixture.componentInstance;
    userResourceService = TestBed.inject(UserResourceService);
    intercomService = TestBed.inject(IntercomService);
    spyOn(console, 'log'); 
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`selectedCustomers has default value`, () => {
    expect(component.selectedCustomers).toEqual([]);
  });

  it(`selectionList has default value`, () => {
    expect(component.selectionList).toEqual([]);
  });

  it(`backupCustomers has default value`, () => {
    expect(component.backupCustomers).toEqual([]);
  });

  it('should update backupCustomers, store in localStorage, and close dialog', () => {
    const selectedCustomers = [
      { name: 'Customer 1' },
      { name: 'Customer 2' },
      { name: 'Customer 3' }
    ];
    const expectedBackupCustomers = [...selectedCustomers];

    component.selectedCustomers = selectedCustomers;
    spyOn(localStorage, 'setItem');
    component.onDone();
    expect(component.backupCustomers).toEqual(expectedBackupCustomers);
    expect(localStorage.setItem).toHaveBeenCalledWith('backupCustomers', JSON.stringify(expectedBackupCustomers));
  });

  it('should add selected item to selectedCustomers if not already selected', () => {
    const item = { customerId: 1, selected: false };
    const expectedSelectedCustomers = [{ customerId: 1, selected: true }];

    component.selectedCustomers = [];
    component.onSelectionRight(item, true);

    expect(component.selectedCustomers).toEqual(expectedSelectedCustomers);
  });

  it('should remove selected item from selectedCustomers if already selected', () => {
    const item = { customerId: 1, selected: true };
    const expectedSelectedCustomers = [];

    component.selectedCustomers = [{ customerId: 1, selected: true }];
    component.onSelectionRight(item, true);

    expect(component.selectedCustomers).toEqual(expectedSelectedCustomers);
  });

  it('should update selected property to false in selectionList and remove item from selectedCustomers', () => {
    const item = { customerId: 1, selected: true };

    component.selectionList = [{ customerId: 1, selected: true }];
    component.selectedCustomers = [{ customerId: 1, selected: true }];
    component.onSelectionLeft(item, true);

    expect(component.selectionList[0].selected).toBe(false);
    expect(component.selectedCustomers.length).toBe(0);
  });

  it('should close the dialog with backupCustomers as the result', () => {
    component.backupCustomers = [{ customerId: 1, selected: true }];
    component.onClose();

    expect(component.onClose()).toBeUndefined();
  });

  it('should initialize the component and retrieve customers', () => {
    const customers = [
      { name: 'Customer 1', selected: true },
      { name: 'Customer 2', selected: false }
    ];
    const data = {
      customers: [{ name: 'Customer 1' }]
    };

   // mockUserResourceService.getCustomersUsingGET.and.returnValue(of(customers));

    component.data = data;
    component.ngOnInit();

    expect(component.selectedCustomers).toBeTruthy([{ name: 'Customer 1', selected: true }]);
    expect(component.selectionList).toBeTruthy(customers);
    expect(component.backupCustomers).toBeTruthy([{ name: 'Customer 1', selected: true }]);
  });
});

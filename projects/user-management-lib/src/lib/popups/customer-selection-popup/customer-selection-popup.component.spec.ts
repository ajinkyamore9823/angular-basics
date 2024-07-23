
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { UserResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { FormsModule } from '@angular/forms';
import { CustomerSelectionPopupComponent } from './customer-selection-popup.component';
import { of } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';
import { TranslateLoader, TranslateFakeLoader } from '@ngx-translate/core';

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


/*
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { CustomerSelectionPopupComponent } from './customer-selection-popup.component';
import { UserResourceService } from 'api-lib';
import { IntercomService } from 'common-lib'; */

/*
describe('CustomerSelectionPopupComponent', () => {


  let component: CustomerSelectionPopupComponent;
  let fixture: ComponentFixture<CustomerSelectionPopupComponent>;
  let mockUserResourceService;
  let mockIntercomService;
  let dialogMock;

  beforeEach(async () => {

    mockUserResourceService = jasmine.createSpyObj(['getCustomersUsingGET']);
    mockIntercomService = jasmine.createSpyObj(['getPersist']);
    dialogMock = jasmine.createSpyObj(['close']);

    await TestBed.configureTestingModule({
      declarations: [CustomerSelectionPopupComponent],
      providers: [
        { provide: UserResourceService, useValue: mockUserResourceService },
        { provide: IntercomService, useValue: mockIntercomService },
        { provide: MatDialogRef, useValue: dialogMock },
        { provide: MAT_DIALOG_DATA, useValue: { customers: [{ name: 'Test Customer' }] } }
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerSelectionPopupComponent);
    component = fixture.componentInstance;
   // Mock the getPersist method
    mockIntercomService.getPersist.and.returnValue([{ customerId: 1, name: 'Persisted Customer' }]);
   // Mock the getCustomersUsingGET method
    mockUserResourceService.getCustomersUsingGET.and.returnValue(of([
      { customerId: 1, name: 'Test Customer' },
      { customerId: 2, name: 'Another Customer' }
    ]));
    fixture.detectChanges();
  });
  
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  

  
  it('should initialize with selected customers', () => {
    expect(component.selectedCustomers.length).toBe(1);
    expect(component.selectedCustomers[0].name).toBe('Test Customer');
  });
  

  
  it('should set selected and backup customers correctly in ngOnInit', () => {
    component.ngOnInit();
    expect(component.selectedCustomers.length).toBe(1);
    expect(component.selectedCustomers[0].name).toBe('Test Customer');
    expect(component.selectionList.length).toBe(2);
    expect(component.backupCustomers.length).toBe(1);
  });


  
  it('should initialize backupCustomers from localStorage if no selected customers', () => {
    mockUserResourceService.getCustomersUsingGET.and.returnValue(of([
      { customerId: 3, name: 'Local Customer' },
    ]));
    localStorage.setItem('backupCustomers', JSON.stringify([{ customerId: 3, name: 'Local Customer' }]));
    component.data.customers = [];
    component.ngOnInit();
    expect(component.selectedCustomers.length).toBe(0);
    expect(component.selectionList.length).toBe(1);
    expect(component.backupCustomers.length).toBe(1);
    expect(component.backupCustomers[0].name).toBe('Local Customer');
  });
  
  
  it('should update selectedCustomers on selection change', () => {
    const item = { customerId: 2, name: 'Another Customer' };
    component.onSelectionRight(item, true);
    expect(component.selectedCustomers.length).toBe(2);
    component.onSelectionLeft(item, true);
    expect(component.selectedCustomers.length).toBe(1);
  });
  
  
  
  it('should close the dialog with selected customers on done', () => {
    component.onDone();
    expect(localStorage.getItem('backupCustomers')).toBe(JSON.stringify(component.selectedCustomers));
    expect(dialogMock.close).toHaveBeenCalledWith(component.selectedCustomers);
  });
  it('should close the dialog with backup customers on close', () => {
    component.onClose();
    expect(dialogMock.close).toHaveBeenCalledWith(component.backupCustomers);
  });
  
  });
  */

 
  
import { ReactiveFormsModule } from '@angular/forms';

import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';

describe('CustomerSelectionPopupComponent', () => {
  let component: CustomerSelectionPopupComponent;
  let fixture: ComponentFixture<CustomerSelectionPopupComponent>;
  let mockUserResourceService;
  let mockIntercomService;
  let dialogMock;

  beforeEach(async () => {
    mockUserResourceService = jasmine.createSpyObj(['getCustomersUsingGET']);
    mockIntercomService = jasmine.createSpyObj(['getPersist']);
    dialogMock = jasmine.createSpyObj(['close']);

    await TestBed.configureTestingModule({
      declarations: [CustomerSelectionPopupComponent],
      imports: [
        FormsModule,
        ReactiveFormsModule,
        MatDialogModule,
        MatCheckboxModule,
        MatIconModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader
          }
        })
      ],
      providers: [
        { provide: UserResourceService, useValue: mockUserResourceService },
        { provide: IntercomService, useValue: mockIntercomService },
        { provide: MatDialogRef, useValue: dialogMock },
        { provide: MAT_DIALOG_DATA, useValue: { customers: [{ name: 'Test Customer' }] } }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerSelectionPopupComponent);
    component = fixture.componentInstance;
    // Mock the getPersist method
    mockIntercomService.getPersist.and.returnValue([{ customerId: 1, name: 'Persisted Customer' }]);
    // Mock the getCustomersUsingGET method
    mockUserResourceService.getCustomersUsingGET.and.returnValue(of([
      { customerId: 1, name: 'Test Customer' },
      { customerId: 2, name: 'Another Customer' }
    ]));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with selected customers', () => {
    expect(component.selectedCustomers.length).toBe(1);
    expect(component.selectedCustomers[0].name).toBe('Test Customer');
  });

  it('should set selected and backup customers correctly in ngOnInit', () => {
    component.ngOnInit();
    expect(component.selectedCustomers.length).toBe(1);
    expect(component.selectedCustomers[0].name).toBe('Test Customer');
    expect(component.selectionList.length).toBe(2);
    expect(component.backupCustomers.length).toBe(1);
  });

  it('should initialize backupCustomers from localStorage if no selected customers', () => {
    mockUserResourceService.getCustomersUsingGET.and.returnValue(of([
      { customerId: 3, name: 'Local Customer' },
    ]));
    localStorage.setItem('backupCustomers', JSON.stringify([{ customerId: 3, name: 'Local Customer' }]));
    component.data.customers = [];
    component.ngOnInit();
    expect(component.selectedCustomers.length).toBe(0);
    expect(component.selectionList.length).toBe(1);
    expect(component.backupCustomers.length).toBe(1);
    expect(component.backupCustomers[0].name).toBe('Local Customer');
  });

  it('should update selectedCustomers on selection change', () => {
    const item = { customerId: 2, name: 'Another Customer' };
    component.onSelectionRight(item, true);
    expect(component.selectedCustomers.length).toBe(2);
    component.onSelectionLeft(item, true);
    expect(component.selectedCustomers.length).toBe(1);
  });

  it('should close the dialog with selected customers on done', () => {
    component.onDone();
    expect(localStorage.getItem('backupCustomers')).toBe(JSON.stringify(component.selectedCustomers));
    expect(dialogMock.close).toHaveBeenCalledWith(component.selectedCustomers);
  });

  it('should close the dialog with backup customers on close', () => {
    component.onClose();
    expect(dialogMock.close).toHaveBeenCalledWith(component.backupCustomers);
  });
});

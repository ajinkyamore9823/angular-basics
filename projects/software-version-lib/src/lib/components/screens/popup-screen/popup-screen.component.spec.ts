import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatIconModule } from '@angular/material/icon';
import { PopupScreenComponent } from './popup-screen.component';
import { SnackBarService } from 'common-lib';
import {throwError } from 'rxjs';
import { Router } from '@angular/router';
import { fakeAsync, tick } from '@angular/core/testing';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Component, OnInit} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IntercomService, MenuService, TOASTER_TYPES, ErrorHandlingService } from 'common-lib';
import { CampaignRequestResourceService, SoftwareVersionResourceService, AccountResourceService } from 'api-lib';
import { PopupComponent } from 'projects/common-lib/src/public-api';
import { HttpResponse } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { waitForAsync } from '@angular/core/testing';
describe('PopupScreenComponent', () => {
  let component: PopupScreenComponent;
  let fixture: ComponentFixture<PopupScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PopupScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PopupScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

});


@Component({
 selector: 'app-button',
 template: '<button></button>'
})
class MockAppButtonComponent {}
describe('PopupScreenComponent', () => {
 let component: PopupScreenComponent;
 let fixture: ComponentFixture<PopupScreenComponent>;
 // Mock services
 let mockDialogRef: MatDialogRef<PopupScreenComponent>;
 let mockIntercomService: jasmine.SpyObj<IntercomService>;
 let mockCampaignService: jasmine.SpyObj<CampaignRequestResourceService>;
 let mockSoftwareService: jasmine.SpyObj<SoftwareVersionResourceService>;
 let mockAccountService: jasmine.SpyObj<AccountResourceService>;
 beforeEach(async () => {
   mockDialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);
   mockIntercomService = jasmine.createSpyObj('IntercomService', ['getPersist']);
   mockCampaignService = jasmine.createSpyObj('CampaignRequestResourceService', ['createCampaignRequestDevicesUsingPOST']);
   mockSoftwareService = jasmine.createSpyObj('SoftwareVersionResourceService', ['createSoftwareVersionUsingPOST']);
   mockAccountService = jasmine.createSpyObj('AccountResourceService', ['someMethod']);
   await TestBed.configureTestingModule({
     declarations: [
       PopupScreenComponent,
       MockAppButtonComponent  
     ],
     imports: [
       FormsModule,
       ReactiveFormsModule,
       RouterTestingModule,
       HttpClientTestingModule, 
       MatSnackBarModule,
       MatDialogModule  
     ],
     providers: [
       { provide: MatDialogRef, useValue: mockDialogRef },
       { provide: MAT_DIALOG_DATA, useValue: {} },
       { provide: IntercomService, useValue: mockIntercomService },
       { provide: CampaignRequestResourceService, useValue: mockCampaignService },
       { provide: SoftwareVersionResourceService, useValue: mockSoftwareService },
       { provide: AccountResourceService, useValue: mockAccountService },
       MatSnackBar,  // Provide MatSnackBar
       MatDialog,  // Provide MatDialog
       ErrorHandlingService,
       MenuService
     ]
   })
   .compileComponents();
 });
 beforeEach(() => {
   fixture = TestBed.createComponent(PopupScreenComponent);
   component = fixture.componentInstance;
   
   mockIntercomService.getPersist.and.returnValue({ customerId: 123 });
   component.data = {
     contentType: 'SOFTWARE',
     devices: [],
     packageData: { packageVersionId: 1, version: '1.0.0', activationTime: '2022-03-28T05:22:56.506Z' },
     targetType: 'device',
     targetTypeId: 1,
     deviceGroupId: null
   };
   
   fixture.detectChanges();
 });

 it('should create', () => {
   expect(component).toBeTruthy();
 });

 it('should initialize form and set properties on ngOnInit', () => {
   component.ngOnInit();
   expect(component.newSWVersionForm).toBeDefined();
   expect(component.newSWVersionForm.get('versionName')).toBeDefined();
   expect(component.newSWVersionForm.get('versionDescription')).toBeDefined();
   expect(component.selectedCustomer.customerId).toEqual(123);
   expect(component.createCampaignPayload.contentType).toEqual('SOFTWARE');
 });
 it('should close dialog on cancel', () => {
   component.onCancleClicked();
   expect(mockDialogRef.close).toHaveBeenCalledWith(null);
 });

 it('should invalidate form with missing fields', () => {
   component.newSWVersionForm.get('versionName').setValue('');
   component.newSWVersionForm.get('versionDescription').setValue('');
   expect(component.newSWVersionForm.valid).toBe(false);
 });
 
});

describe('PopupScreenComponent', () => {
 let component: PopupScreenComponent;
 let fixture: ComponentFixture<PopupScreenComponent>;
 beforeEach(async () => {
   await TestBed.configureTestingModule({
     declarations: [ PopupScreenComponent ],
     imports: [
       ReactiveFormsModule,
       MatDialogModule,
       MatSnackBarModule, // Import MatSnackBarModule
       HttpClientTestingModule,
       BrowserAnimationsModule
     ],
     providers: [
       { provide: MatDialogRef, useValue: { close: jasmine.createSpy('close') } },
       { provide: MAT_DIALOG_DATA, useValue: {} },
       { provide: IntercomService, useValue: { getPersist: jasmine.createSpy('getPersist').and.returnValue({ customerId: 123 }) } },
       CampaignRequestResourceService,
       SoftwareVersionResourceService,
       ErrorHandlingService,
       MenuService,
       SnackBarService,
       AccountResourceService,
       { provide: Router, useValue: { navigate: jasmine.createSpy('navigate') } }
     ]
   })
   .compileComponents();
 });
 beforeEach(() => {
   fixture = TestBed.createComponent(PopupScreenComponent);
   component = fixture.componentInstance;
   component.data = {
     contentType: 'testType',
     devices: [{ deviceId: 'device1' }, { deviceId: 'device2' }],
     packageData: { packageVersionId: 'pkg1', version: 'v1.0', activationTime: '2022-03-28T05:22:56.506Z' },
     targetType: 'testTargetType',
     targetTypeId: 1,
     deviceGroupId: null
   };
   fixture.detectChanges();
 });
 it('should create', () => {
   expect(component).toBeTruthy();
 });
 
 it('should not create campaign when validation fails', () => {
   spyOn(component, 'validate').and.returnValue(false);
   spyOn(component, 'createCampaignUsingDevices');
   spyOn(component, 'createCampaignUsingGroup');
   component.onCreateCampaignClicked();
   expect(component.createCampaignUsingDevices).not.toHaveBeenCalled();
   expect(component.createCampaignUsingGroup).not.toHaveBeenCalled();
 });
 it('should handle case when deviceGroupId is not null', () => {
   component.data.deviceGroupId = 999;
   spyOn(component, 'validate').and.returnValue(true);
   spyOn(component, 'createCampaignUsingGroup');
   component.onCreateCampaignClicked();
   expect(component.createCampaignUsingGroup).toHaveBeenCalledWith(999, component.createCampaignPayload);
 });
 it('should handle case when deviceGroupId is null', () => {
   component.data.deviceGroupId = null;
   spyOn(component, 'validate').and.returnValue(true);
   spyOn(component, 'createCampaignUsingDevices');
   component.onCreateCampaignClicked();
   expect(component.createCampaignUsingDevices).toHaveBeenCalledWith(component.createCampaignPayload);
 });
});

@Component({
 selector: 'app-button',
 template: '<button></button>'
})
class MockAppButtonComponent1 {}
describe('PopupScreenComponent', () => {
 let component: PopupScreenComponent;
 let fixture: ComponentFixture<PopupScreenComponent>;
 let formBuilder: FormBuilder;
 // Mock services
 let mockDialogRef: MatDialogRef<PopupScreenComponent>;
 let mockIntercomService: IntercomService;
 let mockCampaignService: CampaignRequestResourceService;
 let mockSoftwareService: SoftwareVersionResourceService;
 let mockAccountService: AccountResourceService;
 beforeEach(waitForAsync(() => {
   TestBed.configureTestingModule({
     declarations: [
       PopupScreenComponent,
       MockAppButtonComponent1
     ],
     imports: [
       FormsModule,
       ReactiveFormsModule,
       MatDialogModule,
       RouterTestingModule,
       HttpClientTestingModule,
       MatSnackBarModule
     ],
     providers: [
       { provide: MatDialogRef, useValue: {} },
       { provide: MAT_DIALOG_DATA, useValue: {} },
       IntercomService,
       CampaignRequestResourceService,
       SoftwareVersionResourceService,
       AccountResourceService,
       FormBuilder
     ]
   })
   .compileComponents();
 }));
 beforeEach(() => {
   fixture = TestBed.createComponent(PopupScreenComponent);
   component = fixture.componentInstance;
   formBuilder = TestBed.inject(FormBuilder); // Inject the FormBuilder
   
   mockDialogRef = TestBed.inject(MatDialogRef);
   mockIntercomService = TestBed.inject(IntercomService);
   mockCampaignService = TestBed.inject(CampaignRequestResourceService);
   mockSoftwareService = TestBed.inject(SoftwareVersionResourceService);
   mockAccountService = TestBed.inject(AccountResourceService);
   
   component.data = {
     contentType: 'SOFTWARE',
     devices: [],
     packageData: { packageVersionId: 1, version: '1.0.0', activationTime: '2022-03-28T05:22:56.506Z' },
     targetType: 'device',
     targetTypeId: 1,
     deviceGroupId: null
   };
   
   component.newSWVersionForm = formBuilder.group({
     versionName: ['', Validators.required],
     versionDescription: ['', Validators.required]
   });
   fixture.detectChanges();
 });
 it('should create', () => {
   expect(component).toBeTruthy();
 });
 it('should validate form correctly when all fields are filled', () => {
   component.newSWVersionForm.setValue({
     versionName: 'Test Version',
     versionDescription: 'Description'
   });
   const isValid = component.validate();
   expect(isValid).toBe(true);
   expect(component.missedFields.length).toBe(0);
 });
 
});

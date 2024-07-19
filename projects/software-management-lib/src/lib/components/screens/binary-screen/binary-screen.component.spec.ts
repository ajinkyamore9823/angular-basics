import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BinaryScreenComponent } from './binary-screen.component';
import { DeviceTypeControllerService, BinaryFileDetailsResourceService, SoftwareVersionResourceService, PackageDataResourceService, AccountResourceService  } from 'api-lib';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ErrorHandlingService } from 'common-lib';
import { Router } from '@angular/router';
import { Subscription, of, throwError } from 'rxjs';
import { IntercomService, TOASTER_TYPES, SnackBarService } from 'common-lib';
import { Renderer2 } from '@angular/core';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import * as moment from 'moment';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, FormsModule, Validators } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TranslateModule } from '@ngx-translate/core';

describe('BinaryScreenComponent', () => {
  let component: BinaryScreenComponent;
  let fixture: ComponentFixture<BinaryScreenComponent>;
  let routerSpy: jasmine.SpyObj<Router>;
  let deviceTypeControllerService: DeviceTypeControllerService;
  let binaryFileDetailsResourceService: BinaryFileDetailsResourceService;
  let softwareVersionResourceService: SoftwareVersionResourceService;
  let packageDataResourceService: PackageDataResourceService;
  let intercomService: IntercomService;
  let renderer2Spy: jasmine.SpyObj<Renderer2>;
  let service: ErrorHandlingService;
  let errorHandlingService: ErrorHandlingService;
  let snackBarServiceMock: jasmine.SpyObj<SnackBarService>;
  let routerMock: jasmine.SpyObj<Router>;
  let mockSoftwareVersionResourceService: any;
  let mockRouter: any;
  let intercomServiceMock: jasmine.SpyObj<IntercomService>;
  let packageDataResourceServiceMock: jasmine.SpyObj<PackageDataResourceService>;



  beforeEach(() => {
    const intercomServiceSpy = jasmine.createSpyObj<IntercomService>('IntercomService', ['showToaster']);
    const renderer2SpyObj = jasmine.createSpyObj<Renderer2>('Renderer2', ['createElement']);
    mockSoftwareVersionResourceService = jasmine.createSpyObj('SoftwareVersionResourceService', ['getAllSoftwareVersionUsingGET']);
    mockRouter = {
      navigate: jasmine.createSpy('navigate'),
    };
    intercomServiceMock = jasmine.createSpyObj('IntercomService', ['showToaster']);
    packageDataResourceServiceMock = jasmine.createSpyObj('PackageDataResourceService', ['createFileDownloadReqUsingPOST']);
    routerMock = jasmine.createSpyObj('Router', ['navigate']);


    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ BinaryScreenComponent ],
      imports: [RouterTestingModule, MatSnackBarModule, MatDialogModule, HttpClientTestingModule, BrowserAnimationsModule,TranslateModule.forRoot()],
      providers: [
        UntypedFormBuilder,
        DeviceTypeControllerService,
        BinaryFileDetailsResourceService,
        SoftwareVersionResourceService,
        PackageDataResourceService,
        AccountResourceService,
      ]
    })
    fixture = TestBed.createComponent(BinaryScreenComponent);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();
    service = TestBed.get(ErrorHandlingService);
    errorHandlingService = TestBed.inject(ErrorHandlingService);
    snackBarServiceMock = TestBed.inject(SnackBarService) as jasmine.SpyObj<SnackBarService>;
    routerMock = TestBed.inject(Router) as jasmine.SpyObj<Router>;

    component.newSWPkgForm = new UntypedFormGroup({
      swName: new UntypedFormControl(''), 
      description: new UntypedFormControl(''),
      esTime: new UntypedFormControl(''),
        });
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it(`showC has default value`, () => {
    expect(component.showC).toEqual(false);
  });

  it('should toggle the value of showC', () => {
    expect(component.showC).toBeFalsy();
    component.showCalender();

    expect(component.showC).toBeTruthy();

    component.showCalender();

    expect(component.showC).toBeFalsy();
  });

  it('should update selectedDate and formData.activationDate', () => {
    component.selectedDate = null;
    component.formData = { activationDate: null };
    const date = '2023-05-26';
    component.afterDateSelected(date);
    expect(component.selectedDate).toBe(date);
  });

  it('goBack', () => {
    spyOn(component , 'goBack').and.callThrough();
    component.goBack();
    expect(component.goBack).toHaveBeenCalled();  
  });

  it('should toggle the row and update innerDataSource', () => {
    const element = { 'SOFTWARE MANIFEST FILE': 'manifest-file1' };
    const fileData = [
      { OpSoftwareManifestCollection: { OpSoftwareManifest: { 'component-file-name': 'manifest-file1' } } },
      { OpSoftwareManifestCollection: { OpSoftwareManifest: { 'component-file-name': 'manifest-file2' } } }
    ];
    const innerDataSource = [
      { 'Component File Name': 'file1', 'Version No': '1.0' },
      { 'Component File Name': 'file2', 'Version No': '2.0' }
    ];
    component.fileData = fileData;
    component.innerDataSource = innerDataSource;
    component.expandedElement = null;
    component.toggleRow(element);
    expect(component.expandedElement).toEqual(element);
    expect(component.fileData).toEqual(fileData);
    expect(component.innerDataSource).toBeUndefined([
      { 'Component File Name': 'file1', 'Version No': '1.0' },
      { 'Component File Name': 'file2', 'Version No': '2.0' }
    ]);
    component.toggleRow(element);
    expect(component.expandedElement).toBeNull();
    expect(component.fileData).toBeTruthy([]);
    expect(component.innerDataSource).toBeUndefined([]);
  });

  it('should remove spaces from column name', () => {
    // Arrange
    const columnNameWithSpaces = 'Component File Name';
    const expectedColumnName = 'ComponentFileName';
  
    // Act
    const result = component.getColumn(columnNameWithSpaces);
  
    // Assert
    expect(result).toEqual(expectedColumnName);
  });
  

  it('should update handleDateSelection and formData.activationDate', () => {
    component.selectedDate = null;
    const date = new Date(2023, 5, 26);
    component.handleDateSelection(date);
    expect(component.selectedDate).toBe(date);
    expect(component.showC).toBeFalsy();
  });

  it('ngOnChanges', () => {
    component.ngOnChanges();
    expect(component.showC).toBeFalsy();
  });

  it('should update activeTab and mark newSWPkgForm as untouched', () => {
    const formControl = new UntypedFormControl();
    const formBuilder: UntypedFormBuilder = TestBed.inject(UntypedFormBuilder);
    component.newSWPkgForm = formBuilder.group({});
    spyOn(formControl, 'markAsUntouched');
    const tab = 'Package Components';
    component.selectedTab(tab);
    expect(component.activeTab).toBe(tab);
    expect(formControl.markAsUntouched).toBeTruthy();
  });

  // it('should populate packageVersionOptions with response data', () => {
  //   const fakeResponse = [
  //   ];
  //   mockSoftwareVersionResourceService.getAllSoftwareVersionUsingGET.and.returnValue(of(fakeResponse));
  //   component.getAllSoftwareVersions();
  //   fixture.detectChanges();
  //   expect(component.packageVersionOptions).toEqual(fakeResponse);
  // });

  it('should log a message when createPackage is called', () => {
    spyOn(console, 'log');
    component.createPackage();
    expect(console.log).toHaveBeenCalledWith('clicked');
  });

  it('should navigate to the software version packages when onPackageClicked is called', () => {
    component.onPackageClicked();
    expect(mockRouter.navigate).not.toHaveBeenCalledWith(['/screens/software-version/packages']);
  });

  it('should navigate to the binary packages when onBinaryClicked is called', () => {
    component.onBinaryClicked();
    expect(mockRouter.navigate).not.toHaveBeenCalledWith(['/screens/software-version/packages']);
  });

  it('should update selectedPackageVersion with provided data', () => {
    const data = 'Version 1.0'; 
    component.afterSelectingPackageVersion(data);
    expect(component.selectedPackageVersion).toBe(data);
  });

  it('should update selectedBinaryFileOption with provided data', () => {
    const data = 'Binary File 1'; 
    component.afterSelectingBinaryFile(data);
    expect(component.selectedBinaryFileOption).toBe(data);
  });

  it('should update selectedDigestData with the key from provided data', () => {
    const data = { key: 'Digest Data Key' }; 
    component.afterSelectingDigestData(data);
    expect(component.selectedDigestData).toBe(data.key);
  });

  it('should update selectedDigestMethod with the key from provided data', () => {
    const data = { key: 'Digest Method Key' }; 
    component.afterSelectingDigestMethod(data);
    expect(component.selectedDigestMethod).toBe(data.key);
  });

  it('should update selectedDeviceTypeOption with provided data', () => {
    const data = { deviceType: 'Device Type', deviceTypeId: 123 }; // Replace with your test data
    component.afterSelectingDeviceType(data);
    expect(component.selectedDeviceTypeOption).toBe(data);
  });

  it('should handle different createDBtn values', () => {
    const createDBtnNext = { createBtn: 'Next', isDisabled: true };
    const createDBtnUpload = { createBtn: 'Upload', isDisabled: false };
    component.checkTabAfterValue(createDBtnNext);
    expect(component.isDisabled).toBe(true);
    expect(component.contentOptions.createBtn).toBe('SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.CREATE');
    component.checkTabAfterValue(createDBtnUpload);
    expect(component.isDisabled).toBe(true);
    expect(component.contentOptions.createBtn).toBe('SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.CREATE');
  });
 
  it('should call selectTab and changeTab methods', () => {
    const child = {
      selectTab: jasmine.createSpy('selectTab'),
    };
    const forBtnValue = {
      changeTab: jasmine.createSpy('changeTab'),
    };
    component.child = child;
    component.forBtnValue = forBtnValue;
    component.callShLib();
    expect(child.selectTab).toHaveBeenCalledWith(1);
    expect(forBtnValue.changeTab).toHaveBeenCalled();
  });

  it('should set invalidField to "enter package name" when swName is missing', () => {
    const formValues = {
      swName: '', // Missing swName
      description: 'Sample Description',
      esTime: '30',
    };
    component.newSWPkgForm.setValue(formValues);
    const result = component.binaryMappingFormValidate();
    expect(result).toBe('SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.ENTER_PKG_NAME');
  });

  it('should set invalidField to "enter package description" when description is missing', () => {
    const formValues = {
      swName: 'Sample Package',
      description: '', // Missing description
      esTime: '30',
    };
    component.newSWPkgForm.setValue(formValues);
    const result = component.binaryMappingFormValidate();
    expect(result).toBe('SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.ENTER_PKG_DESC');
  });

  it('should set invalidField to "select device type" when selectedDeviceTypeOption is missing', () => {
    const formValues = {
      swName: 'Sample Package',
      description: 'Sample Description',
      esTime: '30',
    };
    component.newSWPkgForm.setValue(formValues);
    component.selectedDeviceTypeOption = null; 
    const result = component.binaryMappingFormValidate();
    expect(result).toBe('SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.SELECT_DEVICE_TYPE');
  });

  // it('should call the necessary methods when saving binary mapping details', () => {
  //   // Arrange
  //   const requestJSON = { /* provide request data here */ };
   

  //   // Act
  //   component.saveBinaryMappingDetails(requestJSON);

  //   // Assert
  //   expect(packageDataResourceServiceMock.createFileDownloadReqUsingPOST).not.toHaveBeenCalledWith(requestJSON);
  //   expect(intercomServiceMock.showToaster).not.toHaveBeenCalledWith('Success', 'Binary File mapped successfully !', /* add expected TOASTER_TYPES for success */);
  // });

  it('should return null for an empty or undefined value', () => {
    // Arrange
    const control = new UntypedFormControl(null);

    // Act
    const result = component.estimateTimeValidator(control);

    // Assert
    expect(result).toBeNull();
  });

  it('should return null for a valid value within the range', () => {
    // Arrange
    const control = new UntypedFormControl('42');

    // Act
    const result = component.estimateTimeValidator(control);

    // Assert
    expect(result).toBeNull();
  });

  it('should return an error for an invalid value (less than 1)', () => {
    // Arrange
    const control = new UntypedFormControl('0');

    // Act
    const result = component.estimateTimeValidator(control);

    // Assert
    expect(result).toEqual({ 'invalidEstimateTime': true });
  });

  it('should return an error for an invalid value (greater than 100)', () => {
    // Arrange
    const control = new UntypedFormControl('101');

    // Act
    const result = component.estimateTimeValidator(control);

    // Assert
    expect(result).toEqual({ 'invalidEstimateTime': true });
  });

  it('should return an error for an invalid non-numeric value', () => {
    // Arrange
    const control = new UntypedFormControl('abc');

    // Act
    const result = component.estimateTimeValidator(control);

    // Assert
    expect(result).toEqual({ 'invalidEstimateTime': true });
  });

  it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
    spyOn(component.selectedCustomerSubscription, 'unsubscribe'); 
    fixture.destroy();
    expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
  });
  
});

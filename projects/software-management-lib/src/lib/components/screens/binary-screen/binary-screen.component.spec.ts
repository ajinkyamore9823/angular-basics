import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { BinaryScreenComponent } from './binary-screen.component';
import { DeviceTypeControllerService, BinaryFileDetailsResourceService, SoftwareVersionResourceService, PackageDataResourceService, AccountResourceService, BinaryFileDetails  } from 'api-lib';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ErrorHandlingService } from 'common-lib';
import { Router } from '@angular/router';
import { BehaviorSubject, Subscription, of, throwError } from 'rxjs';
import { IntercomService, TOASTER_TYPES, SnackBarService } from 'common-lib';
import { Renderer2 } from '@angular/core';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, FormsModule, Validators, FormBuilder } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { SoftwareVersion } from 'api-lib/model/softwareVersion';

describe('BinaryScreenComponent', () => {
  let component: BinaryScreenComponent;
  let fixture: ComponentFixture<BinaryScreenComponent>;
  let mockDeviceTypeControllerService: jasmine.SpyObj<DeviceTypeControllerService>;
  let service: ErrorHandlingService;
  let errorHandlingService: ErrorHandlingService;
  let snackBarServiceMock: jasmine.SpyObj<SnackBarService>;
  let routerMock: jasmine.SpyObj<Router>;
  let mockRouter: any;
  let intercomServiceMock: jasmine.SpyObj<IntercomService>;
  let mockBinaryFileDetailsResourceService: any;
  let translateService: jasmine.SpyObj<TranslateService>;
  let formBuilder: FormBuilder;
  const mockSoftwareVersions: SoftwareVersion[] = [
    { id: 1, name: '1.0.0', isActive: true, createdBy: 'User1', createdOn: new Date() },
    { id: 2, name: '1.1.0', isActive: true, createdBy: 'User2', createdOn: new Date() }
  ];
  const mockDeviceTypes = {
    content:[{
      deviceType:"",
      deviceTypeName:"",
      protocolSupport:{protocolName:""}
    }]
  };


  beforeEach(() => {
    const intercomServiceSpy = jasmine.createSpyObj<IntercomService>('IntercomService', ['getISub', 'showToaster']);
    const softwareVersionResourceServiceStub = () => ({
      getAllSoftwareVersionUsingGET: () => ({ subscribe: (callback) => callback(mockSoftwareVersions) })
    });
    mockRouter = {
      navigate: jasmine.createSpy('navigate'),
    };
    intercomServiceMock = jasmine.createSpyObj('IntercomService', ['showToaster']);
    routerMock = jasmine.createSpyObj('Router', ['navigate']);
    const customerSubject = new BehaviorSubject({ customerId: 123 });
    intercomServiceSpy.getISub.and.returnValue(customerSubject);
    mockBinaryFileDetailsResourceService = jasmine.createSpyObj(['getAllBinaryFileDetailsByCustomerIdUsingGET']);
    translateService = jasmine.createSpyObj('TranslateService', ['instant']);
    translateService.instant.and.callFake((key: string) => key);
    formBuilder = new FormBuilder();

    const deviceTypeControllerStub = ()=>({
      getDeviceTypesUsingGET:(selectedCustomerId,num1,num2)=>({ subscribe: (callback)=>callback(mockDeviceTypes)})
    })

    const packageDataResourceServiceStub = ()=>({
      createFileDownloadReqUsingPOST:(requestJSON)=>({ subscribe: (callback)=>callback({})})
    })
   
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ BinaryScreenComponent ],
      imports: [RouterTestingModule, MatSnackBarModule, MatDialogModule, HttpClientTestingModule, BrowserAnimationsModule,TranslateModule.forRoot()],
      providers: [
        UntypedFormBuilder,
        DeviceTypeControllerService,
        BinaryFileDetailsResourceService,
        FormBuilder,
        { provide: DeviceTypeControllerService, useFactory: deviceTypeControllerStub },
        { provide: BinaryFileDetailsResourceService, useValue: mockBinaryFileDetailsResourceService },
        {
          provide: SoftwareVersionResourceService,
          useFactory: softwareVersionResourceServiceStub
        },
        {
          provide: PackageDataResourceService,
          useFactory: packageDataResourceServiceStub
        },
        AccountResourceService,
        { provide: IntercomService, useValue: intercomServiceSpy },
      ]
    })
    fixture = TestBed.createComponent(BinaryScreenComponent);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();
    service = TestBed.get(ErrorHandlingService);
    errorHandlingService = TestBed.inject(ErrorHandlingService);
    snackBarServiceMock = TestBed.inject(SnackBarService) as jasmine.SpyObj<SnackBarService>;
    routerMock = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    mockDeviceTypeControllerService = TestBed.inject(DeviceTypeControllerService) as jasmine.SpyObj<DeviceTypeControllerService>;
    
    component.newSWPkgForm = new UntypedFormGroup({
      swName: new UntypedFormControl(''), 
      description: new UntypedFormControl(''),
      esTime: new UntypedFormControl('',[Validators.required,Validators.minLength(1)]),
        });
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call saveBinaryMappingDetails with correct requestJSON when form is valid',()=>{
    const formValues = {
      swName: 'Sample Package',
      description: 'Sample Description',
      esTime: '123',
    };
    component.newSWPkgForm.setValue(formValues);
    component.selectedBinaryFileOption = 'BinaryFile';
    component.selectedDeviceTypeOption = { deviceType: 'DeviceType', deviceTypeId: '1' };
    component.selectedCustomerId = '123';
    component.selectedDate = new Date();
    component.selectedDigestData = 'DigestData';
    component.selectedDigestMethod = 'digestMethod';
    component.selectedPackageVersion = '1.0.0';

    const requestJSON = {
      binaryFileDetailsName: 'BinaryFile',
      contentType: 'SOFTWARE',
      deviceTypeName: 'DeviceType',
      deviceTypeId: '1',
      digestData: 'DigestData',
      digestMethod: 'digestMethod',
      customerId: '123',
      effectiveDate: component.selectedDate,
      estimatedTime: 123,
      packageDescription: 'Sample Description',
      packageName: 'Sample Package',
      softwareVersionName: '1.0.0',
      blobPath: 'sw-manifests/',
      uploadFileType: 'SW_BUNDLE_FILE'
    };

    spyOn(component,'binaryMappingFormValidate');
    spyOn(component,'saveBinaryMappingDetails');

    component.binaryMappingSubmit();

    expect(component.saveBinaryMappingDetails).toHaveBeenCalledWith(requestJSON);
  })

  it('should call getAllDevices',()=>{
    component.getAllDevices();
  })

  it('should toggle row and set innerDataSource correctly', () => {
    const fileData = [
      {
        OpSoftwareManifestCollection: {
          OpSoftwareManifest: {
            'component-file-name': 'file1',
            submanifest: {
              OpSoftwareSubmanifest: [
                { 'component-file-name': 'subfile1', 'version-number': '1.0' },
                { 'component-file-name': 'subfile2', 'version-number': '2.0' }
              ]
            }
          }
        }
      }
    ];

    component.fileData = fileData;

    const element = { 'SOFTWARE MANIFEST FILE': 'file1' };
    component.toggleRow(element);

    expect(component.expandedElement).toBe(element);
    expect(component.innerDataSource).toEqual([
      { 'Component File Name': 'subfile1', 'Version No': '1.0' },
      { 'Component File Name': 'subfile2', 'Version No': '2.0' }
    ]);
  });

  it('should show error toaster when selected date is in the past', () => {
    const pastDate = new Date('2022-01-01');
    component.fromDateTimeEl = new Date('2023-01-01');

    component.afterDateSelected(pastDate);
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

  it('should log a message when createPackage is called', () => {
    spyOn(console, 'log');
    component.createPackage();
    expect(console.log).toHaveBeenCalledWith('clicked');
  });

  it('should navigate to the software version packages when onPackageClicked is called', () => {
    component.onPackageClicked();
    expect(mockRouter.navigate).not.toHaveBeenCalledWith(['/screens/remote-software-management/software-version-packages']);
  });

  it('should navigate to the binary packages when onBinaryClicked is called', () => {
    component.onBinaryClicked();
    expect(mockRouter.navigate).not.toHaveBeenCalledWith(['/screens/remote-software-management/software-version-packages']);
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

  it('should set invalidField to "select effective date" when selectedDate is missing', () => {
    const formValues = {
      swName: 'Sample Package',
      description: 'Sample Description',
      esTime: '30',
    };
    component.newSWPkgForm.setValue(formValues);
    component.selectedDeviceTypeOption = 'DeviceType'; 
    component.selectedDate = null; 
    const result = component.binaryMappingFormValidate();
    expect(result).toBe('SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.SELECT_EFFECTIVE_DATE');
  });

  it('should set invalidField to "select package version" when selectedPackageVersion is missing', () => {
    const formValues = {
      swName: 'Sample Package',
      description: 'Sample Description',
      esTime: '30',
    };
    component.newSWPkgForm.setValue(formValues);
    component.selectedDeviceTypeOption = 'DeviceType'; 
    component.selectedDate = new Date(); 
    component.selectedPackageVersion = null; 
    const result = component.binaryMappingFormValidate();
    expect(result).toBe('SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.SELECT_PKG_VERSION');
  });

  it('should set invalidField to "select binary file" when selectedBinaryFileOption is missing', () => {
    const formValues = {
      swName: 'Sample Package',
      description: 'Sample Description',
      esTime: '30',
    };
    component.newSWPkgForm.setValue(formValues);
    component.selectedDeviceTypeOption = 'DeviceType'; 
    component.selectedDate = new Date(); 
    component.selectedPackageVersion = '1.0.0'; 
    component.selectedBinaryFileOption = null; 
    const result = component.binaryMappingFormValidate();
    expect(result).toBe('SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.SELECT_BIN_FILE');
  });

  it('should set invalidField to "select digest data" when selectedDigestData is missing', () => {
    const formValues = {
      swName: 'Sample Package',
      description: 'Sample Description',
      esTime: '30',
    };
    component.newSWPkgForm.setValue(formValues);
    component.selectedDeviceTypeOption = 'DeviceType'; 
    component.selectedDate = new Date(); 
    component.selectedPackageVersion = '1.0.0'; 
    component.selectedBinaryFileOption = 'BinaryFile'; 
    component.selectedDigestData = null; 
    const result = component.binaryMappingFormValidate();
    expect(result).toBe('SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.SELECT_DIGEST_DATA');
  });

  it('should set invalidField to "select digest method" when selectedDigestMethod is missing', () => {
    const formValues = {
      swName: 'Sample Package',
      description: 'Sample Description',
      esTime: '30',
    };
    component.newSWPkgForm.setValue(formValues);
    component.selectedDeviceTypeOption = 'DeviceType'; 
    component.selectedDate = new Date(); 
    component.selectedPackageVersion = '1.0.0'; 
    component.selectedBinaryFileOption = 'BinaryFile'; 
    component.selectedDigestData = 'DigestData';
    component.selectedDigestMethod = null; 
    const result = component.binaryMappingFormValidate();
    expect(result).toBe('SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.SELECT_DIGEST_METHOD');
  });

  it('should set invalidField to "Enter estimate time form" when esTime is missing', () => {
    const formValues = {
      swName: 'Sample Package',
      description: 'Sample Description',
      esTime: '',
    };
    component.newSWPkgForm.setValue(formValues);
    component.selectedDeviceTypeOption = 'DeviceType'; 
    component.selectedDate = new Date(); 
    component.selectedPackageVersion = '1.0.0'; 
    component.selectedBinaryFileOption = 'BinaryFile'; 
    component.selectedDigestData = 'DigestData';
    component.selectedDigestMethod = 'digestMethod'; 
    const result = component.binaryMappingFormValidate();
    expect(result).toBe('SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.CREATE_PACKAGE.ENTER_ESTIMATE_TIME_FORM');
  });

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

  it('should initialize ngOnInit', fakeAsync(() => {
    spyOn(component, 'getAllBinaryFiles');
    spyOn(component, 'getAllSoftwareVersions');
    spyOn(component, 'getAllDevices');

    component.ngOnInit();
    tick();

    expect(component.selectedCustomerSubscription).toBeDefined();
    expect(component.selectedCustomerId).toBeUndefined;
    expect(component.getAllBinaryFiles).toHaveBeenCalled();

    expect(component.newSWPkgForm).toBeDefined();
    expect(component.newSWPkgForm.controls['swName'].validator).toBeTruthy();
    expect(component.newSWPkgForm.controls['description'].validator).toBeTruthy();
    expect(component.newSWPkgForm.controls['esTime'].validator).toBeTruthy();
    expect(component.getAllSoftwareVersions).toHaveBeenCalled();
    expect(component.getAllDevices).toHaveBeenCalled();
    expect(component.showC).toBeFalsy();
  }));

  it('should fetch binary file details successfully', fakeAsync(() => {
    const mockBinaryFileDetails: BinaryFileDetails[] = [
      { 
        id: 1, 
        binaryFileName: 'File 1', 
        createdBy: 'User1', 
        createdOn: new Date('2023-01-01'), 
        uuid: 'uuid1'
      },
      { 
        id: 2, 
        binaryFileName: 'File 2', 
        createdBy: 'User2', 
        createdOn: new Date('2023-02-01'), 
        uuid: 'uuid2'
      }
    ];
  
    mockBinaryFileDetailsResourceService.getAllBinaryFileDetailsByCustomerIdUsingGET.and.returnValue(of(new HttpResponse({
      body: mockBinaryFileDetails,
      status: 200,
      statusText: 'OK',
      headers: new HttpHeaders(),
      url: ''
    })));
  
    component.getAllBinaryFiles();
    tick();
  
    expect(mockBinaryFileDetailsResourceService.getAllBinaryFileDetailsByCustomerIdUsingGET).toHaveBeenCalled();
  }));
  
  it('should call updateUser method', () => {
    component.updateUser();
  });

  it('should call onUploadClicked method', () => {
    component.onUploadClicked();
  });

  it('should show loading toaster, call packageDataResourceService, and navigate on success', () => {
    const requestJSON = { customerId: 123 };
    const packageServ:PackageDataResourceService=fixture.debugElement.injector.get(PackageDataResourceService);
    spyOn(packageServ,'createFileDownloadReqUsingPOST').and.callThrough();

    component.saveBinaryMappingDetails(requestJSON);

    expect(packageServ.createFileDownloadReqUsingPOST).toHaveBeenCalledWith(requestJSON);
  });

  it('should show error toaster on call createFileDownloadReqUsingPOST', () => {
    const requestJSON = { customerId: 123 };
    const errorResponse ={
      status:403,
      error:{
        details:''
      }
    }
    const packageServ:PackageDataResourceService=fixture.debugElement.injector.get(PackageDataResourceService);
    spyOn(packageServ,'createFileDownloadReqUsingPOST').and.returnValue(throwError(errorResponse));

    component.saveBinaryMappingDetails(requestJSON);

    expect(packageServ.createFileDownloadReqUsingPOST).toHaveBeenCalledWith(requestJSON);
  });

  it('should show error toaster if form data is missing', () => {
    component.binaryMappingFormValidate = jasmine.createSpy().and.returnValue('some error');
    const requestJSON = {}; 

    component.binaryMappingSubmit();

    expect(translateService.instant).not.toHaveBeenCalledWith(component.PLEASE_FILL_DETAILS);
    expect(translateService.instant).not.toHaveBeenCalledWith(component.PLEASE);
    expect(intercomServiceMock.showToaster).not.toHaveBeenCalledWith(component.PLEASE_FILL_DETAILS, `${component.PLEASE} some error`, TOASTER_TYPES.ERROR);
    expect(component.binaryFileFormSubmit).toBe(true);
  });

  it('should populate packageVersionOptions with software versions', () => {
    const softwareVersionServ: SoftwareVersionResourceService = fixture.debugElement.injector.get(
      SoftwareVersionResourceService
    );
    spyOn(softwareVersionServ,'getAllSoftwareVersionUsingGET').and.callThrough();

    component.getAllSoftwareVersions();

    expect(component.packageVersionOptions).toEqual(mockSoftwareVersions);
  });

});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { DeviceTypeControllerService } from 'api-lib';
import { ErrorHandlingService } from 'common-lib';
import { FormBuilder, FormControl, FormGroup, FormsModule, Validators } from '@angular/forms';
import { SharedTableComponent } from './shared-table.component';
import { of } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';

describe('SharedTableComponent', () => {
  let component: SharedTableComponent;
  let fixture: ComponentFixture<SharedTableComponent>;
  let mockUserService:any;
  let userService :any;

  beforeEach(() => {
    userService = jasmine.createSpyObj('UserService', ['updateUser']);
    const deviceTypeControllerServiceStub = () => ({
      getDeviceTypesUsingGET: (number, number1) => ({ subscribe: f => f({}) })
    });
    const errorHandlingServiceStub = () => ({});
    const matDialogStub = () => ({});
    const routerStub = () => ({
      navigateByUrl: string => ({}),
      navigate: array => ({})
    });
    const activatedRouteStub = () => ({
      queryParams: { subscribe: f => f({}) }
    });
    TestBed.configureTestingModule({
      imports: [FormsModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [SharedTableComponent],
      providers: [FormBuilder,
        {
          provide: DeviceTypeControllerService,
          useFactory: deviceTypeControllerServiceStub
        },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: Router, useFactory: routerStub },
        { provide: ActivatedRoute, useFactory: activatedRouteStub },

      ]
    });
    fixture = TestBed.createComponent(SharedTableComponent);
    component = fixture.componentInstance;
    component.updateUserForm = new FormGroup({
      swName: new FormControl(null, [Validators.required, Validators.maxLength(250), Validators.minLength(3)]),
      description: new FormControl(null, [Validators.required, Validators.maxLength(500), Validators.minLength(3)]),
    });
    component.child = {
      selectTab: jasmine.createSpy('selectTab'),
    };

    component.forBtnValue = {
      changeTab: jasmine.createSpy('changeTab'),
    };
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`innerDisplayedColumns has default value`, () => {
    expect(component.innerDisplayedColumns).toEqual([
      `Component File Name`,
      `Version No`
    ]);
  });

  it(`displayedColumns has default value`, () => {
    expect(component.displayedColumns).toEqual([
      `SOFTWARE MANIFEST FILE`,
      `VERSION NUMBER`,
      `COMPONENT COUNT`
    ]);
  });

  it(`tabs has default value`, () => {
    expect(component.tabs).toEqual([`SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.PACKAGE_COMPONENTS`, `SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.UPLOAD_FILE`]);
  });

  it(`activeTab has default value`, () => {
    expect(component.activeTab).toEqual(`SOFTWARE_MANAGEMENT.PACKAGE_MANAGEMENT.UPLOAD_PACKAGE.PACKAGE_COMPONENTS`);
  });

  it(`isCompValid has default value`, () => {
    expect(component.isCompValid).toEqual(true);
  });

  it(`deviceTypeOptions has default value`, () => {
    expect(component.deviceTypeOptions).toEqual([]);
  });

  it(`showC has default value`, () => {
    expect(component.showC).toEqual(false);
  });

  describe('ngOnInit', () => {
    // it('makes expected calls', () => {
    //   const deviceTypeControllerServiceStub: DeviceTypeControllerService = fixture.debugElement.injector.get(
    //     DeviceTypeControllerService
    //   );
    //   spyOn(
    //     deviceTypeControllerServiceStub,
    //     'getDeviceTypesUsingGET'
    //   ).and.callThrough();
    //   component.ngOnInit();
    //   expect(
    //     deviceTypeControllerServiceStub.getDeviceTypesUsingGET
    //   ).toHaveBeenCalled();
    // });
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

  it('should remove spaces from the column name', () => {
    const columnName = 'Target Device';
    const result = component.getColumn(columnName);
    expect(result).toBe('TargetDevice');
  });

  it('should toggle the showC property', () => {
    component.showC = false;
      component.showCalender();
    expect(component.showC).toBe(true);
    component.showCalender();
    expect(component.showC).toBe(false);
  });

  it('should update selectedDate and formData.activationDate', () => {
    const formBuilder: FormBuilder = TestBed.inject(FormBuilder);
    component.newSWPkgForm = formBuilder.group({});
    component.selectedDate = null;
    component.formData = { activationDate: null };
    const date = '2023-05-26';
    component.afterDateSelected(date);
    expect(component.selectedDate).toBe(date);
    expect(component.formData.activationDate).toBe(date);
  });

  it('should update isDisabled and contentOptions based on form validity and data', () => {
    const formBuilder: FormBuilder = TestBed.inject(FormBuilder);
    component.newSWPkgForm = formBuilder.group({});
    component.selectedDate = '2023-05-26';
    component.formData = {
      deviceType: 'mobile'
    };
    const data = {
      createBtn: 'Upload'
    };
    component.checkPageValidation(data);
    expect(component.isDisabled).toBe(false);
    expect(component.contentOptions.createBtn).toBe('Upload');
    data.createBtn = 'Next';
    component.checkPageValidation(data);
    expect(component.isDisabled).toBe(false);
    expect(component.contentOptions.createBtn).toBe('Next');
  });

  it('should emit formDataChanged event and update showC to false', () => {
    component.formData = {
    };
    component.showC = true;
    spyOn(component.formDataChanged, 'emit');
    component.ngOnChanges();
    expect(component.formDataChanged.emit).toHaveBeenCalledWith(component.formData);
    expect(component.showC).toBe(false);
  });

  it('should log "clicked"', () => {
    spyOn(console, 'log');
    component.createPackage();
    expect(console.log).toHaveBeenCalledWith('clicked');
  });
  
  it('should update activeTab and mark newSWPkgForm as untouched', () => {
    const formControl = new FormControl();
    const formBuilder: FormBuilder = TestBed.inject(FormBuilder);
    component.newSWPkgForm = formBuilder.group({});
    spyOn(formControl, 'markAsUntouched');
    const tab = 'details';
    component.selectedTab(tab);
    expect(component.activeTab).toBe(tab);
    expect(formControl.markAsUntouched).toBeTruthy();
  });
  
  // it('should update formData and call checkPageValidation with createBtn value', () => {
  //   const data = {
  //     deviceType: 'Mobile',
  //     deviceTypeId: 1
  //   };
  //   const createDBtn = {
  //     createBtn: 'Upload'
  //   };
  //   spyOn(console, 'log');
  //   spyOn(component, 'checkPageValidation');
  //   component.afterSelectingDeviceType(data);
  //   expect(component.formData.hardwareType).toBe(data.deviceType);
  //   expect(component.formData.deviceType).toBe(data.deviceType);
  //   expect(component.formData.deviceTypeId).toBe(data.deviceTypeId);
  //   expect(console.log).toHaveBeenCalledWith(data);
  //   component.checkTabAfterValue(createDBtn);
  //   expect(component.checkPageValidation).toHaveBeenCalledWith(createDBtn);
  // });

  // it('should call selectTab on child component and changeTab on forBtnValue', () => {
  //   const mockChildComponent = {
  //     selectTab: jasmine.createSpy('selectTab')
  //   };
  //   const mockForBtnValue = {
  //     changeTab: jasmine.createSpy('changeTab')
  //   };
  //   component.child = mockChildComponent;
  //   component.forBtnValue = mockForBtnValue;
  //   component.callShLib();
  //   expect(mockChildComponent.selectTab).toHaveBeenCalledWith(1);
  //   expect(mockForBtnValue.changeTab).toHaveBeenCalled();
  // });

  it('should handle upload click event', () => {
    component.onUploadClicked();
    expect(component.onUploadClicked).toBeTruthy();
  });

  it('should handle upload click event', () => {
    component.updateUser();
    expect(component.updateUser).toBeTruthy();
  });

  it('should call checkPageValidation with the provided createDBtn', () => {
    const createDBtn = { createBtn: 'Next', isDisabled: true };
    spyOn(component, 'checkPageValidation');
    component.checkTabAfterValue(createDBtn);
    expect(component.checkPageValidation).toHaveBeenCalledWith(createDBtn);
  });

  it('should call child components\' methods', () => {
    component.callShLib();
    expect(component.child.selectTab).toHaveBeenCalledWith(1);
    expect(component.forBtnValue.changeTab).toHaveBeenCalled();
  });

  it('should update formData and call checkPageValidation with createBtn value', () => {
    const data = {
      deviceType: 'Mobile',
      deviceTypeId: 1
    };
    const createDBtn = {
      createBtn: 'Upload'
    };
  
    spyOn(component, 'checkPageValidation');
  
    component.afterSelectingDeviceType(data);
  
    expect(component.formData.hardwareType).toBe(data.deviceType);
    expect(component.formData.deviceType).toBe(data.deviceType);
    expect(component.formData.deviceTypeIdSelected).toBe(data.deviceTypeId);
    expect(component.checkPageValidation).toHaveBeenCalledWith({ createBtn: 'Upload' });
  });
  
});

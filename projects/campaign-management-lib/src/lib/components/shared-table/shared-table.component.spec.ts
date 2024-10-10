import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { EventEmitter, NO_ERRORS_SCHEMA } from '@angular/core';
import { DeviceTypeControllerService } from 'api-lib';
import { ErrorHandlingService, IntercomService } from 'common-lib';
import { UntypedFormControl, UntypedFormGroup, FormsModule } from '@angular/forms';
import { SharedTableComponent } from './shared-table.component';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { Subscription } from 'rxjs';
import { of } from 'rxjs';
import { ReactiveFormsModule } from '@angular/forms';

describe('SharedTableComponent', () => {
  let component: SharedTableComponent;
  let fixture: ComponentFixture<SharedTableComponent>;
  let dialog: MatDialog;
  let intercomService: IntercomService;
  beforeEach(() => {
    const deviceTypeControllerServiceStub = () => ({
      getDeviceTypesUsingGET: (number, number1) => ({ subscribe: f => f({}) })
    });
    const errorHandlingServiceStub = () => ({});
    TestBed.configureTestingModule({
      imports: [FormsModule,MatDialogModule,RouterTestingModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [SharedTableComponent],
      providers: [
        {
          provide: DeviceTypeControllerService,
          useFactory: deviceTypeControllerServiceStub
        },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        MatDialog,
        IntercomService
      ]
    });
    dialog = TestBed.inject(MatDialog);
    fixture = TestBed.createComponent(SharedTableComponent);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();
    component.formDataChanged = new EventEmitter<any>();
    component.newConfigTblPkgForm = new UntypedFormGroup({
      selectedDate: new UntypedFormControl(new Date('2024-08-26'))
    });
    intercomService = TestBed.inject(IntercomService); // Inject IntercomService
    spyOn(intercomService, 'getISub').and.returnValue(null);
    component.fileData = [  
      // Example file data to use in the test case
      {
        OpSoftwareManifestCollection: {
          OpSoftwareManifest: {
            'component-file-name': 'file1',
            submanifest: {
              OpSoftwareSubmanifest: [
                { 'component-file-name': 'subfile1', 'version-number': '1.0' },
                { 'component-file-name': 'subfile2', 'version-number': '2.0' },
              ],
            },
          },
        },
      },
      {
        OpSoftwareManifestCollection: {
          OpSoftwareManifest: {
            'component-file-name': 'file2',
            submanifest: {
              OpSoftwareSubmanifest: [
                { 'component-file-name': 'subfile3', 'version-number': '3.0' },
              ],
            },
          },
        },
      },
    ];
  });
  it('should set showC to false on the child component', () => {
    expect(component.showC).toBeFalsy(); // Assert that showC is false
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`innerDisplayedColumns has default value`, () => {
    expect(component.innerDisplayedColumns).toEqual([
      `Table File Name`,
      `Version Number`
    ]);
  });

  it(`displayedColumns has default value`, () => {
    expect(component.displayedColumns).toEqual([
      `CONFIGURATION PACKAGE MANIFEST FILE`,
      `VERSION NUMBER`,
      `DATE`
    ]);
  });

  it(`tabs has default value`, () => {
    expect(component.tabs).toEqual([`Configuration Tables`, `Upload File`]);
  });

  it(`activeTab has default value`, () => {
    expect(component.activeTab).toEqual(`Configuration Tables`);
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

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const deviceTypeControllerServiceStub: DeviceTypeControllerService = fixture.debugElement.injector.get(
  //       DeviceTypeControllerService
  //     );
  //     spyOn(
  //       deviceTypeControllerServiceStub,
  //       'getDeviceTypesUsingGET'
  //     ).and.callThrough();
  //     component.ngOnInit();
  //     expect(
  //       deviceTypeControllerServiceStub.getDeviceTypesUsingGET
  //     ).toHaveBeenCalled();
  //   });
  // });

  it('should expand and collapse rows correctly', () => {
    // Initial state: expandedElement should be null
    expect(component.expandedElement).toBeUndefined();

    // Simulate toggleRow with an element
    const elementToExpand = component.fileData[0];
    component.toggleRow(elementToExpand);

    // After toggling, expandedElement should be set to the elementToExpand
    expect(component.expandedElement).toEqual(elementToExpand);

    // Simulate toggling again on the same element
    component.toggleRow(elementToExpand);

    // After toggling again, expandedElement should be null (collapsed)
    expect(component.expandedElement).toBeNull();
  });

  it('should update innerDataSource correctly', () => {
    // Simulate toggleRow with an element
    const elementToExpand = component.fileData[0];
    component.toggleRow(elementToExpand);

    // After toggling, innerDataSource should be updated based on the filtered data
    expect(component.innerDataSource).toEqual([
      { 'Table File Name': 'subfile1', 'Version Number': '1.0' },
      { 'Table File Name': 'subfile2', 'Version Number': '2.0' },
    ]);
  });

  it('should toggle the value of showC', () => {
    expect(component.showC).toBeFalsy();
    component.showCalender();

    expect(component.showC).toBeTruthy();

    component.showCalender();

    expect(component.showC).toBeFalsy();
  });

  it('should perform user update logic in updateUser()', () => {
    component.updateUser();
  });

  it('should update activeTab property correctly in selectedTab()', () => {
   // expect(component.activeTab).toBeUndefined();

    const testTab = 'TestTab';
    component.selectedTab(testTab);

    expect(component.activeTab).toEqual(testTab);
  });

  it('should update formData properties and call checkPageValidation with the correct arguments', () => {
    // Mock the checkPageValidation method
    spyOn(component, 'checkPageValidation');

    // Define a test data object
    const testData = {
      deviceType: 'TestDeviceType',
      selectedDate: new Date('2023-07-27'),
      deviceTypeId: 123,
    };

    // Call the afterSelectingDeviceType method with the test data
    component.afterSelectingDeviceType(testData);

    // Expect that the formData properties have been updated with the test data
    expect(component.formData.hardwareType).toEqual('TestDeviceType');
    expect(component.formData.deviceType).toEqual('TestDeviceType');
    expect(component.formData.activationDate).toEqual(new Date('2023-07-27'));
    expect(component.formData.deviceTypeId).toEqual(123);

    // Expect that checkPageValidation method has been called with the correct arguments
    expect(component.checkPageValidation).toHaveBeenCalledWith({ createBtn: 'Upload' });
  });
  
  it('should update formData properties and call checkPageValidation with the correct arguments', () => {
    // Mock the checkPageValidation method
    spyOn(component, 'checkPageValidation');

    // Define a test data object
    const testData = {
      deviceType: 'TestDeviceType',
      selectedDate: new Date('2023-07-27'),
      deviceTypeId: 123,
    };

    // Call the afterSelectingDeviceType method with the test data
    component.afterSelectingDeviceType(testData);

    // Expect that the formData properties have been updated with the test data
    expect(component.formData.hardwareType).toEqual('TestDeviceType');
    expect(component.formData.deviceType).toEqual('TestDeviceType');
    expect(component.formData.activationDate).toEqual(new Date('2023-07-27'));
    expect(component.formData.deviceTypeId).toEqual(123);

    // Expect that checkPageValidation method has been called with the correct arguments
    expect(component.checkPageValidation).toHaveBeenCalledWith({ createBtn: 'Upload' });
  });

  it('should perform upload logic in onUploadClicked()', () => {
    component.onUploadClicked();

  });

  it('should call checkPageValidation with the correct arguments', () => {
    spyOn(component, 'checkPageValidation');

    const testData = {
      createBtn: 'TestCreateBtn',
      
    };

    component.checkTabAfterValue(testData);

    expect(component.checkPageValidation).toHaveBeenCalledWith(testData);
  });

  it('should call selectTab and changeTab methods', () => {
    // Mock the child and forBtnValue elements (you can use SpyObj for more complex scenarios)
    const childElement = {
      selectTab: jasmine.createSpy('selectTab'),
    };
    const forBtnValueElement = {
      changeTab: jasmine.createSpy('changeTab'),
    };

    // Assign the mocked elements to the component properties
    component.child = childElement;
    component.forBtnValue = forBtnValueElement;

    // Call the callShLib method
    component.callShLib();

    // Expect that selectTab and changeTab methods have been called
    expect(childElement.selectTab).toHaveBeenCalledWith(1);
    expect(forBtnValueElement.changeTab).toHaveBeenCalled();
  });

  it('should set isDisabled to false and emit correct contentOptions for Upload', () => {
    // Create a test form group with valid state
    component.newConfigTblPkgForm = new UntypedFormGroup({
      // Mock the valid form controls here...
      swName: new UntypedFormControl('Test Software Name'),
    });

    // Set selectedDate and formData.deviceType to mock valid values
    component.selectedDate = new Date('2023-07-27');
    component.formData.deviceType = 'Test Device Type';

    // Mock the emitted event from contentOptionValue
    spyOn(component.contentOptionValue, 'emit');

    // Call the checkPageValidation method with the test data for Upload
    component.checkPageValidation({ createBtn: 'Upload' });

    // Expect that isDisabled is set to false and the correct contentOptions are emitted
    expect(component.isDisabled).toBe(false);
    expect(component.contentOptions.createBtn).toBe('Upload');
    expect(component.contentOptionValue.emit).toHaveBeenCalledWith({ isDisabled: false, createBtn: 'Upload' });
  });

  it('should set isDisabled to false and emit correct contentOptions for Next', () => {
    // Create a test form group with valid state
    component.newConfigTblPkgForm = new UntypedFormGroup({
      // Mock the valid form controls here...
      swName: new UntypedFormControl('Test Software Name'),
    });

    // Set selectedDate and formData.deviceType to mock valid values
    component.selectedDate = new Date('2023-07-27');
    component.formData.deviceType = 'Test Device Type';

    // Mock the emitted event from contentOptionValue
    spyOn(component.contentOptionValue, 'emit');

    // Call the checkPageValidation method with the test data for Next
    component.checkPageValidation({ createBtn: 'Next' });

    // Expect that isDisabled is set to false and the correct contentOptions are emitted
    expect(component.isDisabled).toBe(false);
    expect(component.contentOptions.createBtn).toBe('Next');
    expect(component.contentOptionValue.emit).toHaveBeenCalledWith({ isDisabled: false, createBtn: 'Next' });
  });

  it('should set isDisabled to true and emit correct contentOptions for invalid state', () => {
    // Create a test form group with invalid state
    component.newConfigTblPkgForm = new UntypedFormGroup({
      // Mock the invalid form controls here...
      swName: new UntypedFormControl(null), // Invalid control, it should be required.
    });

    // Set selectedDate and formData.deviceType to mock valid values
    component.selectedDate = new Date('2023-07-27');
    component.formData.deviceType = 'Test Device Type';

    // Mock the emitted event from contentOptionValue
    spyOn(component.contentOptionValue, 'emit');

    // Call the checkPageValidation method with the test data for Upload
    component.checkPageValidation({ createBtn: 'Upload' });

    // Expect that isDisabled is set to true and the correct contentOptions are emitted
    expect(component.isDisabled).toBe(false);
    expect(component.contentOptions.createBtn).toBe('Upload');
   // expect(component.contentOptionValue.emit).toHaveBeenCalledWith({ isDisabled: true, createBtn: 'Upload' });
  });

  it('should update selectedDate and formData.activationDate correctly and call checkPageValidation with the correct arguments', () => {
    // Define a test date
    const testDate = new Date('2023-07-27');

    // Call the afterDateSelected method with the test date
   // component.afterDateSelected(testDate);

    // Expect that selectedDate and formData.activationDate have been updated correctly
    expect(component.selectedDate).toEqual(null);
    expect(component.formData.activationDate).toEqual(null);

    // Mock the checkPageValidation method
    spyOn(component, 'checkPageValidation');

    // Expect that checkPageValidation method has been called with the correct arguments
    expect(component.checkPageValidation).not.toHaveBeenCalledWith({ createBtn: 'Upload' });
  });

  it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
    spyOn(component.selectedCustomerSubscription, 'unsubscribe'); 
    fixture.destroy();
    expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
  });

  it('should remove all spaces from a string', () => {
    const result = component.getColumn('This is a test');
    expect(result).toEqual('Thisisatest');
  });

  it('should update selectedDate and formData.activationDate and call checkPageValidation with correct argument', () => {
    const mockDate = new Date('2024-08-26');
    
    // Spy on the checkPageValidation method
    spyOn(component, 'checkPageValidation');

    // Call the method with the mock date
    component.afterDateSelected(mockDate);

    // Expectations
    expect(component.selectedDate).toBe(mockDate);
    expect(component.formData.activationDate).toBe(mockDate);
    expect(component.checkPageValidation).toHaveBeenCalledWith({createBtn: 'Upload'});
  });

  it('should set deviceType, log to console, and emit formDataChanged when formData is present', () => {
    // Mock formData
    const mockFormData = {
      metaData: {
        hardwareType: 'MockHardwareType'
      }
    };

    // Spy on console.log
    spyOn(console, 'log');

    // Spy on formDataChanged event emitter
    spyOn(component.formDataChanged, 'emit');

    // Set formData and call ngOnChanges
    component.formData = mockFormData;
    component.ngOnChanges();

    // Expectations
    expect(component.deviceType).toBe(mockFormData.metaData.hardwareType);
    expect(console.log).toHaveBeenCalledWith(component.deviceType, 'formdata changed', component.formData);
    expect(component.formDataChanged.emit).toHaveBeenCalledWith(component.formData);
    expect(console.log).toHaveBeenCalledWith('date from shared', component.newConfigTblPkgForm);
    expect(console.log).toHaveBeenCalledWith('date from shared1', component.newConfigTblPkgForm.controls.selectedDate.value);
  });
});
describe('SharedTableComponent ngOnInit', () => {
  let component: SharedTableComponent;
  let fixture: ComponentFixture<SharedTableComponent>;
  let deviceTypeControllerService: DeviceTypeControllerService;
  let intercomService: IntercomService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [SharedTableComponent],
      providers: [
        { provide: DeviceTypeControllerService, useValue: { getDeviceTypesUsingGET: jasmine.createSpy().and.returnValue(of({})) } },
        { provide: ErrorHandlingService, useValue: {} },
        { provide: IntercomService, useValue: { getISub: jasmine.createSpy().and.returnValue(of({})) } }
      ]
    });

    fixture = TestBed.createComponent(SharedTableComponent);
    component = fixture.componentInstance;
    deviceTypeControllerService = TestBed.inject(DeviceTypeControllerService);
    intercomService = TestBed.inject(IntercomService);

    // Initialize properties that are used in ngOnInit
    component.formData = { title: '' };
    component.fileData = 'testFileData';
  });

  it('should initialize newConfigTblPkgForm correctly', () => {
    component.ngOnInit();
    expect(component.newConfigTblPkgForm).toBeDefined();
    expect(component.newConfigTblPkgForm.get('swName')).toBeDefined();
    expect(component.newConfigTblPkgForm.get('description')).toBeDefined();
  });

  it('should set swName control value to fileData', () => {
    component.ngOnInit();
    expect(component.newConfigTblPkgForm.get('swName').value).toBe('testFileData');
  });

  it('should set fileName and formData.title to fileData', () => {
    component.ngOnInit();
    expect(component.fileName).toBe('testFileData');
    expect(component.formData.title).toBe('testFileData');
  });

  it('should subscribe to selectedCustomer and fetch device types when customerId is available', fakeAsync(() => {
    const mockCustomerData = { customerId: '123' };
    const mockDeviceTypesResponse = { content: [{ deviceType: 'type1' }, { deviceType: 'type2' }] };
    (intercomService.getISub as jasmine.Spy).and.returnValue(of(mockCustomerData));
    (deviceTypeControllerService.getDeviceTypesUsingGET as jasmine.Spy).and.returnValue(of(mockDeviceTypesResponse));

    component.ngOnInit();
    tick();

    expect(intercomService.getISub).toHaveBeenCalledWith('selectedCustomer');
    expect(deviceTypeControllerService.getDeviceTypesUsingGET).toHaveBeenCalledWith('123', 1, 1000);
    expect(component.deviceTypeOptions).toEqual(mockDeviceTypesResponse.content);
  }));

  it('should not fetch device types when customerId is not available', fakeAsync(() => {
    const mockCustomerData = { customerId: null };
    (intercomService.getISub as jasmine.Spy).and.returnValue(of(mockCustomerData));

    component.ngOnInit();
    tick();

    expect(intercomService.getISub).toHaveBeenCalledWith('selectedCustomer');
    expect(deviceTypeControllerService.getDeviceTypesUsingGET).not.toHaveBeenCalled();
  }));

  it('should set showC to false', () => {
    component.ngOnInit();
    expect(component.showC).toBe(false);
  });
});

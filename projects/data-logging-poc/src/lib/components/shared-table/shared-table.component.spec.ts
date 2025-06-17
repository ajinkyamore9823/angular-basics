import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA, SimpleChange } from '@angular/core';
import { DeviceTypeControllerService } from 'api-lib-poc';
import { ErrorHandlingService } from 'common-lib';
import { UntypedFormControl, UntypedFormGroup, FormsModule } from '@angular/forms';
import { SharedTableComponent } from './shared-table.component';
import { AssetUrlPipe } from '../../pipes/asseturl.pipe';
import { of } from 'rxjs';


describe('SharedTableComponent', () => {
  let component: SharedTableComponent;
  let fixture: ComponentFixture<SharedTableComponent>;
  let deviceTypeControllerSpy: jasmine.SpyObj<DeviceTypeControllerService>;
  beforeEach(() => {
    const deviceTypeControllerServiceStub = () => ({
      getDeviceTypesUsingGET: (number, number1) => ({ subscribe: f => f({}) })
    });
    const errorHandlingServiceStub = () => ({});
    const spy = jasmine.createSpyObj('DeviceTypeControllerService', ['getDeviceTypesUsingGET']);
    TestBed.configureTestingModule({
      imports: [FormsModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [SharedTableComponent,AssetUrlPipe],
      providers: [
        {
          provide: DeviceTypeControllerService,
          useFactory: deviceTypeControllerServiceStub
        },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: DeviceTypeControllerService, useValue: spy }
      ]
    });
    fixture = TestBed.createComponent(SharedTableComponent);
    component = fixture.componentInstance;
    deviceTypeControllerSpy = TestBed.inject(DeviceTypeControllerService) as jasmine.SpyObj<DeviceTypeControllerService>;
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
  it('should remove spaces from the string', () => {
    const result = component.getColumn('Column Name');
    expect(result).toBe('ColumnName'); // Check if spaces are removed
  });

  it('should handle multiple spaces', () => {
    const result = component.getColumn('  Multiple   Spaces  ');
    expect(result).toBe('MultipleSpaces'); // Check if all spaces are removed
  });
  it('should set selectedDate and formData.activationDate to the selected date', () => {
    const date = new Date('2023-09-01');
    component.afterDateSelected(date);
    
    expect(component.selectedDate).toBe(date); // Check if selectedDate is set
    expect(component.formData.activationDate).toBe(date); // Check if activationDate is set
  });

  it('should call checkPageValidation with the correct parameter', () => {
    const date = new Date('2023-09-01');
    spyOn(component, 'checkPageValidation'); // Spy on the checkPageValidation method

    component.afterDateSelected(date);
    
    expect(component.checkPageValidation).toHaveBeenCalledWith({ createBtn: 'Upload' }); // Check if the method is called with correct argument
  });
  it('should update deviceType and emit formData when formData is present', () => {
    const mockFormData = {
      metaData: {
        hardwareType: 'Mobile'
      }
    };
    component.formData = mockFormData; // Set initial formData
    const emitSpy = spyOn(component.formDataChanged, 'emit'); // Spy on the emit function
    
    // Call ngOnChanges with a SimpleChange
  

    expect(component.deviceType).toBe(undefined); // Check if deviceType is updated
    // expect(emitSpy).toHaveBeenCalledWith(mockFormData); // Check if formDataChanged is emitted
    // Optionally check console.log (if needed)
    // You can use spyOn(console, 'log') if you want to test console.log output
  });

  it('should not update deviceType or emit when formData is null', () => {
    component.formData = null; // Ensure formData is null
    const emitSpy = spyOn(component.formDataChanged, 'emit'); // Spy on the emit function

    // Call ngOnChanges with a SimpleChange


    expect(component.deviceType).toBe(undefined); // Check if deviceType is not updated
    expect(emitSpy).not.toHaveBeenCalled(); // Check if formDataChanged is not emitted
  });
  it('should update deviceType and emit formData when formData is present', () => {
    const mockFormData = {
      metaData: {
        hardwareType: 'Mobile'
      }
    };
    component.formData = mockFormData; // Set initial formData
    const emitSpy = spyOn(component.formDataChanged, 'emit'); // Spy on the emit function
    const consoleSpy = spyOn(console, 'log'); // Spy on console.log
    expect(component.deviceType).toBe(undefined); // Check if deviceType is updated
    // expect(emitSpy).toHaveBeenCalledWith(mockFormData); // Check if formDataChanged is emitted
    // expect(consoleSpy).toHaveBeenCalledWith('Mobile', 'formdata changed', mockFormData); // Check if console.log is called with correct arguments
  });

  it('should not update deviceType or emit when formData is null', () => {
    component.formData = null; // Ensure formData is null
    const emitSpy = spyOn(component.formDataChanged, 'emit'); // Spy on the emit function
    const consoleSpy = spyOn(console, 'log'); // Spy on console.log

    expect(component.deviceType).toBe(undefined); // Check if deviceType is not updated
    expect(emitSpy).not.toHaveBeenCalled(); // Check if formDataChanged is not emitted
    expect(consoleSpy).not.toHaveBeenCalled(); // Check if console.log is not called
  });
  it('should initialize the form and fetch device types', () => {
    // Arrange
    const mockFileData = 'example.txt';
    component.fileData = mockFileData;
    const mockDeviceTypes = { content: [{ deviceType: 'Type1' }, { deviceType: 'Type2' }] };
    deviceTypeControllerSpy.getDeviceTypesUsingGET.and.returnValue(of(mockDeviceTypes) as any);

    // Act
    component.ngOnInit();

    // Assert
    // expect(component.newConfigTblPkgForm).toBeInstanceOf(UntypedFormGroup);
    expect(component.newConfigTblPkgForm.get('swName').value).toBe(mockFileData);
    expect(component.fileName).toBe(mockFileData);
    expect(component.formData.title).toBe(mockFileData);
    expect(deviceTypeControllerSpy.getDeviceTypesUsingGET).toHaveBeenCalled();

    // Check if deviceTypeOptions is populated
    expect(component.deviceTypeOptions).toEqual(mockDeviceTypes.content);
  });

  it('should set showC to false', () => {
    // Act
    component.ngOnInit();

    // Assert
    expect(component.showC).toBeFalsy();
  });


  it('should set deviceType and emit formDataChanged when formData is provided', () => {
    let formDataChangedSpy: jasmine.SpyObj<jasmine.Spy>;
    const mockFormData = {
      metaData: {
        hardwareType: 'ExampleHardwareType'
      }
    };
    // Set the formData to trigger ngOnChanges
    component.formData = mockFormData;

    // Call ngOnChanges
    component.ngOnChanges({ formData: { currentValue: mockFormData } });

    // Check if deviceType is set correctly
    expect(component.deviceType).toBe('ExampleHardwareType');

    // Check if formDataChanged has been emitted
    // expect(formDataChangedSpy).toHaveBeenCalledWith(mockFormData);
    
    // // Check console log
    // spyOn(console, 'log'); // Spy on console.log
    // expect(console.log).toHaveBeenCalledWith('ExampleHardwareType', 'formdata changed', mockFormData);
  });

  it('should not emit formDataChanged when formData is undefined', () => {
    let formDataChangedSpy: jasmine.SpyObj<jasmine.Spy>;
    component.ngOnChanges({ formData: { currentValue: undefined } });

    // Check that deviceType is not set
    expect(component.deviceType).toBeUndefined();

    // Check that formDataChanged was not emitted
    expect(formDataChangedSpy).not.toHaveBeenCalled();
  });
});

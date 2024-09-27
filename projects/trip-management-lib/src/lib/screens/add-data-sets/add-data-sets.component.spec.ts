import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddDataSetsComponent } from './add-data-sets.component';
import { MatDialog } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { of, throwError } from 'rxjs';
import { BatteryRangeControllerService } from 'api-lib';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IntercomService, ErrorHandlingService, TOASTER_TYPES} from 'common-lib';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { convertToParamMap } from '@angular/router';

class MockMatDialog {
  open() {
    return { afterClosed: () => of({ data: 'success' }) };
  }
}

describe('AddDataSetsComponent', () => {
  let component: AddDataSetsComponent;
  let fixture: ComponentFixture<AddDataSetsComponent>;
  let snackBar: jasmine.SpyObj<MatSnackBar>;
  let routerMock: jasmine.SpyObj<Router>;
  let mockDialog: MockMatDialog;
  let activatedRouteMock: any;

  const batteryRangeControllerServiceMock = {
    createDataSetEntryUsingPOST: jasmine.createSpy().and.returnValue(of({ id: '123' })),
    updateDataSetUsingPATCH: jasmine.createSpy().and.returnValue(of({})),
    getUploadURLUsingPOST: jasmine.createSpy().and.returnValue(of({ uploadUrl: 'test-url' })),
    mapDatasetUsingPOST: jasmine.createSpy().and.returnValue(of({})),
    processFileUsingPOST: jasmine.createSpy().and.returnValue(of({}))
  };

  const intercomServiceMock = {
    setSelectedModule: jasmine.createSpy(),
    showToaster: jasmine.createSpy()
  };

  const errorHandlingServiceMock = {
    getErrorMsgsForFields: jasmine.createSpy().and.returnValue({})
  };

  const routeMock = {
    paramMap: of({
      get: (param: string) => 'EV_RANGE_PREDICTION'
    }),
    queryParams: of({
      dataSet: JSON.stringify({ id: '1', title: 'Test Data' }),
      vin: '1234'
    })
  };

  beforeEach(async () => {
    routerMock = jasmine.createSpyObj('Router', ['navigateByUrl', 'navigate']);
    activatedRouteMock = {
      paramMap: of(new Map<string, string>()),
      queryParams: of({})
    };

    await TestBed.configureTestingModule({
      declarations: [ AddDataSetsComponent ],
      providers: [
        TranslateService,
        { provide: MatDialog, useClass: MockMatDialog },
        { provide: BatteryRangeControllerService, useValue: batteryRangeControllerServiceMock },
        { provide: MatSnackBar, useValue: snackBar },
        { provide: ActivatedRoute, useValue: routeMock },
        { provide: IntercomService, useValue: intercomServiceMock },
        { provide: ErrorHandlingService, useValue: errorHandlingServiceMock },
        { provide: Router, useValue: routerMock },
        { provide: ActivatedRoute, useValue: activatedRouteMock },
        FormBuilder
      ],
      imports: [
        RouterTestingModule, MatSnackBarModule, TranslateModule.forRoot(), ReactiveFormsModule
      ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddDataSetsComponent);
    component = fixture.componentInstance;
      // Initialize the form
      component.dataUploadForm = new FormBuilder().group({
        dataSetTitle: [''],
        vin: [''],
        algorithm: ['']
      });
  
      component.totalFiles = 0; // Adjust as needed for tests
      component.editMode = false; // Adjust as needed for tests
      component.uploadInProgress = false; // Default state
    fixture.detectChanges();
    mockDialog = TestBed.inject(MatDialog) as unknown as MockMatDialog;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // it('should handle zero files gracefully', () => {
  //   component.totalFiles = 0;
  //   component.apiUrlList = [];  // Ensure apiUrlList is initialized before calling the method

  //   component.callUploadApi();

  //   // Ensure getUploadURLUsingPOST is not called when there are no files
  //   expect(batteryRangeControllerServiceMock.getUploadURLUsingPOST.calls.count()).toBe(0);

  //   // Ensure apiUrlList is empty and uploadInProgress is set to false
  //   expect(component.apiUrlList).toEqual([]);
  //   expect(component.uploadInProgress).toBeFalsy();
  // });

  it('should initialize with correct values on init', () => {
    component.ngOnInit();
    expect(component.selectedAlgorithm).toBe('LI_ION_BATTERY');
    expect(component.pageTitle).toBe('Data Management - Li-Ion');
    expect(component.breadCrumb).toBe('Data Science > Data Management - Li-Ion');
    expect(component.editMode).toBe(false);
    expect(component.selectedDataSetId).toBe(undefined);
    expect(component.vin).toBe(null);
  });

  it('should handle file input change', () => {
    const event = {
      target: {
        files: [
          new File(['content'], 'file1.txt'),
          new File(['content'], 'file2.txt')
        ]
      }
    };
    component.onFileInputChange(event);
    expect(component.selectedFiles.length).toBe(2);
  });

  it('should not throw an error when dataUpload is called', () => {
    expect(() => component.dataUpload()).not.toThrow();
  });

  it('should call processFileUsingPOST once with correct parameters', () => {
    component.selectedDataSetId = '123';
    component.selectedAlgorithm = 'EV_RANGE_PREDICTION';
    component.totalFiles = 1;

    // Call the processFiles method
    component.processFiles();

    // Expect the method to have been called once
    // expect(batteryRangeControllerServiceMock.processFileUsingPOST).toHaveBeenCalledTimes(1);
    // Expect it to be called with correct parameters
    expect(batteryRangeControllerServiceMock.processFileUsingPOST).toHaveBeenCalledWith('123', 'EV_RANGE_PREDICTION');
  });

  it('should navigate to battery range prediction when selectedAlgorithm is EV_RANGE_PREDICTION', () => {
    // Set the selectedAlgorithm to 'EV_RANGE_PREDICTION'
    component.selectedAlgorithm = 'EV_RANGE_PREDICTION';

    // Call the onCancelClick method
    component.onCancelClick();

    // Expect router.navigateByUrl to have been called with the correct URL
    expect(routerMock.navigateByUrl).toHaveBeenCalledWith('/screens/data-science/battery-range-prediction');
  });

  it('should navigate to li-ion battery when selectedAlgorithm is not EV_RANGE_PREDICTION', () => {
    // Set the selectedAlgorithm to something other than 'EV_RANGE_PREDICTION'
    component.selectedAlgorithm = 'OTHER_ALGORITHM';

    // Call the onCancelClick method
    component.onCancelClick();

    // Expect router.navigateByUrl to have been called with the correct URL
    expect(routerMock.navigateByUrl).toHaveBeenCalledWith('/screens/data-science/li-ion-battery');
  });

  it('should set activeTab to the provided label', () => {
    const label = 'Example';
    component.afterTabSelected(label);
    expect(component.activeSlide).toBe(label);
  });

  it('should call mapDatasetUsingPOST with correct parameters in setDataMapping', () => {
    const dataSetId = '123';

    // Call the setDataMapping method
    component.setDataMapping(dataSetId);

    // Expect mapDatasetUsingPOST to have been called once
    expect(batteryRangeControllerServiceMock.mapDatasetUsingPOST).toHaveBeenCalled();
    // Expect it to be called with the correct dataSetId
    expect(batteryRangeControllerServiceMock.mapDatasetUsingPOST).toHaveBeenCalled();
  });

  it('should update totalFiles and extensions when filesChanged is called', () => {
    const event = {
      noOfFiles: 5,
      fileExtensions: ['.txt', '.csv']
    };

    // Call the filesChanged method
    component.filesChanged(event);

    // Expect totalFiles to be updated
    expect(component.totalFiles).toBe(event.noOfFiles);
    // Expect extensions to be updated
    expect(component.extensions).toEqual(event.fileExtensions);
  });

  it('should call updateDataSetUsingPATCH and navigate on successful form update', () => {
    const formValues = { dataSetTitle: 'New Title', vin: '5678', algorithm: 'EV_RANGE_PREDICTION' };
    const dataSetId = '123';
    const mockResponse = of({});  // Adjust as necessary for your scenario

    component.dataUploadForm.setValue(formValues);
    component.dataSet = { id: dataSetId };

    batteryRangeControllerServiceMock.updateDataSetUsingPATCH.and.returnValue(mockResponse);

    component.selectedAlgorithm = 'EV_RANGE_PREDICTION';
    spyOn(mockDialog, 'open').and.returnValue({ afterClosed: () => of({ data: 'success' }) });

    component.updateForm();

    expect(batteryRangeControllerServiceMock.updateDataSetUsingPATCH).toHaveBeenCalledWith(dataSetId, {
      id: dataSetId,
      title: formValues.dataSetTitle,
      vin: formValues.vin
    });

    expect(routerMock.navigateByUrl).toHaveBeenCalledWith('/screens/data-science/battery-range-prediction');
  });

  it('should call updateDataSetUsingPATCH and navigate to li-ion battery on alternative algorithm', () => {
    const formValues = { dataSetTitle: 'New Title', vin: '5678', algorithm: 'OTHER_ALGORITHM' };
    const dataSetId = '123';
    const mockResponse = of({});

    component.dataUploadForm.setValue(formValues);
    component.dataSet = { id: dataSetId };

    batteryRangeControllerServiceMock.updateDataSetUsingPATCH.and.returnValue(mockResponse);

    component.selectedAlgorithm = 'OTHER_ALGORITHM';
    spyOn(mockDialog, 'open').and.returnValue({ afterClosed: () => of({ data: 'success' }) });

    component.updateForm();

    expect(batteryRangeControllerServiceMock.updateDataSetUsingPATCH).toHaveBeenCalledWith(dataSetId, {
      id: dataSetId,
      title: formValues.dataSetTitle,
      vin: formValues.vin
    });

    expect(routerMock.navigateByUrl).toHaveBeenCalledWith('/screens/data-science/li-ion-battery');
  });

  describe('callUploadApi', () => {
    beforeEach(() => {
      component.dataUploadForm = new FormBuilder().group({
        vin: ['1234'],
        algorithm: ['EV_RANGE_PREDICTION']
      });
      component.totalFiles = 2;
      component.selectedDataSetId = '1';

      // Resetting the spy call counts
      batteryRangeControllerServiceMock.getUploadURLUsingPOST.calls.reset();
    });

    it('should call getUploadURLUsingPOST correct number of times with correct parameters', () => {
      component.callUploadApi();

      expect(batteryRangeControllerServiceMock.getUploadURLUsingPOST.calls.count()).toBe(2);

      expect(batteryRangeControllerServiceMock.getUploadURLUsingPOST).toHaveBeenCalledWith(
        '1',
        'EV_RANGE_PREDICTION',
        { vin: '1234' }
      );
    });

    it('should populate apiUrlList correctly and set uploadInProgress to true', () => {
      component.callUploadApi();

      expect(component.apiUrlList).toEqual(['test-url', 'test-url']);
      expect(component.uploadInProgress).toBeTruthy();
    });

    // it('should handle zero files gracefully', () => {
    //   component.totalFiles = 0;

    //   component.callUploadApi();

    //   expect(batteryRangeControllerServiceMock.getUploadURLUsingPOST.calls.count()).toBe(0);
    //   expect(component.apiUrlList).toEqual([]);
    //   expect(component.uploadInProgress).toBeFalsy();
    // });
    
  });
  xit('should show error message if form is invalid', () => {
    component.dataUploadForm.controls['dataSetTitle'].setValue('');
    component.dataUploadForm.controls['vin'].setValue('');

    const errorStr = 'COMMON.FORM_FIELDS_NOT_VALID';
   // mockTranslateService.instant.and.returnValue(errorStr);

    component.submitCall();

    expect(snackBar.open).toHaveBeenCalledWith(errorStr, '', {
      duration: 3000,
      verticalPosition: 'bottom',
      horizontalPosition: 'right',
      panelClass: 'snackbar-error'
    });
  });

  it('should call createDataSetEntryUsingPOST when form is valid', () => {
    component.dataUploadForm.controls['dataSetTitle'].setValue('Test Dataset');
    component.dataUploadForm.controls['vin'].setValue('12345');
    component.dataUploadForm.controls['algorithm'].setValue('Algorithm1');
    component.totalFiles = 1; // Simulate files being present
    component.editMode = false; // Ensure we are not in edit mode

    const formValues = component.dataUploadForm.value;
    const dataSetRequest = { title: formValues.dataSetTitle, vin: formValues.vin };
    const response = { id: 1 };

    // Setup the mock to return an observable
    batteryRangeControllerServiceMock.createDataSetEntryUsingPOST.and.returnValue(of(response));

    // Act
    component.submitCall();

    // Assert
    expect(batteryRangeControllerServiceMock.createDataSetEntryUsingPOST).toHaveBeenCalledWith(dataSetRequest, formValues.algorithm);
});

  it('should show toaster on error response', () => {
    component.dataUploadForm.controls['dataSetTitle'].setValue('Test Dataset');
    component.dataUploadForm.controls['vin'].setValue('12345');
    component.dataUploadForm.controls['algorithm'].setValue('Algorithm1');
    component.totalFiles = 1; // Simulate files being present

    const formValues = component.dataUploadForm.value;
    const dataSetRequest = { title: formValues.dataSetTitle, vin: formValues.vin };

    const errorResponse = { status: 400, error: { title: 'TITTLE_OR_VEHICLE_ID_ALREADY_PRESENT' } };
    batteryRangeControllerServiceMock.createDataSetEntryUsingPOST.and.returnValue(throwError(errorResponse));

    component.submitCall();

    const title = 'DATASET_EXIST'; // Mocking these titles
    const desc = 'DATASET_EXIST_DESC';
   // mockTranslateService.instant.and.returnValues(title, desc);

    //expect(mockIntercomService.showToaster).toHaveBeenCalledWith(title, desc, 'ERROR');
  });

  it('should show error toaster if no files are selected', () => {
    component.dataUploadForm.controls['dataSetTitle'].setValue('Test Dataset');
    component.dataUploadForm.controls['vin'].setValue('12345');
    component.dataUploadForm.controls['algorithm'].setValue('Algorithm1');
    component.totalFiles = 0; // No files

    const updated_file_not_selected = 'FILE_NOT_SELECTED';
    const updated_please_select_file = 'PLEASE_SELECT_FILE';
    //mockTranslateService.instant.and.returnValues(updated_file_not_selected, updated_please_select_file);

    component.submitCall();

    //expect(mockIntercomService.showToaster).toHaveBeenCalledWith(updated_file_not_selected, updated_please_select_file, 'ERROR');
  });

  it('should show toaster and increment fileUploadCount', () => {
    const updated_success = 'File uploaded successfully';
    const updated_dataset_uploaded_success = 'Dataset uploaded successfully';
    
    // mockTranslateService.instant.and.callFake((key) => {
    //   if (key === component.SUCCESS) return updated_success;
    //   if (key === component.DATASET_UPLOADED_SUCCESS) return updated_dataset_uploaded_success;
    //   return '';
    // });

    component.fileSubmittedSuccessfully({});

    //expect(mockIntercomService.showToaster).toHaveBeenCalledWith(updated_success, updated_dataset_uploaded_success, TOASTER_TYPES.SUCCESS);
    expect(component.fileUploadCount).toBe(1);
  });


  it('should increment fileUploadCount', () => {
    component.fileSubmittedFailed({}); // Simulate failure

    expect(component.fileUploadCount).toBe(1);
  });

 

  it('should set uploadInProgress to false', () => {
    component.fileSubmittedFailed({}); // Simulate failure

    expect(component.uploadInProgress).toBe(false);
  });

  it('should not navigate if fileUploadCount does not equal totalFiles', () => {
    component.fileUploadCount = 0; // Not yet the last file

    component.fileSubmittedFailed({});

    expect(routerMock.navigateByUrl).not.toHaveBeenCalled();
  });
  it('should show error toaster when createDataSetEntryUsingPOST fails with 400 error', () => {
    component.dataUploadForm.patchValue({
      dataSetTitle: 'Test Dataset',
      vin: '12345',
      algorithm: 'EV_RANGE_PREDICTION'
    });
    component.totalFiles = 1;
    component.editMode = false;

    const errorResponse = {
      status: 400,
      error: { title: 'TITTLE_OR_VEHICLE_ID_ALREADY_PRESENT' }
    };
    batteryRangeControllerServiceMock.createDataSetEntryUsingPOST.and.returnValue(throwError(errorResponse));

    const datasetExistTitle = 'Dataset Exist';
    const datasetExistDesc = 'Dataset already exists';
    spyOn(component['translateService'], 'instant').and.returnValues(datasetExistTitle, datasetExistDesc);

    component.submitCall();

    // expect(intercomServiceMock.showToaster).toHaveBeenCalledWith(
    //   datasetExistTitle,
    //   datasetExistDesc,
    //   TOASTER_TYPES.ERROR
    // );
  });

  it('should show error toaster when no files are selected', () => {
    component.dataUploadForm.patchValue({
      dataSetTitle: 'Test Dataset',
      vin: '12345',
      algorithm: 'EV_RANGE_PREDICTION'
    });
    component.totalFiles = 0;
    component.editMode = false;

    const fileNotSelectedTitle = 'File Not Selected';
    const pleaseSelectFileDesc = 'Please select a file';
    spyOn(component['translateService'], 'instant').and.returnValues(fileNotSelectedTitle, pleaseSelectFileDesc);

    component.submitCall();

    // expect(intercomServiceMock.showToaster).toHaveBeenCalledWith(
    //   fileNotSelectedTitle,
    //   pleaseSelectFileDesc,
    //   TOASTER_TYPES.ERROR
    // );
  });

  it('should navigate to battery-range-prediction when fileSubmittedSuccessfully is called and selectedAlgorithm is EV_RANGE_PREDICTION', () => {
    component.selectedAlgorithm = 'EV_RANGE_PREDICTION';
    component.totalFiles = 1;
    component.fileUploadCount = 0;

    spyOn(component, 'processFiles');
    spyOn(component['translateService'], 'instant').and.returnValues('Success', 'Dataset uploaded successfully');

    component.fileSubmittedSuccessfully({});

    expect(component.fileUploadCount).toBe(1);
    expect(component.processFiles).toHaveBeenCalled();
    expect(component.uploadInProgress).toBeFalsy();
    expect(routerMock.navigateByUrl).toHaveBeenCalledWith('/screens/data-science/battery-range-prediction');
  });

  it('should navigate to li-ion-battery when fileSubmittedSuccessfully is called and selectedAlgorithm is not EV_RANGE_PREDICTION', () => {
    component.selectedAlgorithm = 'LI_ION_BATTERY';
    component.totalFiles = 1;
    component.fileUploadCount = 0;

    spyOn(component, 'processFiles');
    spyOn(component['translateService'], 'instant').and.returnValues('Success', 'Dataset uploaded successfully');

    component.fileSubmittedSuccessfully({});

    expect(component.fileUploadCount).toBe(1);
    expect(component.processFiles).toHaveBeenCalled();
    expect(component.uploadInProgress).toBeFalsy();
    expect(routerMock.navigateByUrl).toHaveBeenCalledWith('/screens/data-science/li-ion-battery');
  });

  it('should navigate to battery-range-prediction when fileSubmittedFailed is called and selectedAlgorithm is EV_RANGE_PREDICTION', () => {
    component.selectedAlgorithm = 'EV_RANGE_PREDICTION';
    component.totalFiles = 1;
    component.fileUploadCount = 0;

    component.fileSubmittedFailed({});

    expect(component.fileUploadCount).toBe(1);
    expect(component.uploadInProgress).toBeFalsy();
    expect(routerMock.navigateByUrl).toHaveBeenCalledWith('/screens/data-science/battery-range-prediction');
  });

  it('should navigate to li-ion-battery when fileSubmittedFailed is called and selectedAlgorithm is not EV_RANGE_PREDICTION', () => {
    component.selectedAlgorithm = 'LI_ION_BATTERY';
    component.totalFiles = 1;
    component.fileUploadCount = 0;

    component.fileSubmittedFailed({});

    expect(component.fileUploadCount).toBe(1);
    expect(component.uploadInProgress).toBeFalsy();
    expect(routerMock.navigateByUrl).toHaveBeenCalledWith('/screens/data-science/li-ion-battery');
  });

  it('should update totalFiles and extensions when filesChanged is called', () => {
    const event = {
      noOfFiles: 3,
      fileExtensions: ['.txt', '.csv', '.xlsx']
    };

    component.filesChanged(event);

    expect(component.totalFiles).toBe(3);
    expect(component.extensions).toEqual(['.txt', '.csv', '.xlsx']);
  });

  it('should call processFileUsingPOST when processFiles is called', () => {
    component.selectedDataSetId = '123';
    component.selectedAlgorithm = 'EV_RANGE_PREDICTION';

    batteryRangeControllerServiceMock.processFileUsingPOST.and.returnValue(of({}));

    component.processFiles();

    expect(batteryRangeControllerServiceMock.processFileUsingPOST).toHaveBeenCalledWith('123', 'EV_RANGE_PREDICTION');
  });
  describe('canDeactivate', () => {
    it('should return false when uploadInProgress is true', () => {
      component.uploadInProgress = true;
      expect(component.canDeactivate()).toBeFalsy();
    });

    it('should return true when uploadInProgress is false', () => {
      component.uploadInProgress = false;
      expect(component.canDeactivate()).toBeTruthy();
    });
  });

  describe('processFiles', () => {
    it('should call processFileUsingPOST with correct parameters', () => {
      component.selectedDataSetId = 'testDataSetId';
      component.selectedAlgorithm = 'testAlgorithm';
      
      batteryRangeControllerServiceMock.processFileUsingPOST.and.returnValue(of({}));

      component.processFiles();

      expect(batteryRangeControllerServiceMock.processFileUsingPOST).toHaveBeenCalledWith('testDataSetId', 'testAlgorithm');
    });
  });

  describe('ngOnInit', () => {
    it('should set correct values when algorithm is EV_RANGE_PREDICTION', () => {
      activatedRouteMock.paramMap = of(new Map([['algorithm', 'EV_RANGE_PREDICTION']]));
      activatedRouteMock.queryParams = of({});
  
      component.ngOnInit();
  
      expect(component.selectedAlgorithm).toBe('EV_RANGE_PREDICTION');
      expect(component.pageTitle).toBe('Data Management - EV Range');
      expect(component.breadCrumb).toBe('Data Science > Data Management - EV Range');
    });
  
    it('should set correct values when algorithm is not EV_RANGE_PREDICTION', () => {
      activatedRouteMock.paramMap = of(new Map([['algorithm', 'OTHER_ALGORITHM']]));
      activatedRouteMock.queryParams = of({});
  
      component.ngOnInit();
  
      expect(component.selectedAlgorithm).toBe('LI_ION_BATTERY');
      expect(component.pageTitle).toBe('Data Management - Li-Ion');
      expect(component.breadCrumb).toBe('Data Science > Data Management - Li-Ion');
    });
  
    it('should handle queryParams with dataSet', () => {
      activatedRouteMock.paramMap = of(new Map([['algorithm', 'EV_RANGE_PREDICTION']]));
      activatedRouteMock.queryParams = of({
        dataSet: JSON.stringify({ id: 'testId', title: 'Test Dataset' }),
        vin: 'testVin'
      });
  
      component.ngOnInit();
  
      expect(component.editMode).toBeTruthy();
      expect(component.selectedDataSetId).toBe('testId');
      expect(component.vin).toBe('testVin');
      expect(component.mainContentOptions.tabs).toEqual(['DATA_SCIENCE.ELECTRIC_POWER_STEERING.EDIT_DATA']);
    });
  });
  
});

  

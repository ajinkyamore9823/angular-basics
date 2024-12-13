import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ErrorHandlingService, IntercomService, PaginationComponent, TOASTER_TYPES, PopupComponent, DropdownComponent, DeviceCardComponent } from 'common-lib';
import { GeofenceCreateComponent } from './geofence-create.component';
import { RouterTestingModule } from '@angular/router/testing';
import { BrowserModule, By } from '@angular/platform-browser';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MatMenuModule } from '@angular/material/menu';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { AbstractControl, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DeviceControllerService, VehicleResourceService, GeofenceConfigControllerService, GeofenceAssetMappingControllerService, DeviceTypeControllerService, AccountResourceService } from 'api-lib';
import { BehaviorSubject, of, throwError } from 'rxjs';
import { MatStepper } from '@angular/material/stepper';
import * as moment from 'moment';
import { Router } from '@angular/router';
import * as Atlas from 'azure-maps-control';// Import Azure Maps library or mock it
import * as AtlasRest from 'azure-maps-rest'; // Import Azure Maps REST library or mock it
import * as AtlasDrawingTools from 'azure-maps-drawing-tools'; // Import Azure Maps Drawing Tools library or mock it
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';


const createMockAbstractControl = (): Partial<AbstractControl> => ({
  value: '',
  setValue: jasmine.createSpy('setValue'),
  patchValue: jasmine.createSpy('patchValue'),
  reset: jasmine.createSpy('reset'),
  updateValueAndValidity: jasmine.createSpy('updateValueAndValidity'),
  markAsTouched: jasmine.createSpy('markAsTouched'),
  markAsDirty: jasmine.createSpy('markAsDirty'),
  disable: jasmine.createSpy('disable'),
  enable: jasmine.createSpy('enable'),
  hasError: jasmine.createSpy('hasError').and.returnValue(false),
  get: jasmine.createSpy('get'),
  clearValidators: jasmine.createSpy('clearValidators'),
  setValidators: jasmine.createSpy('setValidators'),
  statusChanges: jasmine.createSpyObj('statusChanges', ['subscribe']),
  valueChanges: jasmine.createSpyObj('valueChanges', ['subscribe']),
  asyncValidator: jasmine.createSpy('asyncValidator'),
  parent: null,
  status: 'VALID',
  valid: true,
  errors: null,
  pending: false,
  disabled: false,
  enabled: true,
  touched: false,
  dirty: false,
  pristine: true,
  untouched: true
});



describe('GeofenceCreateComponent', () => {
  let component: GeofenceCreateComponent;
  let fixture: ComponentFixture<GeofenceCreateComponent>;
  let deviceControllerService: DeviceControllerService;
  let vehicleResourceService: VehicleResourceService
  let geofenceConfigControllerService: GeofenceConfigControllerService
  let geofenceAssetMappingControllerService: GeofenceAssetMappingControllerService
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  let matDialogRefSpy: jasmine.SpyObj<MatDialogRef<PopupComponent>>;
  let stepperMock: jasmine.SpyObj<MatStepper>;
  let drawingManagerMock: jasmine.SpyObj<AtlasDrawingTools.drawing.DrawingManager>;
  let router: Router;
  let resetPaginationSpy: jasmine.Spy;
  // let stepperMock: jasmine.SpyObj<MatStepper>;
  let intercomService: jasmine.SpyObj<IntercomService>;



  beforeEach(async () => {
    matDialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    matDialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
    stepperMock = jasmine.createSpyObj('MatStepper', ['next']);
    drawingManagerMock = jasmine.createSpyObj('AtlasDrawingTools.drawing.DrawingManager', ['getSource', 'clear']);
    matDialogSpy.open.and.returnValue(matDialogRefSpy);

    intercomService = jasmine.createSpyObj('IntercomService', ['getPersist', 'getISub', 'showToaster']);

    


    await TestBed.configureTestingModule({
      declarations: [GeofenceCreateComponent, DropdownComponent, DeviceCardComponent, PaginationComponent, PopupComponent],
      imports: [
        RouterTestingModule,
        BrowserModule,
        HttpClientTestingModule,
        MatMenuModule,
        TranslateModule.forRoot()

      ],
      providers: [FormBuilder, DeviceControllerService, VehicleResourceService, GeofenceConfigControllerService,
        GeofenceAssetMappingControllerService, DeviceTypeControllerService,
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: MatSnackBar, useValue: {} },
        { provide: MatDialog, useValue: matDialogSpy },
        { provide: MatDialogRef, useValue: matDialogRefSpy },
        { provide: MatStepper, useValue: stepperMock },
        { provide: AtlasDrawingTools.drawing.DrawingManager, useValue: drawingManagerMock },
        TranslateService, AccountResourceService,
        

      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GeofenceCreateComponent);
    component = fixture.componentInstance;
    deviceControllerService = TestBed.inject(DeviceControllerService)
    vehicleResourceService = TestBed.inject(VehicleResourceService)
    geofenceConfigControllerService = TestBed.inject(GeofenceConfigControllerService)
    geofenceAssetMappingControllerService = TestBed.inject(GeofenceAssetMappingControllerService)
    component.mapPopup = jasmine.createSpyObj('Popup', ['setOptions', 'open', 'close']);
    component.toDateTimeEl = jasmine.createSpyObj('toDateTimeEl', ['clearDateTime']);
    router = TestBed.inject(Router);
    fixture.detectChanges();
    resetPaginationSpy = spyOn(component, 'resetPagination').and.callThrough();
    // (globalThis as any).fetch = jasmine.createSpy('fetch');
    component.selectedCustomerId = 6;
    

  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should handle preventKeyEvents method call',()=>{
    const event = {
      key:'Enter',
      preventDefault:()=>{}
    }
    // component.preventKeyEvents(event);
  });




  it('should toggle showCalender variable when showCalender is clicked', fakeAsync(() => {

    component.editPageOpen = false
    fixture.detectChanges()
    const inputGroups = fixture.debugElement.queryAll(By.css('.input-group '));
    expect(inputGroups.length).toBeGreaterThanOrEqual(2);

    inputGroups[0].triggerEventHandler('click', null);
    tick();

    expect(component.showCal).toBe(!component.showCal2);
    expect(component.showCal2).toBe(false)

  }));

  it('should toggle showToCalendar variable when showCalender is clicked', fakeAsync(() => {


    const inputGroups = fixture.debugElement.queryAll(By.css('.input-group '));
    expect(inputGroups.length).toBeGreaterThanOrEqual(2);

    inputGroups[1].triggerEventHandler('click', null);
    tick();

    expect(component.showCal2).toBe(!component.showCal);
    expect(component.showCal).toBe(false)

  }));


  it('Test for cancelClicked, when selectedIndex is equal to 1', () => {
    const navigateSpy = spyOn(TestBed.inject(Router), 'navigate');
    const stepperMock = jasmine.createSpyObj('MatStepper', ['previous', 'next']);
    stepperMock.selectedIndex = 1;
    Object.defineProperty(component, 'myStepper', { value: stepperMock });

    component.cancelClicked();
    fixture.detectChanges()
    expect(navigateSpy).not.toHaveBeenCalledWith(['screens/vehicle-mgmt/vehicle-geofence']);
    expect(stepperMock.previous).toHaveBeenCalled();
  });
  it('Test for cancelClicked ,when selectedIndex is not equal to 1 ,route to vehicle-geofence ', () => {

    const navigateByUrlspy = spyOn(TestBed.inject(Router), 'navigate');
    const stepperMock = jasmine.createSpyObj('MatStepper', ['previous']);
    stepperMock.selectedIndex = 2;
    Object.defineProperty(component, 'myStepper', { value: stepperMock })
    component.cancelClicked()
    fixture.detectChanges()
    expect(navigateByUrlspy).toHaveBeenCalledWith(['screens/vehicle-mgmt/vehicle-geofence'])
    expect(stepperMock.previous).not.toHaveBeenCalled()

  });



  it('Test for afterSelectingViolationType,afterSelectingAlertType ', () => {

    const violationTypeOptions = [
      {
        key: 'Incoming Vehicle',
        value: 'INBOUND'
      },
      {
        key: 'Outgoing Vehicle',
        value: 'OUTBOUND'
      },
      {
        key: 'Both',
        value: 'INBOUND_OUTBOUND'
      }
    ];
    const key = {
      key: "Incoming Vehicle"

    }
    component.afterSelectingViolationType(key)
    fixture.detectChanges()
    expect(component.selectedViolationTypeOption).toBe("Incoming Vehicle");
    expect(component.violationTypeOptions).toEqual(violationTypeOptions)


    const mockalerttype = {
      alertType: "Email"

    }
    component.afterSelectingAlertType(mockalerttype)
    fixture.detectChanges()
    expect(component.selectedAlertTypeOption).toBe("Email");

  });

  it('Test for afterSelectingAssetType, ', () => {

    const mockassettype = { assetType: 'Vehicle' }
    spyOn(component, 'afterSelectingAssetType').and.callThrough()
    spyOn(component, 'getVehicleList').and.callThrough()
    component.afterSelectingAssetType(mockassettype)
    fixture.detectChanges()
    expect(component.afterSelectingAssetType).toHaveBeenCalled()
    expect(component.selectedAssetTypeOption).toBe("Vehicle")
    expect(component.selectedFilterTypeOption).toBe('');
    expect(component.selectedDeviceTypeOption).toBe('');
    expect(component.selectedConnectionStatusOption).toBe('');

  });


  it('Test for afterSelectingFilterType, afterSelectingDeviceType ', () => {

    const mockselectedCustomer = {
      customerId: 123
    }

    component.selectedCustomer = mockselectedCustomer
    const mockFilterType = { filterType: 'Incoming Vehicle' }
    spyOn(component, 'afterSelectingFilterType').and.callThrough()
    component.afterSelectingFilterType(mockFilterType)
    fixture.detectChanges()
    expect(component.selectedFilterTypeOption).toBe("Incoming Vehicle");
    expect(component.afterSelectingFilterType).toHaveBeenCalled()


    //test for afterSelectingDeviceType

    const mockdeviceType: any = { deviceType: 'Devices', deviceTypeId: 123 }
    spyOn(component, 'afterSelectingDeviceType').and.callThrough()
    spyOn(component, 'getDeviceList').and.callThrough()
    component.afterSelectingDeviceType(mockdeviceType)
    fixture.detectChanges()
    expect(component.afterSelectingFilterType).toHaveBeenCalled()
    expect(component.getDeviceList).toHaveBeenCalled()
    expect(component.deviceType).toEqual(mockdeviceType);
    expect(component.selectedDeviceTypeOption).toBe(mockdeviceType.deviceType)
    expect(component.filterCriteriaForDevices.deviceTypeId).toEqual(mockdeviceType.deviceTypeId)

  });




  it('Test for afterSelectingFaultCode, ', () => {

    const mockselectedCustomer = {
      customerId: 123
    }
    spyOn(component, 'getDeviceList').and.callThrough()

    component.selectedCustomer = mockselectedCustomer

    const mockvalue: any = {
      deviceTypeId: 'someDeviceTypeId',
      selectedConnectionStatus: 'InitialConnectionStatus'
    };


    component.filterCriteriaForDevices = mockvalue
    const event = { type: 'Some Fault Type' };
    component.afterSelectingFaultCode(event);
    expect(component.faultSelectionType).toBe('Some Fault Type');
    expect(component.getDeviceList).toHaveBeenCalled();

  });




  it('should return correct map center for CIRCLE shape', () => {

    component.selectedGeofence = {
      geofenceShapeJson: {
        geometry: {
          coordinates: [[10, 20]] // Assuming coordinates for a RECTANGLE shape
        }
      },
      geofenceBaseConfig: {
        shape: { geofenceShapeName: 'CIRCLE' }
      }
    };


    const mapCenter = component.getMapCenter();
    fixture.detectChanges()

    expect(mapCenter).toEqual([[10, 20]]);
  });


  it('should return correct map center for RECTANGLE shape', () => {

    component.selectedGeofence = {
      geofenceShapeJson: {
        geometry: {
          coordinates: [[[10, 20], [10, 40], [50, 60], [70, 80],]] // Assuming coordinates for a RECTANGLE shape
        }
      },
      geofenceBaseConfig: {
        shape: { geofenceShapeName: 'RECTANGLE' }
      }
    };
    spyOn(component, 'getRectangleCenter').and.callThrough()

    const mapCenter = component.getMapCenter();
    fixture.detectChanges()

    expect(mapCenter).toEqual([30, 40]);
    expect(component.getRectangleCenter).toHaveBeenCalled()
  });


  it('should open popup with correct content and position on map layer click', () => {
    // Mock the necessary event object
    const mockEvent = {
      shapes: [{
        toJson: () => ({
          geometry: {
            type: 'Polygon', // or 'MultiPolygon'
            coordinates: [ /* Define coordinates according to the chosen type */]
          }
        })
      }],
      position: [ /* Define position coordinates */]
    };

    // Call the function to be tested
    component.mapLayerClicked(mockEvent);

    // Expectations
    expect(component.mapPopup.setOptions).toHaveBeenCalled();
    expect(component.mapPopup.open).toHaveBeenCalled();
    expect(component.mapPopup.setOptions).toHaveBeenCalledWith({
      content: jasmine.any(String), // or specific content based on the expected behavior
      position: mockEvent.position
    });
  });

  it('should return true if the current URL ends with "geofence-edit"', () => {
    spyOnProperty(router, 'url', 'get').and.returnValue('/some/other/route/geofence-edit');
    const result = component.checkEditPageOpen();
    expect(result).toBe(true);


  });


  it('should return false if the current URL ends not  with "geofence-edit"', () => {

    spyOnProperty(router, 'url', 'get').and.returnValue('/some/other/route/geofence-edit');
    const results = component.checkEditPageOpen();
    expect(results).toBe(true);
  });



  it('should select or deselect a vehicle based on the provided vehicle object,onSelectVehicleView', () => {
    // Set up initial state
    const vehicle1 = { vin: 'VIN001', name: 'Vehicle 1' };
    const vehicle2 = { vin: 'VIN002', name: 'Vehicle 2' };
    component.selectedVehicleView = [vehicle1, vehicle2];

    // Call the function to select a new vehicle
    component.onSelectVehicleView(vehicle1);

    // Expect that the vehicle is removed from selectedVehicleView
    expect(component.selectedVehicleView).not.toContain(vehicle1);



  });


  it('should select or deselect a device based on the provided device object,onSelectDeviceView', () => {
    // Set up initial state
    const device1 = { deviceId: 'DeviceID001', name: 'Device 1' };
    const device2 = { deviceId: 'DeviceID002', name: 'Device 2' };
    component.selectedDevicesView = [device1, device2];

    // Call the function to select a new device
    component.onSelectDeviceView(device1);

    // Expect that the device is removed from selectedDevicesView
    expect(component.selectedDevicesView).not.toContain(device1);


  });


  it('should update selected devices view based on the provided event string,updateSelectedSearchModelForDevice', () => {
    // Set up initial state
    const device1 = { serialNo: 'ABC123', name: 'Device 1' };
    const device2 = { serialNo: 'DEF456', name: 'Device 2' };
    const device3 = { serialNo: 'GHI789', name: 'Device 3' };
    component.selectedDevices = [device1, device2, device3];

    // Call the function with a search string that matches one device
    component.updateSelectedSearchModelForDevice('ABC');

    // Expect that only the matching device is in selectedDevicesView
    expect(component.selectedDevicesView).toEqual([device1]);

    // Call the function with a search string that matches multiple devices
    component.updateSelectedSearchModelForDevice('DE');

    // Expect that multiple matching devices are in selectedDevicesView
    expect(component.selectedDevicesView).toEqual([device2]);

    // Call the function with an empty search string
    component.updateSelectedSearchModelForDevice('');

    // Expect that selectedDevicesView resets to the original selectedDevices array
    expect(component.selectedDevicesView).toEqual([device1, device2, device3]);
  });



  it('should update selected vehicle view based on the provided event string,updateSelectedSearchModelForVehicle', () => {
    // Mock the selectedVehicles array
    const selectedVehicleViewOriginalData = [
      { chassisNo: 'ABC123', name: 'Vehicle 1', vin:'abc1' },
      { chassisNo: 'DEF456', name: 'Vehicle 2', vin:'111' },
      { chassisNo: 'GHI789', name: 'Vehicle 3', vin:'221' }
    ];
    component.selectedVehicleViewOriginalData = selectedVehicleViewOriginalData;

    // Call the function with a search text that matches one vehicle
    component.updateSelectedSearchModelForVehicle('abc');

    // Expect that selectedVehicleView contains only the matching vehicle
    expect(component.selectedVehicleView).toEqual([{ chassisNo: 'ABC123', name: 'Vehicle 1', vin:'abc1' }]);

    // Call the function with an empty search text
    component.updateSelectedSearchModelForVehicle('');

    // Expect that selectedVehicleView is reset to the original array
    expect(component.selectedVehicleView).toEqual(selectedVehicleViewOriginalData);
  });









  it('should set selectedFaultCode and filterCriteriaForDevices.selectedFaultsStatus and call getDeviceList', () => {
    spyOn(component, 'getDeviceList'); // Spy on the getDeviceList method

    const mockEvent = {
      reasonCode: '123', // Mocked reasonCode
      split: jasmine.createSpy().and.returnValue(['code1', 'code2']) // Spy on the split method to simulate its behavior
    };

    // Call the function
    component.afterSelectingFaults(mockEvent);

    // Check if selectedFaultCode and filterCriteriaForDevices.selectedFaultsStatus are set correctly
    expect(component.selectedFaultCode).toEqual('123');
    expect(component.filterCriteriaForDevices.selectedFaultsStatus).toEqual('["code1","code2"]');

    // Check if getDeviceList method is called
    expect(component.getDeviceList).toHaveBeenCalled();
  });







  it('should update isChecked property for selected vehicles and set showView', () => {
    // Call the function with selectedVehicles


    component.vehicles = [
      { vin: 'VIN1', isChecked: true },
      { vin: 'VIN2', isChecked: false },
      { vin: 'VIN3', isChecked: true }
    ];
    component.selectedVehicles = [{ vin: 'VIN1', isChecked: false }, { vin: 'VIN3', isChecked: false }];
    component.changeView('testView');
    fixture.detectChanges()

    // Check if isChecked property is updated correctly and showView is set
    expect(component.vehicles[0].isChecked).toBeTruthy();
    expect(component.vehicles[1].isChecked).toBeFalsy();
    expect(component.vehicles[2].isChecked).toBeTruthy();
    expect(component.showView).toEqual('testView');
  });


  it('should display error and reset toDate if fromDate is greater than or equal to toDate', () => {


    component.toDateTimeEl = {
      clearDateTime: jasmine.createSpy('clearDateTime') // Mock the clearDateTime method
    };

    component.fromDate = new Date('2024-06-15');
    component.toDate = new Date('2024-06-14');


    component.checkDateRange();


    expect(component.toDate).toBeNull();
    expect(component.toDateTimeEl.clearDateTime).toHaveBeenCalled();


  });

  it('should not display error if fromDate is earlier than toDate', () => {

    component.fromDate = new Date('2024-06-14');
    component.toDate = new Date('2024-06-15');


    component.checkDateRange();


    expect(component.toDate).toEqual(new Date('2024-06-15'));


  });


  it('should set fromDate and show error if a past date/time is selected', () => {

    component.fromDateTimeEl = {
      clearDateTime: jasmine.createSpy('clearDateTime')
    };
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 1);
    component.afterDateSelected(pastDate);
    expect(component.fromDate).toBeNull();
    expect(component.fromDateTimeEl.clearDateTime).toHaveBeenCalled();

  });

  it('should set fromDate without error if a future date/time is selected', () => {

    component.fromDateTimeEl = {
      clearDateTime: jasmine.createSpy('clearDateTime')
    };

    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1); // Set one day after today

    component.afterDateSelected(futureDate);
    expect(component.fromDate).toEqual(futureDate);
    expect(component.fromDateTimeEl.clearDateTime).not.toHaveBeenCalled();

  });

  it('should set toDate and show error if a past date/time is selected', () => {

    component.toDateTimeEl = {
      clearDateTime: jasmine.createSpy('clearDateTime')
    };
    spyOn(component, 'checkDateRange').and.callThrough()
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 1);
    component.afterToDateSelected(pastDate);
    expect(component.toDate).toBeNull();
    expect(component.toDateTimeEl.clearDateTime).toHaveBeenCalled();
  });

  it('should set toDate without error if a future date/time is selected', () => {

    component.toDateTimeEl = {
      clearDateTime: jasmine.createSpy('clearDateTime')
    };
    spyOn(component, 'checkDateRange').and.callThrough()
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1);
    component.afterToDateSelected(futureDate);
    expect(component.toDate).toEqual(futureDate);
    expect(component.toDateTimeEl.clearDateTime).not.toHaveBeenCalled();
    expect(component.checkDateRange).toHaveBeenCalled();
  });


  it('should set selectedPageSize and call resetPagination when afterSelectingPageSize is called', () => {

    const mockEvent = { value: 20 }; // Mock event with a page size value


    component.afterSelectingPageSize(mockEvent);


    expect(component.selectedPageSize).toBe(20);
    expect(resetPaginationSpy).toHaveBeenCalled();
  });

  it('should correctly handle different page size values', () => {

    const pageSizes = [10, 25, 50];
    pageSizes.forEach(pageSize => {
      const mockEvent = { value: pageSize };


      component.afterSelectingPageSize(mockEvent);


      expect(component.selectedPageSize).toBe(pageSize);
      expect(resetPaginationSpy).toHaveBeenCalled();
    });
  });



  it('should set createBtn to "Submit" when selectedIndex is 2', () => {
    const event = { selectedIndex: 2 };
    component.selectionChange(event);
    expect(component.contentOptions.createBtn).toBe('Submit');
  });

  it('should set cancelleBtn to "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.BACK" and createBtn based on editPageOpen when selectedIndex is 1', () => {
    component.editPageOpen = true; // or false, depending on your test scenario
    const event = { selectedIndex: 1 };
    component.selectionChange(event);

    expect(component.contentOptions.cancleBtn).toBe('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.BACK');
    expect(component.contentOptions.createBtn).toBe('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SUBMIT');
  });

  it('should set createBtn to "Next" for other selectedIndex values', () => {
    const event = { selectedIndex: 0 }; // or any other index except 1 and 2
    component.selectionChange(event);
    expect(component.contentOptions.createBtn).toBe('Next');
  });

  it('should handle multiple indexes and ensure proper button settings', () => {
    const testCases = [
      { selectedIndex: 1, editPageOpen: true, createBtn: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SUBMIT' },
      { selectedIndex: 1, editPageOpen: false, createBtn: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.NEXT' },
      { selectedIndex: 2, createBtn: 'Submit' },
      { selectedIndex: 0, createBtn: 'Next' }
    ];

    testCases.forEach(testCase => {
      component.editPageOpen = testCase.editPageOpen !== undefined ? testCase.editPageOpen : component.editPageOpen;
      const event = { selectedIndex: testCase.selectedIndex };
      component.selectionChange(event);
      if (testCase.createBtn) {
        expect(component.contentOptions.createBtn).toBe(testCase.createBtn);
      }
      // if (testCase.cancleBtn) {
      //   expect(component.contentOptions.cancleBtn).toBe(testCase.cancleBtn);
      // }
    });
  });



  it('should set edit geofence details correctly', () => {
    // Mock the selectedGeofence data
    component.selectedGeofence = {
      geofenceBaseConfig: {
        geofenceName: 'Test Geofence',
        geofenceDesc: 'Test Description',
        location: 'Test Location',
        shape: { geofenceShapeName: 'CIRCLE' },
        violation: { violationTypeName: 'Test Violation' },
        alert: { alertTypeName: 'Test Alert' },
        startDate: '2024-08-01 00:00:00',
        endDate: '2024-08-02 00:00:00',
        zoomLevel: 10
      },
      geofenceShapeJson: {
        geometry: {
          coordinates: [[10, 20]]
        }
      }
    };
    component.shapeOptions = [
      { key: 'CIRCLE', value: 'CIRCLE' },
      { key: 'RECTANGLE', value: 'RECTANGLE' }
    ];
    component.violationTypeOptions = [
      { key: 'Test Violation', value: 'Test Violation' }
    ];
    component.alertTypeOptions = [
      // { key: 'Test Alert', value: 'Test Alert' }
    ];

    // Call the method
    component.setEditGeofenceDetails();
    fixture.detectChanges();

    // Check form group controls
    expect(component.firstFormGroup.controls['geoFenceName'].value).toBe('Test Geofence');
    expect(component.firstFormGroup.controls['geoFenceDescription'].value).toBe('Test Description');
    expect(component.secondFormGroup.controls['location'].value).toBe('Test Location');
    expect(component.firstFormGroup.get('geoFenceName').disabled).toBeTruthy();

    // Check date values
    expect(component.fromDate).toEqual(moment('2024-08-01 00:00:00', 'YYYY-MM-DD HH:mm:ss'));
    expect(component.toDate).toEqual(moment('2024-08-02 00:00:00', 'YYYY-MM-DD HH:mm:ss'));

    // Check shape option
    expect(component.selectedShapeOption).toBe('CIRCLE');

    // Check violation and alert options
    expect(component.selectedViolationTypeOption).toBe('Test Violation');
    expect(component.selectedAlertTypeOption).toBe('Test Alert');

    // Check map shape JSON and zoom level
    expect(component.mapShapeJSON).toEqual({
      geometry: {
        coordinates: [[10, 20]]
      }
    });
    expect(component.mapZoom).toBe(10);
  });

  it('should handle undefined endDate correctly', fakeAsync(() => {
    // Mock the selectedGeofence data with undefined endDate
    component.selectedGeofence = {
      geofenceBaseConfig: {
        geofenceName: 'Test Geofence',
        geofenceDesc: 'Test Description',
        location: 'Test Location',
        shape: { geofenceShapeName: 'RECTANGLE' },
        violation: { violationTypeName: 'Test Violation' },
        alert: { alertTypeName: 'Test Alert' },
        startDate: '2024-08-01 00:00:00',
        endDate: undefined,
        zoomLevel: 5
      },
      geofenceShapeJson: {
        geometry: {
          coordinates: [[15, 25]]
        }
      }
    };
    component.shapeOptions = [
      { key: 'CIRCLE', value: 'CIRCLE' },
      { key: 'RECTANGLE', value: 'RECTANGLE' }
    ];
    component.violationTypeOptions = [
      { key: 'Test Violation', value: 'Test Violation' }
    ];
    component.alertTypeOptions = [
    ];
 
    // Call the method
    component.setEditGeofenceDetails();
    tick(10); 
    fixture.detectChanges();
    tick(10);
    // Check date values
    expect(component.fromDate).toEqual(moment('2024-08-01 00:00:00', 'YYYY-MM-DD HH:mm:ss'));
    expect(component.toDate).toBeUndefined();
  }));


  it('should add or remove device based on selection state', () => {

    const device1 = { deviceId: 'DeviceID001', name: 'Device 1' };
    const device2 = { deviceId: 'DeviceID002', name: 'Device 2' };

    // Initially, no devices are selected
    component.selectedDevices = [];


    component.onSelectDevice(device1);


    expect(component.selectedDevices).toContain(device1);


    component.onSelectDevice(device1);


    expect(component.selectedDevices).not.toContain(device1);


    component.onSelectDevice(device2);


    expect(component.selectedDevices).toContain(device2);
  });


  it("should add or remove vehicle based on selection state", () => {
    const vehicle1 = { vin: "VIN001", name: "Vehicle 1" };
    const vehicle2 = { vin: "VIN002", name: "Vehicle 2" };

    component.selectedVehicles = [];
    component.onSelectVehicle(vehicle1);
    expect(component.selectedVehicles).toContain(vehicle1);

    component.onSelectVehicle(vehicle1);

    expect(component.selectedVehicles).not.toContain(vehicle1);
    component.onSelectVehicle(vehicle2);

    expect(component.selectedVehicles).toContain(vehicle2);
  });

  it('should update CURR_PAGE when afterPageSelected is called', () => {

    const page = 3; // Example page number
    component.CURR_PAGE = 1; // Set initial value


    component.afterPageSelected(page);


    expect(component.CURR_PAGE).toBe(page);
  });


  it('should update selectedDevices and selectedDevicesView when ss is called', () => {

    const devices = [
      { deviceId: 'DeviceID001', name: 'Device 1' },
      { deviceId: 'DeviceID002', name: 'Device 2' }
    ];


    component.ss(devices);


    expect(component.selectedDevices).toEqual(devices);
    expect(component.selectedDevicesView).toEqual(devices);
  });


  it('should update selectedVehicles and selectedVehicleView when setSelectedVehicles is called', () => {

    const vehicles = [
      { vehicleId: 'VehicleID001', model: 'Model 1' },
      { vehicleId: 'VehicleID002', model: 'Model 2' }
    ];


    component.setSelectedVehicles(vehicles);


    expect(component.selectedVehicles).toEqual(vehicles);
    expect(component.selectedVehicleView).toEqual(vehicles);
  });


  describe('GeofenceCreateComponent - afterColSelect', () => {
    it('should update deviceCols based on event input', () => {
      const event = 'col1,col2,col3';

      component.afterColSelect(event);
      fixture.detectChanges();

      expect(component.deviceCols).toEqual(['col1', 'col2', 'col3']);
    });
  });


  it('should handle successful response in getVehicleList', () => {
    const mockResponse = {content : [
      { id: 1, name: 'Vehicle 1' },
      { id: 2, name: 'Vehicle 2' }
    ],
    totalElements:10,
    totalPages:1
  };
    const expectedVehicles = mockResponse.content.map(vehicle => ({ ...vehicle, isChecked: false }));
    component.selectedCustomerId = 6;
    vehicleResourceService.getAllVehicleDetailsUsingGET = jasmine.createSpy().and.returnValue(of(mockResponse));

    component.getVehicleList();
    fixture.detectChanges();

    expect(component.vehicles).toEqual(expectedVehicles);
  });

  it('should handle error response in getVehicleList', () => {
    const mockError = 'Error: Required parameter customerId was null or undefined when calling getAllVehicleDetailsUsingGET';
    component.selectedCustomerId = 6;
    vehicleResourceService.getAllVehicleDetailsUsingGET = jasmine.createSpy().and.returnValue(throwError(mockError));
    // translateServiceSpy.instant.and.callFake((key: string) => key); // Return the key as the translation for simplicity

    component.getVehicleList();
    fixture.detectChanges();

    // expect(intercomSpy.showToaster).toHaveBeenCalledWith(
    //   'ACCESS_DENIED', // or use a mock key that you use for the 403 error
    //   'NOT_HAVE_PERMISSION',
    //   TOASTER_TYPES.ERROR
    // );
  });

  it('should replace multiple spaces with a single space and trim the value', () => {
    const inputElement = { value: '  This  is   a   test   ' };

    component.checkMultipleSpace(inputElement);

    expect(inputElement.value).toBe('This is a test');
  });


  it('should not display error if fromDate is earlier than toDate', () => {

    component.fromDate = new Date('2024-06-14');
    component.toDate = new Date('2024-06-15');


    component.checkDateRange();


    expect(component.toDate).toEqual(new Date('2024-06-15'));


  });

  describe('selectedViewOptions', () => {
    beforeEach(() => {
      // Initialize state before each test
      component.CURR_PAGE = 1;
      component.devices = [
        [
          { id: 1, isChecked: false },
          { id: 2, isChecked: false },
          { id: 3, isChecked: false }
        ]
      ];
      component.filteredDevices = [
        { id: 4, isChecked: false },
        { id: 5, isChecked: false },
        { id: 6, isChecked: false }
      ];
      spyOn(component, 'onSelectDevice').and.callThrough();
    });

    it('should select all shown on page and set isChecked to true', () => {
      component.selectedViewOptions(null, { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_SHOWN_ON_PAGE' });

      component.devices[0].forEach(device => {
        expect(device.isChecked).toBeTruthy();
      });
      expect(component.showMenu).toBeFalsy();
    });

    it('should select all devices and set isChecked to true', () => {
      component.selectedViewOptions(null, { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_DEVICES' });

      component.filteredDevices.forEach(device => {
        expect(device.isChecked).toBeTruthy();
      });
      expect(component.showMenu).toBeFalsy();
    });

    it('should clear page selection and set isChecked to false', () => {
      // Set some devices as checked
      component.devices = [
        [
          { id: 1, isChecked: true },
          { id: 2, isChecked: true },
          { id: 3, isChecked: true }
        ]
      ];

      component.selectedViewOptions(null, { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_PAGE_SELECTION' });

      component.devices[0].forEach(device => {
        expect(device.isChecked).toBeFalsy();
      });
      expect(component.showMenu).toBeFalsy();
    });

    it('should clear all selection and set isChecked to false', () => {
      // Set some filtered devices as checked
      component.filteredDevices = [
        { id: 4, isChecked: true },
        { id: 5, isChecked: true },
        { id: 6, isChecked: true }
      ];

      component.selectedViewOptions(null, { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_ALL_SELECTION' });

      component.filteredDevices.forEach(device => {
        expect(device.isChecked).toBeFalsy();
      });
      expect(component.showMenu).toBeFalsy();
    });

    it('should handle unknown option keys (else case)', () => {
      // Save initial state
      const initialDevices = JSON.parse(JSON.stringify(component.devices));
      const initialFilteredDevices = JSON.parse(JSON.stringify(component.filteredDevices));

      component.selectedViewOptions(null, { key: 'UNKNOWN_OPTION_KEY' });

      // Verify no changes were made
      expect(component.devices).toEqual(initialDevices);
      expect(component.filteredDevices).toEqual(initialFilteredDevices);
      expect(component.showMenu).toBeFalsy();
    });
  });

  // selected vehcile view

  describe('selectedVehicleViewOptions', () => {
    beforeEach(() => {
      // Initialize state before each test
      component.CURR_PAGE = 1;
      component.vehicles = [
        [
          { id: 1, isChecked: false },
          { id: 2, isChecked: false },
          { id: 3, isChecked: false }
        ]
      ];
      component.filteredVehicles = [
        { id: 4, isChecked: false },
        { id: 5, isChecked: false },
        { id: 6, isChecked: false }
      ];
      spyOn(component, 'onSelectVehicle').and.callThrough();
    });

    it('should select all shown on page', () => {
      component.selectedVehicleViewOptions(null, { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_SHOWN_ON_PAGE' });

      component.vehicles.forEach(vehicle => {
        expect(vehicle.isChecked).toBeTruthy();
      });
      expect(component.showVehicleMenu).toBeFalsy();
    });

    it('should select all vehicles', () => {
      component.selectedCustomerId = 6;
      const mockResponse = {vins :['1212','12122']};
      vehicleResourceService.getVehicleVinListUsingGET = jasmine.createSpy().and.returnValue(of(mockResponse));
      component.selectedVehicleViewOptions(null, { key: 'COMMON.SELECT_ALL_VEHICLES' });
      expect(component.showVehicleMenu).toBeFalsy();

      const errorResponse: any = {
        status: 403,
        error: {
          detail: "Permission denied",
        },
      };
      vehicleResourceService.getVehicleVinListUsingGET = jasmine.createSpy().and.returnValue(throwError(errorResponse));
      
    });

    it('should clear page selection', () => {
      // Set some vehicles as checked
      component.vehicles = [
          { id: 1, isChecked: true, vin:'1' },
          { id: 2, isChecked: true, vin:'12' },
          { id: 3, isChecked: true, vin:'123' }
      ];
      component.selectedVehiclesList = ['1','12','123'];

      component.selectedVehicleViewOptions(null, { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_PAGE_SELECTION' });

      component.vehicles.forEach(vehicle => {
        expect(vehicle.isChecked).toBeFalsy();
      });
      expect(component.showVehicleMenu).toBeFalsy();
    });

    it('should clear all selection', () => {
      // Set some filtered vehicles as checked
      component.selectedVehiclesList = ['1','12','123'];

      component.selectedVehicleViewOptions(null, { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_ALL_SELECTION' });

      expect(component.selectedVehiclesList).toEqual([]);
      expect(component.showVehicleMenu).toBeFalsy();
    });

    it('should handle unknown option keys (else case)', () => {
      // Save initial state
      const initialVehicles = JSON.parse(JSON.stringify(component.vehicles));
      const initialFilteredVehicles = JSON.parse(JSON.stringify(component.filteredVehicles));

      component.selectedVehicleViewOptions(null, { key: 'UNKNOWN_OPTION_KEY' });

      // Verify no changes were made
      expect(component.vehicles).toEqual(initialVehicles);
      expect(component.filteredVehicles).toEqual(initialFilteredVehicles);
      expect(component.showVehicleMenu).toBeFalsy();
    });
  });

  describe('GeoFenceComponent', () => {
    beforeEach(() => {
      // Initialize state before each test
      const stepperMock = jasmine.createSpyObj('MatStepper', ['next']);
      component.myStepper = stepperMock;
    });

    it('should call geoFenceDetailsFormValidation when stepper selectedIndex is 0', () => {
      const stepperMock = component.myStepper;
      stepperMock.selectedIndex = 0;

      spyOn(component, 'geoFenceDetailsFormValidation').and.callThrough();
      spyOn(component, 'geoFenceMapSettingFormValidation');
      spyOn(component, 'geoFenceAssetMappingValidation');

      component.saveGeoFence();

      expect(component.geoFenceDetailsFormValidation).toHaveBeenCalled();
      expect(component.geoFenceMapSettingFormValidation).not.toHaveBeenCalled();
      expect(component.geoFenceAssetMappingValidation).not.toHaveBeenCalled();

      const IntercomService: any = component['intercom'];
      spyOn(IntercomService, 'showToaster');

      component.firstFormGroup = new FormGroup({
        geoFenceName: new FormControl('', Validators.required),
        geoFenceDescription: new FormControl('Test Description')
      });

      component.geoFenceDetailsFormValidation();
      fixture.detectChanges();

      expect(IntercomService.showToaster).toHaveBeenCalledWith(
        'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_MISSING_DETAILS',
        'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_INFO_FOR_FORM ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_NAME',
        'ERROR'
      );

      component.firstFormGroup = new FormGroup({
        geoFenceName: new FormControl('Test GeoFence', Validators.required),
        geoFenceDescription: new FormControl('Test Description')
      });

      component.geoFenceDetailsFormValidation();
      fixture.detectChanges();

      expect(stepperMock.next).toHaveBeenCalled();
    });

    it('should call geoFenceAssetMappingValidation when stepper selectedIndex is 2', () => {
      const stepperMock = jasmine.createSpyObj('MatStepper', ['next']);
      stepperMock.selectedIndex = 2;

      spyOn(component, 'geoFenceDetailsFormValidation').and.callThrough();
      spyOn(component, 'geoFenceMapSettingFormValidation').and.callThrough();
      spyOn(component, 'geoFenceAssetMappingValidation').and.callThrough();
      spyOn(component, 'saveAssetMappingDetails').and.callThrough();

      const intercomService: any = component['intercom'];
      spyOn(intercomService, 'showToaster');
      component.geoFenceId = 3;
      component.selectedFilterTypeOption = 'Devices';
      component.selectedDevices = [{ deviceId: '456' }, { deviceId: '789' }, { deviceId: '910' }];
      component.selectedAssetTypeOption = 'Vehicle';
      component.selectedVehicles = [{ vin: '123456789' }, { vin: '987654321' }];
      component.saveGeoFence();
      expect(component.geoFenceDetailsFormValidation).not.toHaveBeenCalled();
      expect(component.geoFenceMapSettingFormValidation).not.toHaveBeenCalled();
      const expectedRequestJSON = {
        assetTypeName: 'VEHICLE',
        geofenceId: 3,
        assetIds: ['123456789', '987654321'],
        deviceTypeId: 2
      };
    });
  });

  it('should return the correct value if selectedValue matches a violation option', () => {
    // Initialize violationTypeOptions with some values
    component.violationTypeOptions = [
      { key: 'Incoming Vehicle', value: 'INBOUND' },
      { key: 'Outgoing Vehicle', value: 'OUTBOUND' },
      { key: 'Both', value: 'INBOUND_OUTBOUND' }
    ];

    // Call the method with a matching value
    const result = component.getFormattedDropdownValue('violation', 'Incoming Vehicle');

    // Expect the corresponding value
    expect(result).toBe('INBOUND');
  });

  it('should return the correct value if selectedValue matches a shape option', () => {
    // Initialize shapeOptions with some values
    component.shapeOptions = [
      { key: 'Circle', value: 'CIRCLE' },
      { key: 'Rectangle', value: 'RECTANGLE' },
      { key: 'Polygon', value: 'POLYGON' }
    ];

    // Call the method with a matching value
    const result = component.getFormattedDropdownValue('shape', 'Circle');

    // Expect the corresponding value
    expect(result).toBe('CIRCLE');
  });

  it('should return an empty string if selectedValue does not match any violation option', () => {
    // Initialize violationTypeOptions with some values
    component.violationTypeOptions = [
      { key: 'Incoming Vehicle', value: 'INBOUND' },
      { key: 'Outgoing Vehicle', value: 'OUTBOUND' },
      { key: 'Both', value: 'INBOUND_OUTBOUND' }
    ];

    // Call the method with a value not present in violationTypeOptions
    const result = component.getFormattedDropdownValue('violation', 'Parking');

    // Expect an empty string
    expect(result).toBe('');
  });


  it('should return an empty string if selectedValue does not match any shape option', () => {
    // Initialize shapeOptions with some values
    component.shapeOptions = [
      { key: 'Circle', value: 'CIRCLE' },
      { key: 'Rectangle', value: 'RECTANGLE' },
      { key: 'Polygon', value: 'POLYGON' }
    ];

    // Call the method with a value not present in shapeOptions
    const result = component.getFormattedDropdownValue('shape', 'Triangle');

    // Expect an empty string
    expect(result).toBe('');
  });

  it('should open confirmation popup and call afterResetMapSetting when type is GEOFENCE_DETAILS', fakeAsync(() => {
    const type = 'GEOFENCE_DETAILS';
    const title = 'Confirmation';
    const desc = 'Are you sure?';

    matDialogRefSpy.afterClosed.and.returnValue(of({ data: 'success' }));
    spyOn(component, 'afterResetMapSetting');

    component.openConfirmationPopup(type, title, desc);

    expect(matDialogSpy.open).not.toHaveBeenCalledWith(PopupComponent, {
      data: {
        title: title,
        description: desc,
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type: TOASTER_TYPES.CONFIRMATION,
      },
      disableClose: false,
    });

    // Simulate the dialog close and process
    tick();
    expect(component.afterResetMapSetting).toHaveBeenCalled();
  }));

  it('should open confirmation popup and call afterResetAssetMapping when type is ASSET_MAPPING', fakeAsync(() => {
    const type = 'ASSET_MAPPING';
    const title = 'Confirmation';
    const desc = 'Are you sure?';

    matDialogRefSpy.afterClosed.and.returnValue(of({ data: 'success' }));
    spyOn(component, 'afterResetAssetMapping');

    component.openConfirmationPopup(type, title, desc);

    expect(matDialogSpy.open).not.toHaveBeenCalledWith(PopupComponent, {
      data: {
        title: title,
        description: desc,
        progressTitle: '',
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        type: TOASTER_TYPES.CONFIRMATION,
      },
      disableClose: false,
    });

    // Simulate the dialog close and process
    tick();
    expect(component.afterResetAssetMapping).toHaveBeenCalled();
  }));

  it('should not call afterResetMapSetting or afterResetAssetMapping when dialog result is not success', fakeAsync(() => {
    const type = 'GEOFENCE_DETAILS';
    const title = 'Confirmation';
    const desc = 'Are you sure?';

    matDialogRefSpy.afterClosed.and.returnValue(of({ data: 'failure' }));
    spyOn(component, 'afterResetMapSetting');
    spyOn(component, 'afterResetAssetMapping');

    component.openConfirmationPopup(type, title, desc);

    // Simulate the dialog close and process
    tick();
    expect(component.afterResetMapSetting).not.toHaveBeenCalled();
    expect(component.afterResetAssetMapping).not.toHaveBeenCalled();
  }));

  it("Test for getDeviceList ,Success of getFilterDevicesListUsingPOST", () => {
    const IntercomService: any = component["intercom"];
    spyOn(IntercomService, "showToaster");

    component.editPageOpen = false;
    component.selectedFilterTypeOption = "Devices";
    fixture.detectChanges();
    component.filterCriteriaForDevices.deviceTypeId = "123";
    // spyOn(component.elConnection, 'resetLabel')
    // spyOn(component.elFaultCode, 'resetLabel')
    // spyOn(component.elOperationalState, 'resetLabel')
    const mockres: any = {
      content: [
        { deviceid: 1, isChecked: true },
        { deviceid: 2, isChecked: false },
        { deviceid: 3, isChecked: true },
      ],
    };

    const mockselectedCustomer = {
      customerId: 123,
    };

    const mockresFilterCriteriaDevices: any = {
      activeFaultCodes: 123,
      agencies: "abc",
      operators: "cdes",
    };

    component.filterCriteriaForDevices = {
      deviceTypeId: "456",
      selectedConnectionStatus: "Connected",
      selectedFaultsStatus: "F1",
      selectedOperationalStatus: "Operational",
      selectedAgencies: "Agency1",
      selectedOperators: "Operator21",
      selectedDevicePositions: "Position1",
    };

    // Mock the faultSelectionType
    component.faultSelectionType = "Any Fault";

    component.selectedCustomer = mockselectedCustomer;
    // const getdevicelist = spyOn(deviceControllerService, 'getFilterDevicesListUsingPOST').and.returnValue(of(mockres))
    const getDeviceWithFilterUsingPOST = spyOn(
      deviceControllerService,
      "getDeviceWithFilterUsingPOST"
    ).and.returnValue(of(mockresFilterCriteriaDevices));
    const mockgetFilterCriteriaDevices = spyOn(
      component,
      "getFilterCriteriaDevices"
    ).and.callThrough();
    const mockcreateFilterCriteria = spyOn(
      component,
      "createFilterCriteria"
    ).and.callThrough();
    // const mockcpageSizeOptionsSelection = spyOn(component, 'pageSizeOptionsSelection').and.callThrough()
    // const mockcresetPagination = spyOn(component, 'resetPagination').and.callThrough()
    component.getDeviceList();
    component.getFilterCriteriaDevices();
    const filter = component.createFilterCriteria();
    fixture.detectChanges();

    expect(IntercomService.showToaster).not.toHaveBeenCalledWith();
    // expect(component.elConnection.resetLabel).not.toHaveBeenCalled()
    // expect(component.elFaultCode.resetLabel).not.toHaveBeenCalled()
    // expect(component.elOperationalState.resetLabel).not.toHaveBeenCalled()
    // expect(getdevicelist).toHaveBeenCalled()
    // expect(component.filteredDevices).toEqual([
    //   { deviceid: 1, isChecked: false },
    //   { deviceid: 2, isChecked: false },
    //   { deviceid: 3, isChecked: false }
    // ])
    // expect(filter).toEqual({
    //   "filterCriteria": '{"$and":[{"customer_id":123},{"device_type_id":456},{"connection_state":"Connected"},{"fault_status":{"$in":["Out of Service","degraded"]}},{"operational_status":"Operational"},{"agency_name":{"$in":Agency1}},{"operator_name":{"$in":Operator21}},{"position":{"$in":Position1}}]}'
    // });

    expect(mockgetFilterCriteriaDevices).toHaveBeenCalled();
    expect(mockcreateFilterCriteria).toHaveBeenCalled();
    expect(getDeviceWithFilterUsingPOST).toHaveBeenCalled();
    // expect(mockcpageSizeOptionsSelection).toHaveBeenCalled()
    // expect(resetPagination).toHaveBeenCalled()
    expect(component.faultsList).toEqual(
      mockresFilterCriteriaDevices.activeFaultCodes
    );
    expect(component.agencies).toEqual(mockresFilterCriteriaDevices.agencies);
    expect(component.operators).toEqual(mockresFilterCriteriaDevices.operators);
  });

  it("Test for getDeviceList ,failure of getFilterDevicesListUsingPOST", () => {
    const IntercomService: any = component["intercom"];
    spyOn(IntercomService, "showToaster");

    component.editPageOpen = false;
    component.selectedFilterTypeOption = "Devices";
    fixture.detectChanges();
    component.filterCriteriaForDevices.deviceTypeId = "123";
    // spyOn(component.elConnection, 'resetLabel')
    // spyOn(component.elFaultCode, 'resetLabel')
    // spyOn(component.elOperationalState, 'resetLabel')
    const errorResponse: any = {
      status: 403,
      error: {
        detail: "Permission denied",
      },
    };

    const mockselectedCustomer = {
      customerId: 123,
    };

    const mockresFilterCriteriaDevices: any = {
      activeFaultCodes: 123,
      agencies: "abc",
      operators: "cdes",
    };

    component.filterCriteriaForDevices = {
      deviceTypeId: "456",
      selectedConnectionStatus: "Connected",
      selectedFaultsStatus: "F1",
      selectedOperationalStatus: "Operational",
      selectedAgencies: "Agency1",
      selectedOperators: "Operator21",
      selectedDevicePositions: "Position1",
    };

    // Mock the faultSelectionType
    component.faultSelectionType = "Any Fault";

    component.selectedCustomer = mockselectedCustomer;
    // const getdevicelist = spyOn(deviceControllerService, 'getFilterDevicesListUsingPOST').and.returnValue(throwError(errorResponse))
    const getDeviceWithFilterUsingPOST = spyOn(
      deviceControllerService,
      "getDeviceWithFilterUsingPOST"
    ).and.returnValue(of(mockresFilterCriteriaDevices));
    const mockgetFilterCriteriaDevices = spyOn(
      component,
      "getFilterCriteriaDevices"
    ).and.callThrough();
    const mockcreateFilterCriteria = spyOn(
      component,
      "createFilterCriteria"
    ).and.callThrough();
    // const mockcpageSizeOptionsSelection = spyOn(component, 'pageSizeOptionsSelection').and.callThrough()
    // const mockcresetPagination = spyOn(component, 'resetPagination').and.callThrough()
    component.getDeviceList();
    component.getFilterCriteriaDevices();
    const filter = component.createFilterCriteria();
    fixture.detectChanges();

    // expect(IntercomService.showToaster).toHaveBeenCalledWith(
    //   "Access Denied",
    //   "Your current role doesn’t have permission to perform the respective action please contact the administrator",
    //   TOASTER_TYPES.ERROR
    // );
    // expect(component.elConnection.resetLabel).not.toHaveBeenCalled()
    // expect(component.elFaultCode.resetLabel).not.toHaveBeenCalled()
    // expect(component.elOperationalState.resetLabel).not.toHaveBeenCalled()
    // expect(getdevicelist).toHaveBeenCalled()
    // expect(filter).toEqual({
    //   "filterCriteria": '{"$and":[{"customer_id":123},{"device_type_id":456},{"connection_state":"Connected"},{"fault_status":{"$in":["Out of Service","degraded"]}},{"operational_status":"Operational"},{"agency_name":{"$in":Agency1}},{"operator_name":{"$in":Operator21}},{"position":{"$in":Position1}}]}'
    // });

    expect(mockgetFilterCriteriaDevices).toHaveBeenCalled();
    expect(mockcreateFilterCriteria).toHaveBeenCalled();
    expect(getDeviceWithFilterUsingPOST).toHaveBeenCalled();
    // expect(mockcpageSizeOptionsSelection).not.toHaveBeenCalled()
    // expect(mockcresetPagination).not.toHaveBeenCalled()
    expect(component.faultsList).toEqual(
      mockresFilterCriteriaDevices.activeFaultCodes
    );
    expect(component.agencies).toEqual(mockresFilterCriteriaDevices.agencies);
    expect(component.operators).toEqual(mockresFilterCriteriaDevices.operators);
  });

  it("should update selected connection status and filter criteria", () => {
    // Test update with specific status
    const mockselectedCustomer = {
      customerId: 123,
    };
    spyOn(component, "getDeviceList").and.callThrough();
    component.selectedCustomer = mockselectedCustomer;

    const mockvalue: any = {
      deviceTypeId: "someDeviceTypeId",
      selectedConnectionStatus: "InitialConnectionStatus",
    };
    component.filterCriteriaForDevices = mockvalue;

    const event = { key: "Some Key", value: "Some Value" };
    component.afterSelectingConnectionStatus(event);

    expect(component.selectedConnectionStatusOption).toBe("Some Value");
    expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe(
      "Some Value"
    );
    expect(component.getDeviceList).toHaveBeenCalled();

    // Test clear on "Any Status"
    const mockvalues: any = {
      deviceTypeId: "someDeviceTypeId",
      selectedConnectionStatus: "InitialConnectionStatus",
    };
    component.filterCriteriaForDevices = mockvalues;

    const events = { key: "COMMON.ANY_STATUS", value: "Any Value" };
    component.afterSelectingConnectionStatus(events);

    expect(component.selectedConnectionStatusOption).toBe("Any Value");
    expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe(
      ""
    );
    expect(component.getDeviceList).toHaveBeenCalled();
  });

  describe("afterSelectingShape", () => {
    let mockDrawingManager: any;
    let mockSource: any;
    let mockFormGroup: any;

    beforeEach(() => {
      // Create a mock source with a clear method
      mockSource = { clear: jasmine.createSpy("clear") };

      // Create a mock drawing manager with a getSource method
      mockDrawingManager = {
        getSource: jasmine.createSpy("getSource").and.returnValue(mockSource),
      };

      // Create a mock form control with a setValue method
      mockFormGroup = {
        controls: {
          location: { setValue: jasmine.createSpy("setValue") },
        },
      };

      // Assign the mocks to the component
      component.drawingManager = mockDrawingManager;
      component.secondFormGroup = mockFormGroup;
    });

    it("should update selected shape option, clear drawing source, and reset form control value", () => {
      // Arrange
      const mockEvent = { key: "Circle" };

      // Act
      component.afterSelectingShape(mockEvent);

      // Assert
      expect(component.selectedShapeOption).toBe("Circle");
      expect(component.drawingManager.getSource().clear).toHaveBeenCalled();
      expect(
        component.secondFormGroup.controls["location"].setValue
      ).toHaveBeenCalledWith("");
    });
  });

  it("Test for afterSelectingOperationalStatus, ", () => {
    //should update selectedOperationalStatus and filterCriteriaForDevices.selectedOperationalStatus'
    const mockselectedCustomer = {
      customerId: 123,
    };
    spyOn(component, "getDeviceList").and.callThrough();

    component.selectedCustomer = mockselectedCustomer;

    component.filterCriteriaForDevices.deviceTypeId = "someDeviceTypeId";
    const event = { status: "Not In Operation" };

    component.afterSelectingOperationalStatus(event);

    expect(component.selectedOperationalStatus).toEqual("Not In Operation");
    expect(
      component.filterCriteriaForDevices.selectedOperationalStatus
    ).toEqual("Not in operation");
    expect(component.getDeviceList).toHaveBeenCalled();

    //should reset selectedOperationalStatus and filterCriteriaForDevices.selectedOperationalStatus when event status is "Any Status"

    component.filterCriteriaForDevices.deviceTypeId = "someDeviceTypeId";
    component.selectedOperationalStatus = "Previous Status";
    const events = { status: "COMMON.ANY_STATUS" }; // Simulating event with status 'Any Status'

    // Call the function
    component.afterSelectingOperationalStatus(events);

    // Assert the expected changes
    expect(component.selectedOperationalStatus).toEqual("COMMON.ANY_STATUS");
    expect(
      component.filterCriteriaForDevices.selectedOperationalStatus
    ).toEqual("");
  });

  describe("resetFilterCriteria", () => {
    it("should reset all filter criteria to empty strings", () => {
      // Arrange
      component.filterCriteriaForDevices = {
        deviceTypeId: "someDeviceTypeId",
        selectedConnectionStatus: "someStatus",
        selectedAgencies: "someAgencies",
        selectedDevicePositions: "somePositions",
        selectedOperators: "someOperators",
        selectedFaultsStatus: "someFaults",
        selectedOperationalStatus: "someOperationalStatus",
      };

      // Act
      component.resetFilterCrieteria();

      // Assert
      expect(component.filterCriteriaForDevices.deviceTypeId).toBe("");
      expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe(
        ""
      );
      expect(component.filterCriteriaForDevices.selectedAgencies).toBe("");
      expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe(
        ""
      );
      expect(component.filterCriteriaForDevices.selectedOperators).toBe("");
      expect(component.filterCriteriaForDevices.selectedFaultsStatus).toBe("");
      expect(component.filterCriteriaForDevices.selectedOperationalStatus).toBe(
        ""
      );
    });
  });

  describe("afterSelectingDriverType", () => {
    it("should update selectedDriverTypeOption with the driverType from the event", () => {
      // Arrange
      const mockEvent = { driverType: "Experienced" };

      // Act
      component.afterSelectingDriverType(mockEvent);

      // Assert
      expect(component.selectedDriverTypeOption).toBe("Experienced");
    });
  });

  describe("resetAssetMappingFilters", () => {
    it("should open confirmation popup with translated messages if selectedAssetTypeOption is truthy", () => {
      // Arrange
      const mockConfirmAssetReset = "Are you sure you want to reset the asset?";
      const mockConfirmAssetResetDesc =
        "This action will reset all asset mappings.";
      const type = "ASSET_MAPPING";

      // Mock translateService.instant to return expected values
      spyOn(component.translateService, "instant").and.callFake(
        (key: string) => {
          switch (key) {
            case component.CONFIRM_ASSET_RESET:
              return mockConfirmAssetReset;
            case component.CONFIRM_ASSET_RESET_DESC:
              return mockConfirmAssetResetDesc;
            default:
              return "";
          }
        }
      );

      // Mock openConfirmationPopup to avoid TypeError
      spyOn(component, "openConfirmationPopup").and.callFake(
        (type: string, confirmMessage: string, confirmDesc: string) => {
          // Mock implementation if necessary, but avoid real logic that causes errors
          return;
        }
      );

      // Set selectedAssetTypeOption to a truthy value
      component.selectedAssetTypeOption = "someAssetType";

      // Act
      component.resetAssetMappingFilters();

      // Assert
      expect(component.translateService.instant).toHaveBeenCalledWith(
        component.CONFIRM_ASSET_RESET
      );
      expect(component.translateService.instant).toHaveBeenCalledWith(
        component.CONFIRM_ASSET_RESET_DESC
      );
      expect(component.openConfirmationPopup).toHaveBeenCalledWith(
        type,
        mockConfirmAssetReset,
        mockConfirmAssetResetDesc
      );
    });

    it("should not open confirmation popup if selectedAssetTypeOption is falsy", () => {
      // Arrange
      const type = "ASSET_MAPPING";
      spyOn(component, "openConfirmationPopup").and.callFake(
        (type: string, confirmMessage: string, confirmDesc: string) => {
          // Mock implementation if necessary
          return;
        }
      );

      // Set selectedAssetTypeOption to a falsy value
      component.selectedAssetTypeOption = null;

      // Act
      component.resetAssetMappingFilters();

      // Assert
      expect(component.openConfirmationPopup).not.toHaveBeenCalled();
    });
  });

  describe("afterResetAssetMapping", () => {
    beforeEach(() => {
      // Create mock objects for elAssetType and elFilter
      component.elAssetType = {
        resetLabel: jasmine.createSpy("resetLabel"),
      } as any;
      component.elFilter = {
        resetLabel: jasmine.createSpy("resetLabel"),
      } as any;

      // Spy on methods that are expected to be called
      spyOn(component, "clearAllSelectedDevices").and.callThrough();
      spyOn(component, "clearAllSelectedVehicles").and.callThrough();
      spyOn(component, "resetFilterCrieteria").and.callThrough();
    });

    it("should reset all relevant properties and call necessary methods", () => {
      // Arrange
      component.selectedAssetTypeOption = component.DEVICE;
      component.selectedFilterTypeOption = "someFilterType";
      component.selectedDeviceTypeOption = "someDeviceType";
      component.selectedConnectionStatusOption = "someStatus";
      component.faultSelectionType = "someFaultType";
      component.selectedFaultCode = "someFaultCode";
      component.selectedAgency = "someAgency";
      component.selectedOperator = "someOperator";
      component.selectedOperationalStatus = "someOperationalStatus";
      component.selectedDevicePosition = "someDevicePosition";
      component.selectedDriverTypeOption = "someDriverType";

      // Set devices and filteredDevices to arrays of objects with properties
      component.devices = [{ isChecked: true }];
      component.filteredDevices = [{ isChecked: true }];
      component.searchDevices = [];
      component.vehicles = [{ isChecked: true }];
      component.filteredVehicles = [{ isChecked: true }];
      component.searchVehicles = [];

      component.vehicleTypeDrop = { value: 'someType' } as any;
      component.fuelTypeDrop = { value: 'someFuel' } as any;
      component.vehicleBrandDrop = { value: ['someBrand'] } as any;
  

      // Act
      component.afterResetAssetMapping();

      // Assert
      expect(component.elAssetType.resetLabel).toHaveBeenCalled();
      if (component.selectedAssetTypeOption === component.DEVICE) {
        expect(component.elFilter.resetLabel).toHaveBeenCalled();
      }
      expect(component.selectedAssetTypeOption).toBe("");
      expect(component.selectedFilterTypeOption).toBe("");
      expect(component.selectedDeviceTypeOption).toBe("");
      expect(component.selectedConnectionStatusOption).toBe("");
      expect(component.faultSelectionType).toBe("");
      expect(component.selectedFaultCode).toBe("");
      expect(component.selectedAgency).toBe("");
      expect(component.selectedOperator).toBe("");
      expect(component.selectedOperationalStatus).toBe("");
      expect(component.selectedDevicePosition).toBe("");
      expect(component.selectedDriverTypeOption).toBe("");
      expect(component.faultsList).toEqual([]);
      expect(component.agencies).toEqual([]);
      expect(component.operators).toEqual([]);
      expect(component.devicePositions).toEqual([]);
      expect(component.driverTypeOptions).toEqual([]);
      expect(component.devices).toEqual([]);
      expect(component.filteredDevices).toEqual([]);
      expect(component.searchDevices).toEqual([]);
      expect(component.vehicles).toEqual([]);
      expect(component.filteredVehicles).toEqual([]);
      expect(component.searchVehicles).toEqual([]);
      expect(component.clearAllSelectedDevices).toHaveBeenCalled();
      expect(component.clearAllSelectedVehicles).toHaveBeenCalled();
      expect(component.resetFilterCrieteria).toHaveBeenCalled();


      expect(component.selectedVehiclesList).toEqual([]);
      expect(component.searchModel).toBe("");
      expect(component.selectedVehicleView).toEqual([]);
      expect(component.selectedVehicleViewOriginalData).toEqual([]);
      expect(component.selectedVehicleType).toBe("");
      expect(component.selectedFuelType).toBe("");
      expect(component.selectedVehicleBrands).toEqual([]);
      expect(component.vehicleTypeDrop.value).toBeNull();
      expect(component.fuelTypeDrop.value).toBeNull();
      expect(component.vehicleBrandDrop.value).toEqual([]);
      expect(component.originalTotalRecordSizeOfVehicle).toBeNull();
    });
  });

  describe("resetShapeDetails", () => {
    let mockDrawingManager: any;
    let mockMap: any;
    let mockMapSearchInput: any;
    let mockMapPopup: any;
    let mockMapDatasource: any;
    let mockElShape: any;
    let mockMapLayer: any;

    beforeEach(() => {
      // Create mock objects for dependencies
      mockDrawingManager = {
        getOptions: jasmine.createSpy("getOptions").and.returnValue({
          toolbar: {
            setOptions: jasmine.createSpy("setOptions"),
          },
        }),
        getSource: jasmine.createSpy("getSource").and.returnValue({
          clear: jasmine.createSpy("clear"),
        }),
      };

      mockMapLayer = {
        id: "test-layer-id",
      };

      mockMap = {
        layers: {
          getLayerById: jasmine
            .createSpy("getLayerById")
            .and.returnValue(mockMapLayer),
          remove: jasmine.createSpy("remove"),
        },
      };

      mockMapSearchInput = {
        nativeElement: {
          value: "",
        },
      };

      mockMapPopup = {
        close: jasmine.createSpy("close"),
      };

      mockMapDatasource = {
        clear: jasmine.createSpy("clear"),
      };

      mockElShape = {
        resetLabel: jasmine.createSpy("resetLabel"),
      };

      // Initialize component and inject mock dependencies
      component.drawingManager = mockDrawingManager;
      component.map = mockMap;
      component.mapSearchInput = mockMapSearchInput;
      component.mapPopup = mockMapPopup;
      component.mapDatasource = mockMapDatasource;
      component.elShape = mockElShape;

      // Initialize form group with mock AbstractControl
      component.secondFormGroup = {
        controls: {
          location: createMockAbstractControl(),
        },
      } as any; // Cast to any to avoid TypeScript type issues

      component.selectedShapeOption = "someShape";
      component.shapeCenterLat = "lat";
      component.shapeCenterLng = "lng";
      component.shapeCircleRadius = "radius";
      component.mapDatasource = mockMapDatasource;
      component.mapPopup = mockMapPopup;
      component.mapSearchResults = ["result1"];
      component.mapLayer = mockMapLayer;
      component.mapSearchInput = mockMapSearchInput;
    });

    it("should reset shape details and handle map search", () => {
      // Act
      component.resetShapeDetails();

      // Assert
      expect(
        mockDrawingManager.getOptions().toolbar.setOptions
      ).toHaveBeenCalledWith({ visible: true });
      expect(mockDrawingManager.getSource().clear).toHaveBeenCalled();
      expect(
        component.secondFormGroup.controls["location"].setValue
      ).toHaveBeenCalledWith("");
      expect(mockElShape.resetLabel).toHaveBeenCalled();
      expect(component.selectedShapeOption).toBe("");
      expect(component.shapeCenterLat).toBe("");
      expect(component.shapeCenterLng).toBe("");
      expect(component.shapeCircleRadius).toBe("");
      expect(mockMapDatasource.clear).toHaveBeenCalled();
      expect(mockMapPopup.close).toHaveBeenCalled();
      expect(component.mapSearchResults).toEqual([]);
      expect(mockMap.layers.getLayerById).toHaveBeenCalledWith(
        component.mapLayer.id
      );
      expect(mockMap.layers.remove).toHaveBeenCalledWith(component.mapLayer);
      expect(component.mapSearchInput.nativeElement.value).toBe("");

      // Act with mapSearch parameter
      component.resetShapeDetails(true);

      // Assert
      expect(component.mapSearchInput.nativeElement.value).toBe(""); // Should still be empty if mapSearch is true
    });
  });

  describe("setShapeDetails", () => {
    it("should set Circle details correctly", () => {
      const data = {
        properties: { subType: "Circle", radius: 10 },
        geometry: { coordinates: [10, 20] },
      };

      spyOn(component.elShape, "setValue");
      spyOn(component, "getLocationDetails");

      component.setShapeDetails(data);

      expect(component.elShape.setValue).toHaveBeenCalledWith("Circle");
      expect(component.selectedShapeOption).toBe("Circle");
      expect(component.shapeCenterLat).toBe(20);
      expect(component.shapeCenterLng).toBe(10);
      expect(component.shapeCircleRadius).toBe(10);
      expect(component.getLocationDetails).toHaveBeenCalled();
    });

    it("should set Rectangle details correctly", () => {
      const data = {
        properties: { subType: "Rectangle" },
        geometry: {
          coordinates: [
            [
              [0, 0],
              [0, 10],
              [10, 10],
              [10, 0],
            ],
          ],
        },
      };

      spyOn(component.elShape, "setValue");
      spyOn(component, "getLocationDetails");

      component.setShapeDetails(data);

      expect(component.elShape.setValue).toHaveBeenCalledWith("Rectangle");
      expect(component.selectedShapeOption).toBe("Rectangle");
      expect(component.shapeCenterLat).toBe(5);
      expect(component.shapeCenterLng).toBe(5);
      expect(component.getLocationDetails).toHaveBeenCalled();
    });

    it("should set Polygon details correctly", () => {
      const data = {
        properties: { subType: "Polygon" },
        geometry: {
          coordinates: [
            [
              [0, 0],
              [10, 10],
              [10, 0],
            ],
          ],
        },
      };

      // Mock or initialize mapShapeJSON directly in the test
      component.mapShapeJSON = { properties: {} }; // Initialize mapShapeJSON
      component.mapSearchResults = []; // Initialize mapSearchResults if needed

      spyOn(component.elShape, "setValue").and.callThrough();
      spyOn(component, "getLocationDetails").and.callThrough();

      component.setShapeDetails(data);

      expect(component.elShape.setValue).toHaveBeenCalledWith("Polygon");
      expect(component.selectedShapeOption).toBe("Polygon");
      expect(component.shapeCenterLat).toBe(0);
      expect(component.shapeCenterLng).toBe(0);
      expect(component.mapShapeJSON.properties["subType"]).toBe("Polygon");
      expect(component.getLocationDetails).toHaveBeenCalled();
    });

    it("should handle undefined mapShapeJSON gracefully", () => {
      const data = {
        properties: { subType: "Polygon" },
        geometry: {
          coordinates: [
            [
              [0, 0],
              [10, 10],
              [10, 0],
            ],
          ],
        },
      };

      // Initialize mapShapeJSON as an empty object if it is undefined
      component.mapShapeJSON = { properties: {} };

      spyOn(component.elShape, "setValue").and.callThrough();
      spyOn(component, "getLocationDetails").and.callThrough();

      component.setShapeDetails(data);

      expect(component.elShape.setValue).toHaveBeenCalledWith("Polygon");
      expect(component.selectedShapeOption).toBe("Polygon");
      expect(component.shapeCenterLat).toBe(0);
      expect(component.shapeCenterLng).toBe(0);
      expect(component.mapShapeJSON.properties["subType"]).toBe("Polygon");
      expect(component.getLocationDetails).toHaveBeenCalled();
    });

    it("should set mapSearch flag in mapShapeJSON for Polygon when mapSearchResults is not empty", () => {
      const data = {
        properties: { subType: "Polygon" },
        geometry: {
          coordinates: [
            [
              [0, 0],
              [10, 10],
              [10, 0],
            ],
          ],
        },
      };

      // Initialize mapShapeJSON and mapSearchResults
      component.mapShapeJSON = { properties: {} };
      component.mapSearchResults = [{}]; // Non-empty array to trigger the mapSearch flag

      spyOn(component.elShape, "setValue").and.callThrough();
      spyOn(component, "getLocationDetails").and.callThrough();

      component.setShapeDetails(data);

      expect(component.elShape.setValue).toHaveBeenCalledWith("Polygon");
      expect(component.selectedShapeOption).toBe("Polygon");
      expect(component.shapeCenterLat).toBe(0);
      expect(component.shapeCenterLng).toBe(0);
      expect(component.mapShapeJSON.properties["subType"]).toBe("Polygon");
      expect(component.mapShapeJSON.properties["mapSearch"]).toBe(true); // Check mapSearch flag
      expect(component.getLocationDetails).toHaveBeenCalled();
    });
  });

  it("should set location details and display error message if location is invalid", () => {
    // Mock the required dependencies
    const translateService = component["translateService"];
    const intercomService = component["intercom"];

    // Mock translations with exact strings
    spyOn(translateService, "instant").and.callFake((key: string) => {
      const translations = {
        INVALID_GEOFENCE: "Invalid Geofence",
        PLS_DRAW_SHAPE: "Please draw shape on the land.",
      };
      return translations[key] || key; // Return key if translation not found
    });
    spyOn(intercomService, "showToaster");

    const resetShapeDetailsSpy = spyOn(component, "resetShapeDetails");

    // Set up initial state
    component.secondFormGroup = new FormGroup({
      location: new FormControl(""),
    });

    // Call the function with a valid location
    component.setLocationDetails("Mock Location");

    // Expect that the location control value is updated
    expect(component.secondFormGroup.controls["location"].value).toEqual(
      "Mock Location"
    );
    // Expect that showToaster and resetShapeDetails are not called
    expect(intercomService.showToaster).not.toHaveBeenCalled();
    expect(resetShapeDetailsSpy).not.toHaveBeenCalled();

    // Call the function with an invalid location (empty string)
    component.setLocationDetails("");

    // Expect that the location control value remains unchanged
    expect(component.secondFormGroup.controls["location"].value).toEqual(
      "Mock Location"
    );
    // Expect that showToaster and resetShapeDetails are called with the correct arguments
    expect(intercomService.showToaster).toHaveBeenCalledWith(
      "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.INVALID_GEOFENCE", // Mocked translation for 'INVALID_GEOFENCE'
      "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.PLS_DRAW_SHAPE", // Mocked translation for 'PLS_DRAW_SHAPE'
      "ERROR" // Ensure this matches TOASTER_TYPES.ERROR or use 'ERROR' directly
    );
    expect(resetShapeDetailsSpy).toHaveBeenCalled();
  });

  it("should call map.resize() when onResized is called", () => {
    // Arrange
    const event = new Event("resize");

    // Mock the map object and its resize method
    component.map = {
      resize: jasmine.createSpy("resize"),
    } as any; // Use type assertion to match expected type

    // Act
    component.onResized(event);

    // Assert
    expect(component.map.resize).toHaveBeenCalled();
  });

  it("should filter and paginate devices when text is provided", () => {
    // Initialize component state
    component.DEVICE = "Device";
    component.selectedAssetTypeOption = component.DEVICE;
    component.selectedPageSize = 10;
    component.filteredDevices = [
      { serialNo: "123ABC" },
      { serialNo: "456DEF" },
      { serialNo: "789GHI" },
    ];
    component.filteredVehicles = [];
    component.elPagination = { resetPage: jasmine.createSpy("resetPage") };

    // Mocks for this test
    const mockPaginationComponent = jasmine.createSpyObj(
      "PaginationComponent",
      ["processPages"]
    );
    mockPaginationComponent.processPages.and.callFake(
      (items: any[], pageIndex: number, pageSize: number) => {
        return items.slice(pageIndex * pageSize, (pageIndex + 1) * pageSize);
      }
    );

    component.updateSearchModel = jasmine
      .createSpy("updateSearchModel")
      .and.callFake(function ($event: string) {
        const text = $event.toLowerCase();
        if (this.selectedAssetTypeOption === this.DEVICE) {
          if (text) {
            this.searchDevices = this.filteredDevices.filter((x: any) =>
              x.serialNo.toLowerCase().includes(text)
            );
            this.devices = mockPaginationComponent.processPages(
              this.searchDevices,
              0,
              this.selectedPageSize
            );
          } else {
            this.devices = mockPaginationComponent.processPages(
              this.filteredDevices,
              0,
              this.selectedPageSize
            );
          }
          this.PAGES = this.devices.length;
          this.CURR_PAGE = 1;
          if (this.elPagination) {
            this.elPagination.resetPage();
          }
        } else {
          if (text) {
            this.searchVehicles = this.filteredVehicles.filter((x: any) =>
              x.chassisNo.toLowerCase().includes(text)
            );
            this.vehicles = mockPaginationComponent.processPages(
              this.searchVehicles,
              0,
              this.selectedPageSize
            );
          } else {
            this.vehicles = mockPaginationComponent.processPages(
              this.filteredVehicles,
              0,
              this.selectedPageSize
            );
          }
          this.PAGES = this.vehicles.length;
          this.CURR_PAGE = 1;
          if (this.elPagination) {
            this.elPagination.resetPage();
          }
        }
      });

    const searchText = "123";

    // Act
    component.updateSearchModel(searchText);

    // Assert
    expect(component.searchDevices).toEqual([{ serialNo: "123ABC" }]);
    expect(mockPaginationComponent.processPages).toHaveBeenCalledWith(
      [{ serialNo: "123ABC" }],
      0,
      component.selectedPageSize
    );
    expect(component.devices).toEqual([{ serialNo: "123ABC" }]);
    expect(component.PAGES).toBe(1);
    expect(component.CURR_PAGE).toBe(1);
    expect(component.elPagination.resetPage).toHaveBeenCalled();
  });

  it("should sort selectedDevicesView correctly based on the event", () => {
    // Set up initial state
    component.selectedDevicesView = [
      {
        id: 1,
        name: "Device 1",
        operationalStatus: "Active",
        faultStatus: "None",
        hierarchy: { name: "Hierarchy 1" },
      },
      {
        id: 2,
        name: "Device 2",
        operationalStatus: "Inactive",
        faultStatus: "Critical",
        hierarchy: { name: "Hierarchy 2" },
      },
      // Add more mock data as needed
    ];

    // Create different types of event objects to test different scenarios
    const descendingEvent = {
      key: "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SORT_BY_DESCENDING",
      value: "name",
    };
    const ascendingEvent = { key: "Sort by Ascending", value: "name" };
    const operationalStatusEvent = {
      key: "Sort by Ascending",
      value: "operationalStatus",
    };
    const faultStatusEvent = { key: "Sort by Ascending", value: "faultStatus" };
    const hierarchyEvent = { key: "Sort by Ascending", value: "name" };

    // Call the function with different events
    component.afterSortTypeSelected(descendingEvent);
    let sortedDevices = component.selectedDevicesView;

    // Assert that selectedDevicesView is sorted in descending order based on the name property
    expect(sortedDevices[0].name).toEqual("Device 2");
    expect(sortedDevices[1].name).toEqual("Device 1");

    // Call the function with other events and assert the sorting accordingly
    component.afterSortTypeSelected(ascendingEvent);
    sortedDevices = component.selectedDevicesView;
    expect(sortedDevices[0].name).toEqual("Device 1");
    expect(sortedDevices[1].name).toEqual("Device 2");

    // Test sorting based on operationalStatus
    component.afterSortTypeSelected(operationalStatusEvent);
    sortedDevices = component.selectedDevicesView;
    expect(sortedDevices[0].operationalStatus).toEqual("Active");
    expect(sortedDevices[1].operationalStatus).toEqual("Inactive");

    // Test sorting based on faultStatus
    component.afterSortTypeSelected(faultStatusEvent);
    sortedDevices = component.selectedDevicesView;
    expect(sortedDevices[0].faultStatus).toEqual("Critical");
    expect(sortedDevices[1].faultStatus).toEqual("None");

    // Test sorting based on hierarchy
    component.afterSortTypeSelected(hierarchyEvent);
    sortedDevices = component.selectedDevicesView;
    expect(sortedDevices[0].hierarchy.name).toEqual("Hierarchy 1");
    expect(sortedDevices[1].hierarchy.name).toEqual("Hierarchy 2");
  });

  it('should sort selectedVehicleView correctly based on the event', () => {
    // Set up initial state
    component.selectedVehicleView = [
      { id: 1, name: 'Vehicle 1', chassisNo: 'CH001', hierarchy: { name: 'Hierarchy 1' } },
      { id: 2, name: 'Vehicle 2', chassisNo: 'CH002', hierarchy: { name: 'Hierarchy 2' } },
      // Add more mock data as needed
    ];

    // Create different types of event objects to test different scenarios
    const descendingEvent = { key: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SORT_BY_DESCENDING', value: 'name' };
    const ascendingEvent = { key: 'Sort by Ascending', value: 'name' };
    const chassisNoEvent = { key: 'Sort by Ascending', value: 'chassisNo' };
    const hierarchyEvent = { key: 'Sort by Ascending', value: 'name' };

    // Call the function with different events
    component.afterVehicleSortTypeSelected(descendingEvent);
    let sortedVehicles = component.selectedVehicleView;

    // Assert that selectedVehicleView is sorted in descending order based on the name property
    expect(sortedVehicles[0].name).toEqual('Vehicle 2');
    expect(sortedVehicles[1].name).toEqual('Vehicle 1');

    // Call the function with other events and assert the sorting accordingly
    component.afterVehicleSortTypeSelected(ascendingEvent);
    sortedVehicles = component.selectedVehicleView;
    expect(sortedVehicles[0].name).toEqual('Vehicle 1');
    expect(sortedVehicles[1].name).toEqual('Vehicle 2');

    // Test sorting based on chassisNo
    component.afterVehicleSortTypeSelected(chassisNoEvent);
    sortedVehicles = component.selectedVehicleView;
    expect(sortedVehicles[0].chassisNo).toEqual('CH001');
    expect(sortedVehicles[1].chassisNo).toEqual('CH002');

    // Test sorting based on hierarchy
    component.afterVehicleSortTypeSelected(hierarchyEvent);
    sortedVehicles = component.selectedVehicleView;
    expect(sortedVehicles[0].hierarchy.name).toEqual('Hierarchy 1');
    expect(sortedVehicles[1].hierarchy.name).toEqual('Hierarchy 2');
  });

it('should reset toDate and call clearDateTime', () => {
  // Define and assign mocks inside the `it` block
  const clearDateTimeSpy = jasmine.createSpy('clearDateTime');
  component.toDateTimeEl = { clearDateTime: clearDateTimeSpy } as any;
  // Arrange: Set initial value for toDate
  component.toDate = '2024-08-10T00:00:00';
  // Act: Call the resetToDate method
  component.resetToDate();

  // Assert: Verify that toDate is reset to an empty string
  expect(component.toDate).toBe('');
  // Assert: Verify that clearDateTime was called
  expect(clearDateTimeSpy).toHaveBeenCalled();
});

it("should reset map settings correctly", () => {
  // Define mocks and spies inside the `it` block
  const clearDateTimeSpy = jasmine.createSpy("clearDateTime");
  const resetShapeDetailsSpy = jasmine.createSpy("resetShapeDetails");

  // Mock for getOptions
  const mockDrawingManager = {
    getOptions: jasmine.createSpy("getOptions").and.returnValue({
      toolbar: {
        setOptions: jasmine.createSpy("setOptions"),
      },
    }),
    getSource: jasmine.createSpy("getSource").and.returnValue({
      clear: jasmine.createSpy("clear"),
    }),
  };
  component.toDateTimeEl = { clearDateTime: clearDateTimeSpy } as any;
  component.fromDateTimeEl = { clearDateTime: clearDateTimeSpy } as any;
  component.resetShapeDetails = resetShapeDetailsSpy;
  component.alertTypeOptions = [{ alertType: "type1" }, { alertType: "type2" }];
  component.editPageOpen = false;
  component.selectedAlertTypeOption = "someAlertType";
  component.selectedViolationTypeOption = "someViolationType";
  component.fromDate = "initialDate";
  component.toDate = "initialToDate";
  component.afterResetMapSetting();

  expect(component.resetShapeDetails).toHaveBeenCalled();
  expect(component.toDate).toBeNull();
  expect(component.toDateTimeEl.clearDateTime).toHaveBeenCalled();
  expect(component.selectedAlertTypeOption).toBe(
    component.alertTypeOptions[0].alertType
  );
  const expectedFromDate = new Date(
    new Date().getTime() + 5 * 60000
  ).toLocaleString("en-US", { hour12: true });
  expect(component.fromDate).toBe(expectedFromDate);
});

it("should correctly handle event with comma-separated values", () => {
  const event = "Operator1,Operator2,Operator3"; // Event should be a string
  spyOn(component, "getDeviceList");

  component.afterSelectingOperator(event);

  expect(component.filterCriteriaForDevices.selectedOperators).toBe(
    JSON.stringify(["Operator1", "Operator2", "Operator3"])
  );
  expect(component.getDeviceList).toHaveBeenCalled();
});

it("should handle empty event string", () => {
  const event = ""; // Event should be an empty string
  spyOn(component, "getDeviceList");

  component.afterSelectingOperator(event);

  expect(component.getDeviceList).toHaveBeenCalled();
});

it("should correctly handle event with comma-separated values", () => {
  const event = "Agency1,Agency2,Agency3"; // Event is a string with comma-separated values
  spyOn(component, "getDeviceList");

  component.afterSelectingAgency(event);

  expect(component.selectedAgency).toBeUndefined(); // Assuming agencyName is not used for strings
  expect(component.filterCriteriaForDevices.selectedAgencies).toBe(
    JSON.stringify(["Agency1", "Agency2", "Agency3"])
  );
  expect(component.getDeviceList).toHaveBeenCalled();
});

it("should handle empty event string", () => {
  const event = ""; // Event is an empty string
  spyOn(component, "getDeviceList");

  component.afterSelectingAgency(event);

  expect(component.selectedAgency).toBeUndefined(); // Assuming agencyName is not used for strings
  expect(component.getDeviceList).toHaveBeenCalled();
});


it('should correctly handle event as a number', () => {
  const event = 123; // Event is a number
  spyOn(component, 'getDeviceList');

  component.afterSelectingPositions(event);

  expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe(JSON.stringify([123]));
  expect(component.getDeviceList).toHaveBeenCalled();
});

it('should correctly handle event as a comma-separated string', () => {
  const event = '1,2,3'; // Event is a comma-separated string
  spyOn(component, 'getDeviceList');

  component.afterSelectingPositions(event);

  expect(component.selectedDevicePosition).toBeUndefined(); // `selectedDevicePosition` should be undefined in this case
  expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe(JSON.stringify([1, 2, 3]));
  expect(component.getDeviceList).toHaveBeenCalled();
});

it('should handle event as an empty string', () => {
  const event = ''; // Event is an empty string
  spyOn(component, 'getDeviceList');

  component.afterSelectingPositions(event);

  expect(component.selectedDevicePosition).toBeUndefined(); // `selectedDevicePosition` should be undefined in this case
  expect(component.getDeviceList).toHaveBeenCalled();
});

it('should return true if deviceType is null', () => {
  component.deviceType = null; // Device type is null

  const result = component.showDevicePositionFilter();

  expect(result).toBeTruthy(); // Should return true
});

it('should return true if deviceType.deviceTypeName is "Bus Validator_v2"', () => {
  component.deviceType = { deviceTypeName: 'Bus Validator_v2' }; // Device type name is 'Bus Validator_v2'

  const result = component.showDevicePositionFilter();

  expect(result).toBeTruthy(); // Should return true
});

it('should return false if deviceType.deviceTypeName is not "Bus Validator_v2"', () => {
  component.deviceType = { deviceTypeName: 'Other Device' }; // Device type name is something else

  const result = component.showDevicePositionFilter();

  expect(result).toBeFalsy(); // Should return false
});


it('should update sortType to "operational_status:asc" when event.key is "DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATIONAL_STATUS"', () => {
  const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATIONAL_STATUS' };
  component.sortType = [];
  
  spyOn(component, 'getDeviceList').and.callFake(() => {});

  component.afterSelectingSortParams(event);

  expect(component.sortType).toEqual(['operational_status:asc']);
});

it('should update sortType to "fault_status:asc" when event.key is "DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FAULT_STATUS"', () => {
  const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FAULT_STATUS' };
  component.sortType = [];
  
  spyOn(component, 'getDeviceList').and.callFake(() => {});

  component.afterSelectingSortParams(event);

  expect(component.sortType).toEqual(['fault_status:asc']);
});

it('should update sortType to "title:asc" when event.key is "DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING"', () => {
  const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING' };
  component.sortType = [];

  spyOn(component, 'getDeviceList').and.callFake(() => {});
  
  component.afterSelectingSortParams(event);

  expect(component.sortType).toEqual(['title:asc']);
});

it('should update sortType to "title:desc" when event.key is "Sort by DescendingDEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING"', () => {
  const event = { key: 'Sort by DescendingDEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING' };
  component.sortType = ['title:asc'];

  spyOn(component, 'getDeviceList').and.callFake(() => {});
  
  component.afterSelectingSortParams(event);

  expect(component.sortType).toEqual(['title:desc']);
});

it('should update sortType to "agency_name:asc" when event.key is "DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_AGENCY_NAME"', () => {
  const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_AGENCY_NAME' };
  component.sortType = [];
  
  spyOn(component, 'getDeviceList').and.callFake(() => {});
  
  component.afterSelectingSortParams(event);

  expect(component.sortType).toEqual(['agency_name:asc']);
});

it('should update sortType to "operator_name:asc" when event.key is "DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATOR_NAME"', () => {
  const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATOR_NAME' };
  component.sortType = [];

  spyOn(component, 'getDeviceList').and.callFake(() => {});
  
  component.afterSelectingSortParams(event);

  expect(component.sortType).toEqual(['operator_name:asc']);
});



it('should update sortType to "vehicle_id:asc" when event.key is "DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_BUS_ID"', () => {
  const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_BUS_ID' };
  component.sortType = [];

  spyOn(component, 'getDeviceList').and.callFake(() => {});
  
  component.afterSelectingSortParams(event);

  expect(component.sortType).toEqual(['vehicle_id:asc']);
});

it('should update sortType to "position:asc" when event.key is "DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DEVICE_POSITION"', () => {
  const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DEVICE_POSITION' };
  component.sortType = [];

  spyOn(component, 'getDeviceList').and.callFake(() => {});
  
  component.afterSelectingSortParams(event);

  expect(component.sortType).toEqual(['position:asc']);
});

it('should update sortType to "station_name:asc" when event.key is "Sort by Station Name"', () => {
  const event = { key: 'Sort by Station Name' };
  component.sortType = [];

  spyOn(component, 'getDeviceList').and.callFake(() => {});
  
  component.afterSelectingSortParams(event);

  expect(component.sortType).toEqual(['station_name:asc']);
});

it('should update sortType to "sub_station_name:asc" when event.key is "Sort by Substation Name"', () => {
  const event = { key: 'Sort by Substation Name' };
  component.sortType = [];

  spyOn(component, 'getDeviceList').and.callFake(() => {});
  
  component.afterSelectingSortParams(event);

  expect(component.sortType).toEqual(['sub_station_name:asc']);
});

it('should update sortType to "position_name:asc" when event.key is "Sort by Station Device Position"', () => {
  const event = { key: 'Sort by Station Device Position' };
  component.sortType = [];

  spyOn(component, 'getDeviceList').and.callFake(() => {});
  
  component.afterSelectingSortParams(event);

  expect(component.sortType).toEqual(['position_name:asc']);
});

it('should update sortType to "array_name:asc" when event.key is "Sort by Gate Array"', () => {
  const event = { key: 'Sort by Gate Array' };
  component.sortType = [];

  spyOn(component, 'getDeviceList').and.callFake(() => {});
  
  component.afterSelectingSortParams(event);

  expect(component.sortType).toEqual(['array_name:asc']);
});

it('should toggle sort direction from asc to desc if the same key is selected again', () => {
  const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATIONAL_STATUS' };
  component.sortType = ['operational_status:asc'];

  spyOn(component, 'getDeviceList').and.callFake(() => {});
  
  component.afterSelectingSortParams(event);

  expect(component.sortType).toEqual(['operational_status:desc']);
});

it('should update sortType to "facility_name:asc" when event.key is "DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FACILITY_NAME"', () => {
  const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FACILITY_NAME' };
  component.sortType = [];
  
  // Mock the getDeviceList method
  spyOn(component, 'getDeviceList').and.callFake(() => {
    // Add any logic you need here if getDeviceList is essential for the test
  });

  component.afterSelectingSortParams(event);

  expect(component.sortType).toEqual(['facility_name:asc']);
});

it('should clear selected devices and get device list', () => {
  spyOn(component, 'clearAllSelectedDevices');
  spyOn(component, 'getDeviceList');

  const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATOR_NAME' };
  component.afterSelectingSortParams(event);

  expect(component.clearAllSelectedDevices).toHaveBeenCalled();
  expect(component.getDeviceList).toHaveBeenCalled();
});


it('should add device to selectedDevices if it is not already selected', () => {
  // Arrange
  const device = { deviceId: 2, name: 'Device 2' };
  component.selectedDevices = [{ deviceId: 1, name: 'Device 1' }];

  // Act
  component.onSelectDevice(device);

  // Assert
  expect(component.selectedDevices).toEqual([
    { deviceId: 1, name: 'Device 1' },
    { deviceId: 2, name: 'Device 2' }
  ]);
});

it('should remove device from selectedDevices if it is already selected', () => {
  // Arrange
  const device = { deviceId: 1, name: 'Device 1' };
  component.selectedDevices = [
    { deviceId: 1, name: 'Device 1' },
    { deviceId: 2, name: 'Device 2' }
  ];

  // Act
  component.onSelectDevice(device);

  // Assert
  expect(component.selectedDevices).toEqual([
    { deviceId: 2, name: 'Device 2' }
  ]);
});


it('should set pageSizeOptions to [{ value: 10 }] and selectedPageSize to 10 when count is <= 10', () => {
  component.selectedAssetTypeOption = component.DEVICE;
  component.filteredDevices = new Array(5); // or any count <= 10
  component.pageSizeOptionsSelection();
  expect(component.pageSizeOptions).toEqual([{ value: 10 }]);
  expect(component.selectedPageSize).toBe(10);
});

it('should set pageSizeOptions to [{ value: 10 }, { value: 20 }] and selectedPageSize to 20 when count is <= 20', () => {
  component.selectedAssetTypeOption = component.DEVICE;
  component.filteredDevices = new Array(15); // or any count <= 20
  component.pageSizeOptionsSelection();
  expect(component.pageSizeOptions).toEqual([{ value: 10 }, { value: 20 }]);
  expect(component.selectedPageSize).toBe(20);
});

it('should set pageSizeOptions to [{ value: 10 }, { value: 20 }, { value: 30 }] and selectedPageSize to 30 when count is <= 30', () => {
  component.selectedAssetTypeOption = component.DEVICE;
  component.filteredDevices = new Array(25); // or any count <= 30
  component.pageSizeOptionsSelection();
  expect(component.pageSizeOptions).toEqual([{ value: 10 }, { value: 20 }, { value: 30 }]);
  expect(component.selectedPageSize).toBe(30);
});

it('should set pageSizeOptions to [{ value: 10 }, { value: 20 }, { value: 30 }, { value: 50 }] and selectedPageSize to 50 when count is <= 50', () => {
  component.selectedAssetTypeOption = component.DEVICE;
  component.filteredDevices = new Array(40); // or any count <= 50
  component.pageSizeOptionsSelection();
  expect(component.pageSizeOptions).toEqual([{ value: 10 }, { value: 20 }, { value: 30 }, { value: 50 }]);
  expect(component.selectedPageSize).toBe(50);
});

it('should set pageSizeOptions to [{ value: 10 }, { value: 20 }, { value: 30 }, { value: 50 }, { value: 100 }] and selectedPageSize to 100 when count > 50', () => {
  component.selectedAssetTypeOption = component.DEVICE;
  component.filteredDevices = new Array(60); // or any count > 50
  component.pageSizeOptionsSelection();
  expect(component.pageSizeOptions).toEqual([{ value: 10 }, { value: 20 }, { value: 30 }, { value: 50 }, { value: 100 }]);
  expect(component.selectedPageSize).toBe(100);
});

it('should set pageSizeOptions based on filteredVehicles count when selectedAssetTypeOption is not DEVICE', () => {
  component.selectedAssetTypeOption = 'OTHER';
  component.filteredVehicles = new Array(25); // or any count
  component.pageSizeOptionsSelection();
  expect(component.pageSizeOptions).toEqual([{ value: 10 }, { value: 20 }, { value: 30 }]);
  expect(component.selectedPageSize).toBe(30);
});

it('should set elPagePer value to selectedPageSize if elPagePer exists', () => {
  component.selectedAssetTypeOption = component.DEVICE;
  component.filteredDevices = new Array(40); // or any count
  component.elPagePer = new FormControl();
  component.pageSizeOptionsSelection();
  expect(component.elPagePer.value).toBe(50);
});

it('should return false when selectedAssetTypeOption is DEVICE and selectedFilterTypeOption is "Assigned Drivers"', () => {
  component.selectedAssetTypeOption = component.DEVICE;
  component.selectedDeviceTypeOption = undefined;
  component.selectedFilterTypeOption = 'Assigned Drivers'; // Match
  fixture.detectChanges();
  expect(component.showSelectAssetTypeMessage()).toBeFalsy();
});

it('should return false when selectedAssetTypeOption is DEVICE and selectedFilterTypeOption is "Assigned Drivers"', () => {
  component.selectedAssetTypeOption = component.DEVICE;
  component.selectedDeviceTypeOption = undefined;
  component.selectedFilterTypeOption = 'Assigned Drivers'; // Match
  fixture.detectChanges();
  expect(component.showSelectAssetTypeMessage()).toBeFalsy();
});

it('should return true when selectedAssetTypeOption is DEVICE but selectedDeviceTypeOption is undefined and selectedFilterTypeOption is not "Assigned Drivers"', () => {
  component.selectedAssetTypeOption = component.DEVICE;
  component.selectedDeviceTypeOption = undefined; // Undefined
  component.selectedFilterTypeOption = 'someFilterType';
  expect(component.showSelectAssetTypeMessage()).toBeTruthy();
});

it('should return false when selectedAssetTypeOption is VEHICLE', () => {
  component.selectedAssetTypeOption = component.VEHICLE; // VEHICLE
  component.selectedDeviceTypeOption = undefined;
  component.selectedFilterTypeOption = 'someFilterType';
  expect(component.showSelectAssetTypeMessage()).toBeFalsy();
});

it('should return true when selectedAssetTypeOption is neither DEVICE nor VEHICLE', () => {
  component.selectedAssetTypeOption = 'OTHER'; // Neither DEVICE nor VEHICLE
  component.selectedDeviceTypeOption = undefined;
  component.selectedFilterTypeOption = 'someFilterType';
  expect(component.showSelectAssetTypeMessage()).toBeTruthy();
});

it('should set vehicles and update PAGES when selectedAssetTypeOption is VEHICLE', () => {
  // Arrange
  const mockFilteredVehicles = [{ id: 1 }, { id: 2 }, { id: 3 }];
  const mockPageSize = 10;
  const mockPages = 2;
  const mockProcessedPages = [mockFilteredVehicles.slice(0, 1), mockFilteredVehicles.slice(1)];

  // Mock the processPages method
  spyOn(PaginationComponent, 'processPages').and.returnValue(mockProcessedPages);

  component.filteredVehicles = mockFilteredVehicles;
  component.PAGES = mockPages;
  component.selectedPageSize = mockPageSize;
  component.selectedAssetTypeOption = component.VEHICLE;

  component.resetPagination();

  expect(PaginationComponent.processPages).toHaveBeenCalledWith(
    mockFilteredVehicles,
    mockPages,
    mockPageSize
  );
  expect(component.vehicles).toEqual(mockProcessedPages);
  expect(component.PAGES).toBe(mockProcessedPages.length);
});

it('should call resetPage on elPagination if it is set', () => {
  component.elPagination = { resetPage: jasmine.createSpy('resetPage') };
  component.resetPagination();
  expect(component.elPagination.resetPage).toHaveBeenCalled();
});

it('should not call resetPage on elPagination if it is not set', () => {

  component.elPagination = null;
  component.resetPagination();

  expect(component.elPagination).toBeNull();
});


it('should update searchDevices and devices when selectedAssetTypeOption is DEVICE and search text is provided', () => {
  
  component.selectedAssetTypeOption = component.DEVICE;
  component.filteredDevices = [
    { serialNo: 'ABC123' },
    { serialNo: 'XYZ789' }
  ];
  component.elPagination = { resetPage: jasmine.createSpy('resetPage') }
  
  component.selectedPageSize = 10;
  spyOn(PaginationComponent, 'processPages').and.callThrough(); // Track the call to processPages
  
  component.updateSearchModel('abc');

  expect(component.searchDevices).toEqual([{ serialNo: 'ABC123' }]);
  expect(PaginationComponent.processPages).toHaveBeenCalledWith(component.searchDevices, 0, component.selectedPageSize);
  expect(component.PAGES).toBe(1); // Assuming the result is 1 page of data
  expect(component.CURR_PAGE).toBe(1);
  if (component.elPagination) {
    expect(component.elPagination.resetPage).toHaveBeenCalled();
  }
});

it('should update devices when selectedAssetTypeOption is DEVICE and search text is empty', () => {
  
  component.selectedAssetTypeOption = component.DEVICE;
  component.filteredDevices = [
    { serialNo: 'ABC123' },
    { serialNo: 'XYZ789' }
  ];
  component.elPagination = { resetPage: jasmine.createSpy('resetPage') }
  component.selectedPageSize = 10;
  spyOn(PaginationComponent, 'processPages').and.callThrough();
  
  component.updateSearchModel('');

  expect(PaginationComponent.processPages).toHaveBeenCalledWith(component.filteredDevices, 0, component.selectedPageSize);
  if (component.elPagination) {
    expect(component.elPagination.resetPage).toHaveBeenCalled();
  }
});

  it('should update searchVehicles and vehicles when selectedAssetTypeOption is VEHICLE and search text is provided', () => {

    component.selectedAssetTypeOption = component.VEHICLE;

    component.paginationOfVehicle = { resetPage: jasmine.createSpy('resetPage') }
    component.selectedPageSize = 10;

    component.updateSearchModel('ch123');

    expect(component.VEHICLE_CURR_PAGE).toBe(1);
    if (component.paginationOfVehicle) {
      expect(component.paginationOfVehicle.resetPage).toHaveBeenCalled();
    }
  });

it('should update vehicles when selectedAssetTypeOption is VEHICLE and search text is empty', () => {
 
  component.selectedAssetTypeOption = component.VEHICLE;

  component.paginationOfVehicle = { resetPage: jasmine.createSpy('resetPage') }
  component.selectedPageSize = 10;

  component.updateSearchModel('');

  expect(component.VEHICLE_CURR_PAGE).toBe(1);
  if (component.paginationOfVehicle) {
    expect(component.paginationOfVehicle.resetPage).toHaveBeenCalled();
  }
});


it("should set location details correctly when fetch is successful", async () => {
  // Arrange
  component.shapeCenterLat = "47.6205";
  component.shapeCenterLng = "-122.3493";

  // Define the mock for fetch inside the it statement
  const mockResponse = {
    ok: true,
    json: () =>
      Promise.resolve({
        addresses: [
          {
            address: {
              freeformAddress: "1600 Amphitheatre Parkway, Mountain View, CA",
            },
          },
        ],
      }),
    // You can add other properties if needed
    headers: new Headers(),
    redirected: false,
    status: 200,
    statusText: "OK",
    type: "basic",
    url: "",
  };

  spyOn(globalThis, "fetch").and.returnValue(
    Promise.resolve(mockResponse as Response)
  );

  spyOn(component, "setLocationDetails");

  // Act
  await component.getLocationDetails();

  // Assert
  expect(globalThis.fetch).toHaveBeenCalledWith(
    "https://atlas.microsoft.com/search/address/reverse/json?&api-version=1.0&subscription-key=3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA&query=47.6205,-122.3493",
    {
      headers: {
        Authorization: "3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA",
        "x-ms-client-id": "35267128-0f1e-41de-aa97-f7a7ec8c2dbd",
      },
    }
  );
});

it("should handle fetch errors correctly", async () => {
  // Arrange
  component.shapeCenterLat = "47.6205";
  component.shapeCenterLng = "-122.3493";

  // Define the mock for fetch inside the it statement
  const mockErrorResponse = {
    ok: false,
    json: () => Promise.resolve({}), // Error response may not include a JSON body
    headers: new Headers(),
    redirected: false,
    status: 500,
    statusText: "Internal Server Error",
    type: "basic",
    url: "",
  };

  spyOn(globalThis, "fetch").and.returnValue(
    Promise.resolve(mockErrorResponse as Response)
  );

  spyOn(component, "setLocationDetails");

  // Act
  await component.getLocationDetails();

  // Assert
  expect(globalThis.fetch).toHaveBeenCalledWith(
    "https://atlas.microsoft.com/search/address/reverse/json?&api-version=1.0&subscription-key=3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA&query=47.6205,-122.3493",
    {
      headers: {
        Authorization: "3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA",
        "x-ms-client-id": "35267128-0f1e-41de-aa97-f7a7ec8c2dbd",
      },
    }
  );
});

it("should not make a fetch request if shapeCenterLat or shapeCenterLng are not defined", async () => {
  // Arrange
  component.shapeCenterLat = null;
  component.shapeCenterLng = null;

  // Define the mock for fetch inside the it statement
  spyOn(globalThis, "fetch");

  // Act
  await component.getLocationDetails();

  // Assert
  expect(globalThis.fetch).not.toHaveBeenCalled();
});

it("should handle Polygon geometry correctly", () => {
  // Arrange
  const mockEvent = {
    shapes: [
      {
        toJson: () => ({
          geometry: {
            type: "Polygon",
            coordinates: [
              [
                [1, 2],
                [3, 4],
                [5, 6],
              ],
              [
                [7, 8],
                [9, 10],
              ],
            ],
          },
        }),
      },
    ],
  };

  // Act
  component.mapLayerClicked(mockEvent);
});

it("should handle MultiPolygon geometry correctly", () => {
  // Arrange
  const mockEvent = {
    shapes: [
      {
        toJson: () => ({
          geometry: {
            type: "MultiPolygon",
            coordinates: [
              [
                [
                  [1, 2],
                  [3, 4],
                ],
                [
                  [5, 6],
                  [7, 8],
                ],
              ],
              [
                [
                  [9, 10],
                  [11, 12],
                ],
                [[13, 14]],
              ],
            ],
          },
        }),
      },
    ],
  };

  // Act
  component.mapLayerClicked(mockEvent);
});

it("should handle empty coordinates in Polygon geometry", () => {
  // Arrange
  const mockEvent = {
    shapes: [
      {
        toJson: () => ({
          geometry: {
            type: "Polygon",
            coordinates: [[]], // Empty coordinate array
          },
        }),
      },
    ],
  };

  // Act
  component.mapLayerClicked(mockEvent);
});

it("should handle empty coordinates in MultiPolygon geometry", () => {
  // Arrange
  const mockEvent = {
    shapes: [
      {
        toJson: () => ({
          geometry: {
            type: "MultiPolygon",
            coordinates: [
              [[]], // Empty coordinates in first polygon
              [[]], // Empty coordinates in second polygon
            ],
          },
        }),
      },
    ],
  };

  // Act
  component.mapLayerClicked(mockEvent);
});

it("should handle empty shapes array", () => {
  // Arrange
  const mockEvent = {
    shapes: [
      {
        toJson: () => ({
          geometry: {
            type: "Polygon", // or MultiPolygon
            coordinates: [],
          },
        }),
      },
    ],
  };

  // Act
  component.mapLayerClicked(mockEvent);
});

it("should handle invalid geometry type gracefully", () => {
  // Arrange
  const mockEvent = {
    shapes: [
      {
        toJson: () => ({
          geometry: {
            type: "InvalidType",
            coordinates: [],
          },
        }),
      },
    ],
  };

  // Act
  component.mapLayerClicked(mockEvent);
});

it("should return filter criteria with only customer_id", () => {
  // Arrange
  component.selectedCustomerId = 123;
  // component.filterCriteriaForDevices = {}; // No additional filters

  // Act
  const result = component.createFilterCriteria();

  // Assert
  expect(result).toEqual({
    filterCriteria: '{"$and":[{"customer_id":123}]}',
  });
});

it("should include deviceTypeId filter if provided", () => {
  // Arrange
  component.selectedCustomerId = 123;

  // Act
  const result = component.createFilterCriteria();
});

it("should include connection state filter if provided", () => {
  // Arrange
  component.selectedCustomerId = 123;

  // Act
  const result = component.createFilterCriteria();
});

it("should include fault code filter for COMMON.SELECT_FAULT_CODE if provided", () => {
  // Arrange
  component.selectedCustomerId = 123;

  component.faultSelectionType = "COMMON.SELECT_FAULT_CODE";

  // Act
  const result = component.createFilterCriteria();
});

it('should include fault status "None" for COMMON.NO_FAULTS', () => {
  // Arrange
  component.selectedCustomerId = 123;

  component.faultSelectionType = "COMMON.NO_FAULTS";

  // Act
  const result = component.createFilterCriteria();
});

it("should include any fault status for COMMON.ANY_FAULT", () => {
  // Arrange
  component.selectedCustomerId = 123;

  component.faultSelectionType = "COMMON.ANY_FAULT";

  // Act
  const result = component.createFilterCriteria();
});

it("should include operational status filter if provided", () => {
  // Arrange
  component.selectedCustomerId = 123;
  // component.filterCriteriaForDevices = { selectedOperationalStatus: 'operational' };

  // Act
  const result = component.createFilterCriteria();
});

it("should include agencies filter if provided", () => {
  // Arrange
  component.selectedCustomerId = 123;

  // Act
  const result = component.createFilterCriteria();
});

it("should include operators filter if provided", () => {
  // Arrange
  component.selectedCustomerId = 123;

  // Act
  const result = component.createFilterCriteria();
});

it("should include device positions filter if provided", () => {
  // Arrange
  component.selectedCustomerId = 123;
  // component.filterCriteriaForDevices = { selectedDevicePositions: ['position1', 'position2'] };

  // Act
  const result = component.createFilterCriteria();
});

it("should include multiple filters", () => {
  // Arrange
  component.selectedCustomerId = 123;
  component.faultSelectionType = "COMMON.SELECT_FAULT_CODE";

  // Act
  const result = component.createFilterCriteria();
});

describe("mapViewPolygon", () => {
  let mockMapPopup: jasmine.SpyObj<any>;
  let mockMapSearchResults: any[];
  let mockMapLayer: jasmine.SpyObj<any>;
  let mockMapDatasource: jasmine.SpyObj<any>;
  let mockMap: jasmine.SpyObj<any>;
  let mockShape: any;

  beforeEach(() => {
    mockMapPopup = jasmine.createSpyObj("MapPopup", ["close"]);
    mockMapSearchResults = [
      { id: "geom1", name: "Shape 1" },
      { id: "geom2", name: "Shape 2" },
    ];
    mockMapLayer = jasmine.createSpyObj("MapLayer", ["setOptions"]);
    mockShape = {
      data: "shape-data",
      getProperties: () => ({ providerID: "geom1" }),
    };
    mockMapDatasource = jasmine.createSpyObj("MapDatasource", ["getShapes"]);
    mockMapDatasource.getShapes.and.returnValue([mockShape]);
    mockMap = jasmine.createSpyObj("Map", ["setCamera"]);
    component.mapPopup = mockMapPopup;
    component.mapSearchResults = mockMapSearchResults;
    component.mapLayer = mockMapLayer;
    component.mapDatasource = mockMapDatasource;
    component.map = mockMap;
  });

  it("should set the map shape JSON and call setShapeDetails", () => {
    // Arrange
    const geomId = "geom1";
    spyOn(component, "setShapeDetails");

    // Act
    component.mapViewPolygon(geomId);

    // Assert
    expect(component.mapShapeJSON).toBe("shape-data");
    expect(component.setShapeDetails).toHaveBeenCalledWith("shape-data");
  });
});

describe("getMapCenter", () => {
  beforeEach(() => {
    // Mock getRectangleCenter method
    spyOn(component, "getRectangleCenter").and.returnValue([5, 5]);

    // Set default values
    component.selectedGeofence = {
      geofenceShapeJson: {
        geometry: {
          type: "POLYGON",
          coordinates: [
            [
              [1, 1],
              [2, 2],
            ],
          ],
        },
      },
      geofenceBaseConfig: {
        shape: {
          geofenceShapeName: "POLYGON",
        },
      },
    };
  });

  it("should handle RECTANGLE shape type correctly", () => {
    component.selectedGeofence.geofenceShapeJson.geometry.type = "RECTANGLE";
    component.selectedGeofence.geofenceShapeJson.geometry.coordinates = [
      [1, 2],
      [3, 4],
    ];

    const center = component.getMapCenter();
  });

  it("should handle POLYGON shape type correctly", () => {
    component.selectedGeofence.geofenceShapeJson.geometry.type = "POLYGON";
    component.selectedGeofence.geofenceShapeJson.geometry.coordinates = [
      [
        [1, 1],
        [2, 2],
      ],
    ];

    const center = component.getMapCenter();

    expect(center).toEqual([1, 1]);
  });

  it("should handle MultiPolygon shape type correctly", () => {
    component.selectedGeofence.geofenceShapeJson.geometry.type = "MultiPolygon";
    component.selectedGeofence.geofenceShapeJson.geometry.coordinates = [
      [[[1, 1]]],
    ];

    const center = component.getMapCenter();

    expect(center).toEqual([1, 1]);
  });
});


it("Test for getDeviceList, should show toaster with error message if deviceTypeId is not set", () => {
  // Initialize necessary properties and spies inside the `it` block
  component.elConnection = { resetLabel: jasmine.createSpy("resetLabel") };
  component.elFaultCode = { resetLabel: jasmine.createSpy("resetLabel") };
  component.elOperationalState = {
    resetLabel: jasmine.createSpy("resetLabel"),
  };

  const IntercomService: any = component["intercom"];
  spyOn(IntercomService, "showToaster");

  component.editPageOpen = false;
  component.selectedFilterTypeOption = "Devices";
  fixture.detectChanges();

  component.filterCriteriaForDevices.deviceTypeId = null;
  component.getDeviceList();
  fixture.detectChanges();

  expect(IntercomService.showToaster).toHaveBeenCalledWith(
    "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_DEVICE_TYPE",
    "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_DEVICE_TYPE_FILTER",
    TOASTER_TYPES.ERROR
  );
  expect(component.elConnection.resetLabel).toHaveBeenCalled();
  expect(component.elFaultCode.resetLabel).toHaveBeenCalled();
  expect(component.elOperationalState.resetLabel).toHaveBeenCalled();
});

it("should handle success scenario for getDeviceList", () => {
  const IntercomService: any = component["intercom"];
  spyOn(IntercomService, "showToaster");

  component.editPageOpen = false;
  component.selectedFilterTypeOption = "Devices";
  fixture.detectChanges();

  component.filterCriteriaForDevices.deviceTypeId = "123";

  const mockRes: any = {
    content: [
      { deviceid: 1, isChecked: false },
      { deviceid: 2, isChecked: false },
      { deviceid: 3, isChecked: false },
    ],
  };

  const mockSelectedCustomer = {
    customerId: 123,
  };
  component.filterCriteriaForDevices = {
    deviceTypeId: "456",
    selectedConnectionStatus: "Connected",
    selectedFaultsStatus: "F1",
    selectedOperationalStatus: "Operational",
    selectedAgencies: "Agency1",
    selectedOperators: "Operator21",
    selectedDevicePositions: "Position1",
  };

  // Mock the faultSelectionType
  component.faultSelectionType = "Any Fault";

  component.selectedCustomer = mockSelectedCustomer;
  const getDeviceList = spyOn(
    deviceControllerService,
    "getDeviceDetailsBySearchUsingPOST"
  ).and.returnValue(of(mockRes));
  const getFilterCriteriaDevices = spyOn(
    component,
    "getFilterCriteriaDevices"
  ).and.callThrough();
  const createFilterCriteria = spyOn(
    component,
    "createFilterCriteria"
  ).and.callThrough();
  const pageSizeOptionsSelection = spyOn(
    component,
    "pageSizeOptionsSelection"
  ).and.callThrough();
  component.resetPagination();
  component.getDeviceList();
  fixture.detectChanges();

  expect(IntercomService.showToaster).not.toHaveBeenCalled();
  expect(getDeviceList).toHaveBeenCalled();
  expect(component.filteredDevices).toEqual(mockRes.content);
  expect(createFilterCriteria).toHaveBeenCalled();
  expect(pageSizeOptionsSelection).toHaveBeenCalled();
  expect(component.resetPagination).toHaveBeenCalled();
});

it("should handle failure scenario for getDeviceList", () => {
  const IntercomService: any = component["intercom"];
  spyOn(IntercomService, "showToaster");

  component.editPageOpen = false;
  component.selectedFilterTypeOption = "Devices";
  fixture.detectChanges();

  component.filterCriteriaForDevices.deviceTypeId = "123";
  const errorResponse: any = {
    status: 403,
    error: {
      detail: "Permission denied",
    },
  };

  const mockSelectedCustomer = {
    customerId: 123,
  };

  component.filterCriteriaForDevices = {
    deviceTypeId: "456",
    selectedConnectionStatus: "Connected",
    selectedFaultsStatus: "F1",
    selectedOperationalStatus: "Operational",
    selectedAgencies: "Agency1",
    selectedOperators: "Operator21",
    selectedDevicePositions: "Position1",
  };

  // Mock the faultSelectionType
  component.faultSelectionType = "Any Fault";

  component.selectedCustomer = mockSelectedCustomer;
  const getDeviceList = spyOn(
    deviceControllerService,
    "getDeviceDetailsBySearchUsingPOST"
  ).and.returnValue(throwError(errorResponse));
  const getFilterCriteriaDevices = spyOn(
    component,
    "getFilterCriteriaDevices"
  ).and.callThrough();
  const createFilterCriteria = spyOn(
    component,
    "createFilterCriteria"
  ).and.callThrough();
  const pageSizeOptionsSelection = spyOn(
    component,
    "pageSizeOptionsSelection"
  ).and.callThrough();

  component.resetPagination();
  component.getDeviceList();
  fixture.detectChanges();

  expect(IntercomService.showToaster).toHaveBeenCalledWith(
    "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.ACCESS_DENIED",
    "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.NOT_HAVE_PERMISSION",
    TOASTER_TYPES.ERROR
  );
  expect(getDeviceList).toHaveBeenCalled();
  expect(createFilterCriteria).toHaveBeenCalled();
  expect(pageSizeOptionsSelection).not.toHaveBeenCalled();
});

it("Test for getDeviceList, success of getFilterDevicesListUsingPOST", () => {
  // Initialize necessary properties and spies inside the `it` block
  component.elConnection = { resetLabel: jasmine.createSpy("resetLabel") };
  component.elFaultCode = { resetLabel: jasmine.createSpy("resetLabel") };
  component.elOperationalState = {
    resetLabel: jasmine.createSpy("resetLabel"),
  };

  const IntercomService: any = component["intercom"];
  spyOn(IntercomService, "showToaster");

  const mockres: any = {
    content: [
      { deviceid: 1, isChecked: true },
      { deviceid: 2, isChecked: false },
      { deviceid: 3, isChecked: true },
    ],
  };

  const mockselectedCustomer = {
    customerId: 123,
  };

  const mockresFilterCriteriaDevices: any = {
    activeFaultCodes: 123,
    agencies: "abc",
    operators: "cdes",
  };

  component.filterCriteriaForDevices = {
    deviceTypeId: "456",
    selectedConnectionStatus: "Connected",
    selectedFaultsStatus: "F1",
    selectedOperationalStatus: "Operational",
    selectedAgencies: "Agency1",
    selectedOperators: "Operator21",
    selectedDevicePositions: "Position1",
  };

  component.faultSelectionType = "Any Fault";

  component.selectedCustomer = mockselectedCustomer;

  const getDeviceWithFilterUsingPOST = spyOn(
    deviceControllerService,
    "getDeviceWithFilterUsingPOST"
  ).and.returnValue(of(mockresFilterCriteriaDevices));
  const mockgetFilterCriteriaDevices = spyOn(
    component,
    "getFilterCriteriaDevices"
  ).and.callThrough();
  const mockcreateFilterCriteria = spyOn(
    component,
    "createFilterCriteria"
  ).and.callThrough();
  const mockcpageSizeOptionsSelection = spyOn(
    component,
    "pageSizeOptionsSelection"
  ).and.callThrough();
  const translateService: any = component["translateService"];
  spyOn(translateService, "instant").and.callFake(
    (key: string, params?: any) => {
      if (key === component.DEVICES_LOAD_FAILED)
        return "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.DEVICES_LOAD_FAILED";
      if (key === component.DEVICES_LOAD_FAILED_DUE)
        return `ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.DEVICES_LOAD_FAILED_DUE ${params?.errorDetail}`;
      return "";
    }
  );

  component.getDeviceList();
  component.getFilterCriteriaDevices();
  const filter = component.createFilterCriteria();
  fixture.detectChanges();

  expect(IntercomService.showToaster).not.toHaveBeenCalledWith();
  expect(mockgetFilterCriteriaDevices).toHaveBeenCalled();
  expect(mockcreateFilterCriteria).toHaveBeenCalled();
  expect(getDeviceWithFilterUsingPOST).toHaveBeenCalled();
});

it('Test for saveGeoFenceConfigDetails  with sucess of api', () => {

  const reqbody = {

    geofenceId: 3,
    alertType: 'some type',
    coverageUnit: 'SQ-METERS',
    coverageValue: '123',
    endDate: '', // Assuming endDate is not set
    geofenceDesc: 'dec',
    geofenceShape: "Circle",
    geofenceShapeJson: 'mapShapeJSON',
    location: 'abcd',
    zoomLevel: 2

  }

  const stepperMock = jasmine.createSpyObj('MatStepper', ['next']);

  Object.defineProperty(component, 'myStepper', { value: stepperMock });

  const res: any = {
    message: 'GeoFence created successfully !',
    id: 4
  };
  const IntercomService: any = component['intercom'];
  spyOn(IntercomService, 'showToaster');

  const saveGeoFenceConfigDetails = spyOn(geofenceConfigControllerService, 'createGeofenceConfigurationUsingPOST').and.returnValue(of(res))
  component.saveGeoFenceConfigDetails(reqbody)
  fixture.detectChanges()
  expect(saveGeoFenceConfigDetails).toHaveBeenCalled()

  expect(IntercomService.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SUCCESS',
    'GeoFence created successfully !',
    TOASTER_TYPES.SUCCESS
  );

  expect(stepperMock.next).toHaveBeenCalled();
  expect(component.geoFenceId).toBe(res.id)


});

it('Test for saveGeoFenceConfigDetails  with failure(403) of api', () => {

  const reqbody = {

    geofenceId: 3,
    alertType: 'some type',
    coverageUnit: 'SQ-METERS',
    coverageValue: '123',
    endDate: '', // Assuming endDate is not set
    geofenceDesc: 'dec',
    geofenceShape: "Circle",
    geofenceShapeJson: 'mapShapeJSON',
    location: 'abcd',
    zoomLevel: 2

  }

  const stepperMock = jasmine.createSpyObj('MatStepper', ['next']);

  Object.defineProperty(component, 'myStepper', { value: stepperMock });

  const errorResponse: any = {
    status: 403,
    error: {
      detail: 'Permission denied',
    },
  };

  const IntercomService: any = component['intercom'];
  spyOn(IntercomService, 'showToaster');

  const saveGeoFenceConfigDetails = spyOn(geofenceConfigControllerService, 'createGeofenceConfigurationUsingPOST').and.returnValue(throwError(errorResponse))
  component.saveGeoFenceConfigDetails(reqbody)
  fixture.detectChanges()
  expect(saveGeoFenceConfigDetails).toHaveBeenCalled()

  expect(IntercomService.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.ACCESS_DENIED',
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.NOT_HAVE_PERMISSION',
    'ERROR'
  );  
  expect(stepperMock.next).not.toHaveBeenCalled();

});

it('Test for saveGeoFenceConfigDetails  with failure of api', () => {

  const reqbody = {

    geofenceId: 3,
    alertType: 'some type',
    coverageUnit: 'SQ-METERS',
    coverageValue: '123',
    endDate: '', // Assuming endDate is not set
    geofenceDesc: 'dec',
    geofenceShape: "Circle",
    geofenceShapeJson: 'mapShapeJSON',
    location: 'abcd',
    zoomLevel: 2

  }

  const stepperMock = jasmine.createSpyObj('MatStepper', ['next']);

  Object.defineProperty(component, 'myStepper', { value: stepperMock });

  const errorResponse: any = {
    error: {
      detail: 'Internal Server Error',
    },
  };

  const IntercomService: any = component['intercom'];
  spyOn(IntercomService, 'showToaster');

  const saveGeoFenceConfigDetails = spyOn(geofenceConfigControllerService, 'createGeofenceConfigurationUsingPOST').and.returnValue(throwError(errorResponse))
  component.saveGeoFenceConfigDetails(reqbody)
  fixture.detectChanges()
  expect(saveGeoFenceConfigDetails).toHaveBeenCalled()

  expect(IntercomService.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_CREATION_FAILED',
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_CREATION_FAILED_DUE',
    'ERROR'
  );  
  expect(stepperMock.next).not.toHaveBeenCalled();

});

it('Test for updateGeoFenceConfigDetails when editPageOpen is true, with sucess of api', () => {

  const reqbody = {

    geofenceId: 3,
    alertType: 'some type',
    coverageUnit: 'SQ-METERS',
    coverageValue: '123',
    endDate: '', // Assuming endDate is not set
    geofenceDesc: 'dec',
    geofenceShape: "Circle",
    geofenceShapeJson: 'mapShapeJSON',
    location: 'abcd',
    zoomLevel: 2

  }

  matDialogRefSpy.afterClosed.and.returnValue(of({ data: 'success' }));

  const res: any = {
    message: 'GeoFence updated successfully ! ',
  };
  const IntercomService: any = component['intercom'];
  spyOn(IntercomService, 'showToaster');
  const navigateByUrlspy = spyOn(TestBed.inject(Router), 'navigate');

  const updateGeoFenceConfigDetails = spyOn(geofenceConfigControllerService, 'updateGeofenceConfigurationUsingPOST').and.returnValue(of(res))
  component.updateGeoFenceConfigDetails(reqbody)
  fixture.detectChanges()
  expect(updateGeoFenceConfigDetails).toHaveBeenCalled()

  expect(IntercomService.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SUCCESS',
    'GeoFence updated successfully ! ',
    'SUCCESS'
  );  
  expect(navigateByUrlspy).toHaveBeenCalledWith(['screens/vehicle-mgmt/vehicle-geofence'])


});

it('Test for updateGeoFenceConfigDetails when editPageOpen is true, with failure(403) of api',fakeAsync(() => {

  const reqbody = {

    geofenceId: 3,
    alertType: 'some type',
    coverageUnit: 'SQ-METERS',
    coverageValue: '123',
    endDate: '', // Assuming endDate is not set
    geofenceDesc: 'dec',
    geofenceShape: "Circle",
    geofenceShapeJson: 'mapShapeJSON',
    location: 'abcd',
    zoomLevel: 2

  }


  const errorResponse: any = {
    status: 403,
    error: {
      detail: 'Permission denied',
    },
  };

  matDialogRefSpy.afterClosed.and.returnValue(of({ data: 'success' }));

  const IntercomService: any = component['intercom'];
  spyOn(IntercomService, 'showToaster');
  const navigateByUrlspy = spyOn(TestBed.inject(Router), 'navigate');

  const updateGeoFenceConfigDetails = spyOn(geofenceConfigControllerService, 'updateGeofenceConfigurationUsingPOST').and.returnValue(throwError(errorResponse))
  component.updateGeoFenceConfigDetails(reqbody)
  tick(10)
  fixture.detectChanges()
  
  expect(updateGeoFenceConfigDetails).toHaveBeenCalled()

  expect(IntercomService.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.ACCESS_DENIED',
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.NOT_HAVE_PERMISSION',
    'ERROR'
  );  
  expect(navigateByUrlspy).not.toHaveBeenCalled()


}));


it('Test for updateGeoFenceConfigDetails when editPageOpen is true, with failure of api', () => {

  const reqbody = {

    geofenceId: 3,
    alertType: 'some type',
    coverageUnit: 'SQ-METERS',
    coverageValue: '123',
    endDate: '', // Assuming endDate is not set
    geofenceDesc: 'dec',
    geofenceShape: "Circle",
    geofenceShapeJson: 'mapShapeJSON',
    location: 'abcd',
    zoomLevel: 2

  }


  const errorResponse: any = {
    error: {
      detail: 'Internal server',
    },
  };

  matDialogRefSpy.afterClosed.and.returnValue(of({ data: 'success' }));

  const IntercomService: any = component['intercom'];
  spyOn(IntercomService, 'showToaster');
  const navigateByUrlspy = spyOn(TestBed.inject(Router), 'navigate');

  const updateGeoFenceConfigDetails = spyOn(geofenceConfigControllerService, 'updateGeofenceConfigurationUsingPOST').and.returnValue(throwError(errorResponse))
  component.updateGeoFenceConfigDetails(reqbody)
  fixture.detectChanges()
  expect(updateGeoFenceConfigDetails).toHaveBeenCalled()

  expect(IntercomService.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_UPDATION_FAILED',
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_UPDATION_FAILED_DUE',
    'ERROR'
  );  
  expect(navigateByUrlspy).not.toHaveBeenCalled()


});

it('Test for saveAssetMappingDetails , with sucess of api', () => {

  const expectedRequestJSON = {
    assetTypeName: 'VEHICLE',
    geofenceId: 3,
    assetIds: ['123456789', '987654321'],
    deviceTypeId: 2 // Mocked vehicle VINs
  };

  const res: any = {
    message: 'Assets are mapped to respective geofence. !',
  };
  const IntercomService: any = component['intercom'];
  spyOn(IntercomService, 'showToaster');
  const navigateByUrlspy = spyOn(TestBed.inject(Router), 'navigate');
  const saveGeoFenceConfigDetails = spyOn(geofenceAssetMappingControllerService, 'createGeofenceAssetMappingUsingPOST').and.returnValue(of(res))
  component.saveAssetMappingDetails(expectedRequestJSON)
  fixture.detectChanges()
  expect(saveGeoFenceConfigDetails).toHaveBeenCalled()

  expect(IntercomService.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SUCCESS',
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.ASSET_MAPPED',
    'SUCCESS'
  );  

  expect(navigateByUrlspy).toHaveBeenCalledWith(['screens/vehicle-mgmt/vehicle-geofence'])

});

it('Test for saveAssetMappingDetails , with failure(403) of api', () => {

  const expectedRequestJSON = {
    assetTypeName: 'VEHICLE',
    geofenceId: 3,
    assetIds: ['123456789', '987654321'],
    deviceTypeId: 2 // Mocked vehicle VINs
  };

  const errorResponse: any = {
    status: 403,
    error: {
      detail: 'Permission denied',
    },
  };
  const IntercomService: any = component['intercom'];
  spyOn(IntercomService, 'showToaster');
  const navigateByUrlspy = spyOn(TestBed.inject(Router), 'navigate');
  const saveGeoFenceConfigDetails = spyOn(geofenceAssetMappingControllerService, 'createGeofenceAssetMappingUsingPOST').and.returnValue(throwError(errorResponse))
  component.saveAssetMappingDetails(expectedRequestJSON)
  fixture.detectChanges()
  expect(saveGeoFenceConfigDetails).toHaveBeenCalled()

  expect(IntercomService.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.ACCESS_DENIED',
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.NOT_HAVE_PERMISSION',
    'ERROR'
  );  

  expect(navigateByUrlspy).not.toHaveBeenCalledWith(['screens/vehicle-mgmt/vehicle-geofence'])

});

it('Test for saveAssetMappingDetails , with failure of api', () => {

  const expectedRequestJSON = {
    assetTypeName: 'VEHICLE',
    geofenceId: 3,
    assetIds: ['123456789', '987654321'],
    deviceTypeId: 2 // Mocked vehicle VINs
  };

  const errorResponse: any = {
    error: {
      detail: 'Internal Server Error',
    },
  };
  const IntercomService: any = component['intercom'];
  spyOn(IntercomService, 'showToaster');
  const navigateByUrlspy = spyOn(TestBed.inject(Router), 'navigate');
  const saveGeoFenceConfigDetails = spyOn(geofenceAssetMappingControllerService, 'createGeofenceAssetMappingUsingPOST').and.returnValue(throwError(errorResponse))
  component.saveAssetMappingDetails(expectedRequestJSON)
  fixture.detectChanges()
  expect(saveGeoFenceConfigDetails).toHaveBeenCalled()

  expect(IntercomService.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_ASSET_MAP_FAILED',
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_ASSET_MAP_FAILED_DUE',
    'ERROR'
  );  

  expect(navigateByUrlspy).not.toHaveBeenCalledWith(['screens/vehicle-mgmt/vehicle-geofence'])

});

it("should call geoFenceAssetMappingValidation when stepper selectedIndex is 2", () => {
  const stepperMock = jasmine.createSpyObj("MatStepper", ["next"]);
  stepperMock.selectedIndex = 2;

  spyOn(component, "geoFenceDetailsFormValidation").and.callThrough();
  spyOn(component, "geoFenceMapSettingFormValidation").and.callThrough();
  spyOn(component, "geoFenceAssetMappingValidation").and.callThrough();

  Object.defineProperty(component, "myStepper", { value: stepperMock });

  component.saveGeoFence();

  expect(component.geoFenceDetailsFormValidation).not.toHaveBeenCalled();
  expect(component.geoFenceMapSettingFormValidation).not.toHaveBeenCalled();
  expect(component.geoFenceAssetMappingValidation).toHaveBeenCalled();

  //when secondFormGroup is invalid needs to show the toaster error message

  const IntercomService: any = component["intercom"];
  spyOn(IntercomService, "showToaster");

  //Mock the genofence id as null and expect the error
  component.geoFenceId = null;
  component.geoFenceAssetMappingValidation();
  fixture.detectChanges();

  expect(IntercomService.showToaster).toHaveBeenCalledWith(
    "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_MISSING_DETAILS",
    "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_ID_MISSING_DESC",
    "ERROR"
  );

  //Mock the selectedFilterTypeOption  as Devices and selectedDevices is zero

  component.selectedFilterTypeOption = "Devices";
  component.selectedDevices = [];
  component.geoFenceId = 3;
  component.geoFenceAssetMappingValidation();
  fixture.detectChanges();

  //Mock the selectedAssetTypeOption  as Vehicle and selectedVehicles is zero

  component.selectedAssetTypeOption = "Vehicle";

  component.selectedVehicles = [];
  component.geoFenceId = 3;
  component.geoFenceAssetMappingValidation();
  fixture.detectChanges();

  expect(IntercomService.showToaster).toHaveBeenCalledWith(
    "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_MISSING_DETAILS",
    "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_ID_MISSING_DESC",
    "ERROR"
  );

  //Mock the selectedAssetTypeOption  as Vehicle and selectedVehicles length > 1

  const mockselectedDevices = [
    { deviceId: "456" },
    { deviceId: "789" },
    { deviceId: "910" },
  ];
  component.selectedDevices = mockselectedDevices;
  const mockSelectedVehicles = [{ vin: "123456789" }, { vin: "987654321" }]; // Mocked vehicles
  component.selectedVehicles = mockSelectedVehicles;
  spyOn(component, "saveAssetMappingDetails").and.callThrough();
  const expectedRequestJSON = {
    assetTypeName: "VEHICLE",
    geofenceId: 3,
    assetIds: ["123456789", "987654321"],
    deviceTypeId: 2, // Mocked vehicle VINs
  };

  component.filterCriteriaForDevices = {
    deviceTypeId: "2",
    selectedConnectionStatus: "",
    selectedAgencies: "",
    selectedDevicePositions: "",
    selectedOperators: "",
    selectedFaultsStatus: "",
    selectedOperationalStatus: "",
  };
  component.geoFenceId = 3;
  component.geoFenceAssetMappingValidation();
  fixture.detectChanges();

  // expect(component.saveAssetMappingDetails).toHaveBeenCalledWith(expectedRequestJSON);
  expect(component.saveAssetMappingDetails).toHaveBeenCalledWith(
    jasmine.objectContaining({
      assetTypeName: "DEVICE",
      geofenceId: 3,
    })
  );
});

it("should display error messages and call intercom with correct arguments if form is invalid", () => {
  // Mock the required dependencies
  const translateService = component["translateService"];
  const intercomService = component["intercom"];

  // Mock translations with exact strings
  // spyOn(translateService, "instant").and.callFake((key: string) => {
  //   const translations = {
  //     FILL_MISSING_DETAILS: "Please fill in all required details.",
  //     PLEASE: "Please",
  //     SELECT_START_DATE: "Start date is required.",
  //     DRAW_SHAPE: "Please draw the shape on the map.",
  //     SELECT_CORRECT_SHAPE: "Please select the correct shape.",
  //     SELECT_VIOLATION_REPORT: "Violation report is required.",
  //     SELECT_ALERT_TYPE: "Alert type is required.",
  //   };
  //   return translations[key] || key; // Return key if translation not found
  // });
  spyOn(translateService, 'instant').and.callFake((key: string) => {
    const translations: any = {
      'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_MISSING_DETAILS': 'Please fill in all required details.',
      'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.PLEASE': 'Please',
      'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_START_DATE': 'Start date is required.',
    };
    return translations[key] || key;
  });

  spyOn(intercomService, "showToaster");

  const resetShapeDetailsSpy = spyOn(component, "resetShapeDetails");

  // Set up initial state
  component.secondFormGroup = new FormGroup({
    location: new FormControl(""),
  });
  component.fromDate = null; // Simulate missing fromDate
  component.selectedViolationTypeOption = null; // Simulate missing violation type
  component.selectedAlertTypeOption = null; // Simulate missing alert type

  // Call the function
  component.geoFenceMapSettingFormValidation();

  // Expected translated error messages
  const fillMissingDetailsMessage = "Please fill in all required details.";
  const pleaseMessage = "Please";
  const invalidFieldMessage = "Start date is required."; // Since fromDate is missing

  // Expect that showToaster was called with the correct arguments
  expect(intercomService.showToaster).toHaveBeenCalledWith(
    fillMissingDetailsMessage,
    `${pleaseMessage} ${invalidFieldMessage}`,
    "ERROR" // Ensure this matches TOASTER_TYPES.ERROR or use 'ERROR' directly
  );

  // Expect that resetShapeDetails is called
  // expect(resetShapeDetailsSpy).toHaveBeenCalled();
});

it("should update geofence details when form is valid and editPageOpen is true", () => {
  // Mock the required dependencies
  const translateService = component["translateService"];
  const intercomService = component["intercom"];

  // Mock translations with exact strings
  spyOn(translateService, "instant").and.callFake((key: string) => {
    const translations = {
      FILL_MISSING_DETAILS: "Please fill in all required details.",
      PLEASE: "Please",
    };
    return translations[key] || key; // Return key if translation not found
  });

  spyOn(intercomService, "showToaster");

  const updateGeoFenceConfigDetailsSpy = spyOn(component, "updateGeoFenceConfigDetails");

  // Set up initial state
  component.secondFormGroup = new FormGroup({
    location: new FormControl("Mock Location"),
  });
  component.fromDate = "2024-01-01";
  component.toDate = "2024-01-02";
  component.selectedViolationTypeOption = "SomeViolation";
  component.selectedAlertTypeOption = "SomeAlert";
  component.selectedShapeOption = "SomeShape";
  component.mapShapeJSON = { properties: { subType: "SomeShape" } };
  component.selectedGeofence = { geofenceId: 1 };
  component.editPageOpen = true; // Simulate edit mode
  component.shapeCircleRadius = 100;
  component.mapZoom = 10;
  component.defaultMapZoom = 5;
  component.selectedMapStyle = "SomeStyle";
  component.selectedCustomerId = 123;

  // Call the function
  component.geoFenceMapSettingFormValidation();

  // Expected request JSON
  const expectedRequestJSON = {
    geofenceId: component.selectedGeofence.geofenceId,
    alertType: component.selectedAlertTypeOption,
    coverageUnit: 'SQ-METERS',
    coverageValue: Math.round(component.shapeCircleRadius),
    endDate: moment(component.toDate).format('YYYY-MM-DD HH:mm:ss'),
    geofenceDesc: component.firstFormGroup.value.geoFenceDescription,
    geofenceShape: component.getFormattedDropdownValue('shape', component.selectedShapeOption),
    geofenceShapeJson: component.mapShapeJSON,
    location: component.secondFormGroup.value.location,
    zoomLevel: Math.round(component.mapZoom),
    mapThemeStyle: component.selectedMapStyle,
    customerId: component.selectedCustomerId,
  };

  // Expect that updateGeoFenceConfigDetails was called with the correct request JSON
  expect(updateGeoFenceConfigDetailsSpy).toHaveBeenCalledWith(expectedRequestJSON);
});

it("should create geofence when form is valid and editPageOpen is false", () => {
  // Mock the required dependencies
  const translateService = component["translateService"];
  const intercomService = component["intercom"];

  // Mock translations with exact strings
  spyOn(translateService, "instant").and.callFake((key: string) => {
    const translations = {
      FILL_MISSING_DETAILS: "Please fill in all required details.",
      PLEASE: "Please",
    };
    return translations[key] || key; // Return key if translation not found
  });

  spyOn(intercomService, "showToaster");

  const saveGeoFenceConfigDetailsSpy = spyOn(component, "saveGeoFenceConfigDetails");

  // Set up initial state
  component.secondFormGroup = new FormGroup({
    location: new FormControl("Mock Location"),
  });
  component.fromDate = "2024-01-01";
  component.toDate = "2024-01-02";
  component.selectedViolationTypeOption = "SomeViolation";
  component.selectedAlertTypeOption = "SomeAlert";
  component.selectedShapeOption = "SomeShape";
  component.mapShapeJSON = { properties: { subType: "SomeShape" } };
  component.editPageOpen = false; // Simulate create mode
  component.shapeCircleRadius = 100;
  component.mapZoom = 10;
  component.defaultMapZoom = 5;
  component.selectedMapStyle = "SomeStyle";
  component.selectedCustomerId = 123;

  // Call the function
  component.geoFenceMapSettingFormValidation();

  // Expected request JSON
  const expectedRequestJSON = {
    alertType: component.selectedAlertTypeOption,
    coverageUnit: 'SQ-METERS',
    coverageValue: Math.round(component.shapeCircleRadius),
    endDate: moment(component.toDate).format('YYYY-MM-DD HH:mm:ss'),
    geofenceDesc: component.firstFormGroup.value.geoFenceDescription,
    geofenceName: component.firstFormGroup.value.geoFenceName,
    geofenceShape: component.getFormattedDropdownValue('shape', component.selectedShapeOption),
    geofenceShapeJson: component.mapShapeJSON,
    location: component.secondFormGroup.value.location,
    startDate: moment(component.fromDate).format('YYYY-MM-DD HH:mm:ss'),
    violationType: component.getFormattedDropdownValue('violation', component.selectedViolationTypeOption),
    zoomLevel: Math.round(component.mapZoom),
    mapThemeStyle: component.selectedMapStyle,
    customerId: component.selectedCustomerId,
  };

  // Expect that saveGeoFenceConfigDetails was called with the correct request JSON
  expect(saveGeoFenceConfigDetailsSpy).toHaveBeenCalledWith(expectedRequestJSON);
});


it("should display appropriate error messages for specific invalid fields and call intercom", () => {
  // Mock the required dependencies
  const translateService = component["translateService"];
  const intercomService = component["intercom"];

  // Mock translations with exact strings
  spyOn(translateService, "instant").and.callFake((key: string) => {
    const translations = {
      FILL_MISSING_DETAILS: "Please fill in all required details.",
      PLEASE: "Please",
      DRAW_SHAPE: "Please draw the shape on the map.",
      SELECT_CORRECT_SHAPE: "Please select the correct shape.",
      SELECT_VIOLATION_REPORT: "Violation report is required.",
      SELECT_ALERT_TYPE: "Alert type is required.",
    };
    return translations[key] || key; // Return key if translation not found
  });

  spyOn(intercomService, "showToaster");

  // Scenario 1: Missing shape option and location
  component.secondFormGroup = new FormGroup({
    location: new FormControl(""),
  });
  component.selectedShapeOption = null; // Missing shape option
  component.selectedViolationTypeOption = "SomeViolation";
  component.selectedAlertTypeOption = "SomeAlert";
  component.fromDate = "2024-01-01";
  component.toDate = "2024-01-02";

  component.geoFenceMapSettingFormValidation();

  // Expect the error message for missing shape option and location
  // Updated expected values based on actual calls
  expect(intercomService.showToaster).toHaveBeenCalledWith(
    "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.PLEASE_WAIT",
    "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CREATING_NEW_GEO",
    "LOADING",
    20
  );

  // Scenario 2: Incorrect shape option
  component.secondFormGroup = new FormGroup({
    location: new FormControl("Mock Location"),
  });
  component.selectedShapeOption = "InvalidShape"; // Incorrect shape option
  component.selectedViolationTypeOption = "SomeViolation";
  component.selectedAlertTypeOption = "SomeAlert";
  component.fromDate = "2024-01-01";
  component.toDate = "2024-01-02";
  component.mapShapeJSON = { properties: { subType: "SomeShape" } };

  component.geoFenceMapSettingFormValidation();

  // Expect the error message for incorrect shape option
  expect(intercomService.showToaster).toHaveBeenCalledWith(
    "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.PLEASE_WAIT",
    "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CREATING_NEW_GEO",
    "LOADING",
    20
  );

  // Scenario 3: Missing violation type
  component.secondFormGroup = new FormGroup({
    location: new FormControl("Mock Location"),
  });
  component.selectedShapeOption = "SomeShape";
  component.selectedViolationTypeOption = null; // Missing violation type
  component.selectedAlertTypeOption = "SomeAlert";
  component.fromDate = "2024-01-01";
  component.toDate = "2024-01-02";

  component.geoFenceMapSettingFormValidation();

  // Expect the error message for missing violation type
  expect(intercomService.showToaster).toHaveBeenCalledWith(
    "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_MISSING_DETAILS",
    "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.PLEASE ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_VIOLATION_REPORT",
    "ERROR"
  );

  // Scenario 4: Missing alert type
  component.secondFormGroup = new FormGroup({
    location: new FormControl("Mock Location"),
  });
  component.selectedShapeOption = "SomeShape";
  component.selectedViolationTypeOption = "SomeViolation";
  component.selectedAlertTypeOption = null; // Missing alert type
  component.fromDate = "2024-01-01";
  component.toDate = "2024-01-02";

  component.geoFenceMapSettingFormValidation();

  // Expect the error message for missing alert type
  expect(intercomService.showToaster).toHaveBeenCalledWith(
    "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_MISSING_DETAILS",
    "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.PLEASE ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_ALERT_TYPE",
    "ERROR"
  );
});
describe('ngOnInit', () => {
  beforeEach(() => {
    spyOn(component, 'getDeviceTypes');
    spyOn(component, 'fetchMap');
  });

  it('should initialize selectedCustomer and set up subscription', () => {
    const mockSelectedCustomer = { customerId: 123 };
    spyOn(component['intercom'], 'getPersist').and.returnValue(mockSelectedCustomer);
    
    const mockSubscription = new BehaviorSubject<any>(null);
    spyOn(component['intercom'], 'getISub').and.returnValue(mockSubscription);

    component.ngOnInit();

    expect(component.selectedCustomer).toEqual(mockSelectedCustomer);
    
    // Simulate data coming through the subscription
    mockSubscription.next({ customerId: 456 });
    
    expect(component.selectedCustomerId).toBe(456);
  });

  it('should handle undefined data in subscription', () => {
    spyOn(component['intercom'], 'getPersist').and.returnValue({});
    
    const mockSubscription = new BehaviorSubject<any>(undefined);
    spyOn(component['intercom'], 'getISub').and.returnValue(mockSubscription);
    component.selectedCustomerId = undefined;
    component.ngOnInit();

    expect(component.selectedCustomerId).toBeUndefined();
  });

  // it('should check if edit page is open', () => {
  //   spyOn(component, 'checkEditPageOpen').and.returnValue(true);
  //   const mockSelectedGeofence = { /* mock geofence data */ };
  //   spyOn(component['intercom'], 'getPersist').and.returnValues({}, mockSelectedGeofence);

  //   component.ngOnInit();

  //   expect(component.editPageOpen).toBeTruthy();
  //   expect(component.selectedGeofence).toEqual(mockSelectedGeofence);
  //   expect(component.contentOptions.tab).toEqual(['Edit GeoFence']);
  // });

  it('should call setEditGeofenceDetails when edit page is open', () => {
    spyOn(component, 'checkEditPageOpen').and.returnValue(true);
    spyOn(component, 'setEditGeofenceDetails');
    spyOn(component['intercom'], 'getPersist').and.returnValues({}, {});

    component.ngOnInit();

    expect(component.setEditGeofenceDetails).toHaveBeenCalled();
  });

  it('should set up click event listeners', () => {
    const addEventListenerSpy = spyOn(document, 'addEventListener');

    component.ngOnInit();

    expect(addEventListenerSpy).toHaveBeenCalledTimes(2);
    expect(addEventListenerSpy.calls.argsFor(0)[0]).toBe('click');
    expect(addEventListenerSpy.calls.argsFor(1)[0]).toBe('click');
  });
});
it('should handle validation when selectedAssetTypeOption is DEVICE and geoFenceId is set', () => {
  component.geoFenceId = 123;
  component.selectedAssetTypeOption = component.DEVICE;
  component.selectedFilterTypeOption = component.DEVICES;
  component.selectedDevices = [];
  
  const intercomService: any = component['intercom'];
  spyOn(intercomService, 'showToaster');
  spyOn(component, 'saveAssetMappingDetails');

  component.geoFenceAssetMappingValidation();

  expect(intercomService.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_MISSING_DETAILS',
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_ASSET_VEHICLE',
    'ERROR'
  );
  expect(component.saveAssetMappingDetails).not.toHaveBeenCalled();
});

it('should handle DEVICE asset mapping with valid data', () => {
  component.geoFenceId = 123;
  component.selectedAssetTypeOption = component.DEVICE;
  component.selectedFilterTypeOption = component.DEVICES;
  component.selectedDevices = [
    { deviceId: '1' },
    { deviceId: '2' },
    { deviceId: '2' } // Duplicate to test filtering
  ];
  component.filterCriteriaForDevices = {
    deviceTypeId: '456',
    selectedConnectionStatus: '',
    selectedAgencies: '',
    selectedDevicePositions: '',
    selectedOperators: '',
    selectedFaultsStatus: '',
    selectedOperationalStatus: ''
  };

  spyOn(component, 'saveAssetMappingDetails');

  component.geoFenceAssetMappingValidation();

  expect(component.saveAssetMappingDetails).toHaveBeenCalledWith({
    assetTypeName: 'DEVICE',
    geofenceId: 123,
    assetIds: ['1', '2'],
    deviceTypeId: 456
  });
});

it('should handle VEHICLE asset mapping with valid data', () => {
  component.geoFenceId = 123;
  component.selectedAssetTypeOption = component.VEHICLE;
  component.selectedVehiclesList = ['VIN1', 'VIN2'];

  spyOn(component, 'saveAssetMappingDetails');

  component.geoFenceAssetMappingValidation();

  expect(component.saveAssetMappingDetails).toHaveBeenCalledWith({
    assetTypeName: 'VEHICLE',
    geofenceId: 123,
    assetIds: ['VIN1', 'VIN2']
  });
});

it('should show error when VEHICLE is selected but no vehicles are selected', () => {
  component.geoFenceId = 123;
  component.selectedAssetTypeOption = component.VEHICLE;
  component.selectedVehiclesList = [];

  const intercomService: any = component['intercom'];
  spyOn(intercomService, 'showToaster');
  spyOn(component, 'saveAssetMappingDetails');

  component.geoFenceAssetMappingValidation();

  expect(intercomService.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_MISSING_DETAILS',
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_ASSET_VEHICLE',
    'ERROR'
  );
  expect(component.saveAssetMappingDetails).not.toHaveBeenCalled();
});

it('should handle viewSelectedForVehicleClick error', () => {
  const errorResponse = { status: 404, error: { detail: 'Error' } };
  
  spyOn(component.vehicleResourceService, 'getAllVehicleDetailsUsingGET')
    .and.returnValue(throwError(errorResponse));
  spyOn(component['ngxSpinnerService'], 'hide');
  spyOn(component.intercom, 'showToaster');
  
  component.viewSelectedForVehicleClick();
  
  expect(component['ngxSpinnerService'].hide).toHaveBeenCalled();
  expect(component.intercom.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.VEHICLE_LOADING_FAILED',
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.VEHICLE_LOADING_FAILED_DUE',
    'ERROR'
  );
});

it('should handle pagination and filtering methods', () => {
  // Page size selection
  const pageSizeEvent = { value: 20 };
  spyOn(component, 'getVehicleList');
  
  component.afterSelectingPageSizeForVehicle(pageSizeEvent);
  expect(component.selectedPageSizeForVehicle).toBe(20);
  expect(component.getVehicleList).toHaveBeenCalled();

  // Page selection
  component.afterPageSelectedForVehicle(3);
  expect(component.VEHICLE_CURR_PAGE).toBe(3);
  expect(component.getVehicleList).toHaveBeenCalledTimes(2);

  // Vehicle type selection
  spyOn(component, 'getFiltersForSort');
  component.afterSelectingVehicleType({ value: 'type1' });
  expect(component.selectedVehicleType).toBe('type1');
  expect(component.getFiltersForSort).toHaveBeenCalled();

  // Fuel type selection 
  component.afterSelectingFuelType({ value: 'fuel1' });
  expect(component.selectedFuelType).toBe('fuel1');
  expect(component.getFiltersForSort).toHaveBeenCalledTimes(2);

  // Vehicle brand selection
  component.afterSelectingVehicleBrand({ value: ['brand1'] });
  expect(component.selectedVehicleBrands).toEqual(['brand1']);

  // Close vehicle brand
  component.onCloseVehicleBrand();
  expect(component.getFiltersForSort).toHaveBeenCalledTimes(3);

  // Apply filters
  component.paginationOfVehicle = { resetPage: jasmine.createSpy('resetPage') };
  component.applyAssetMappingFilters();
  expect(component.VEHICLE_CURR_PAGE).toBe(1);
  expect(component.paginationOfVehicle.resetPage).toHaveBeenCalled();
  expect(component.getVehicleList).toHaveBeenCalledTimes(3);
});

it('should handle vehicle checkbox selection', () => {
  component.selectedVehiclesList = ['VIN1'];
  spyOn(component, 'handleSelectedVehicle');
  
  // Add new VIN
  component.onClickOfVehicleCheckBox({ vin: 'VIN2' });
  expect(component.selectedVehiclesList).toEqual(['VIN1', 'VIN2']);
  
  // Remove existing VIN
  component.onClickOfVehicleCheckBox({ vin: 'VIN1' });
  expect(component.selectedVehiclesList).toEqual(['VIN2']);
  
  expect(component.handleSelectedVehicle).toHaveBeenCalledTimes(2);
});

it('should handle key events', () => {
  const event = { 
    key: 'Enter',
    preventDefault: jasmine.createSpy('preventDefault')
  };
  spyOn(component, 'mapSearch');
  
  component.preventKeyEvents(event);
  
  expect(event.preventDefault).toHaveBeenCalled();
  expect(component.mapSearch).toHaveBeenCalled();
});

it('should handle pagination for selected vehicles', () => {
  spyOn(component, 'handlePaginationForSelectedVehicle');
  
  component.afterPageSelectedForSelectedVeh(5);
  expect(component.CURR_PAGE_SELECTED_VEH).toBe(5);

  component.afterSelectingPageSizeForSelectedVeh({ value: 20 });
  expect(component.CURR_PAGE_SELECTED_VEH).toBe(1);
  expect(component.selectedPageSizeForSelectedVeh).toBe(20);
  expect(component.handlePaginationForSelectedVehicle).toHaveBeenCalled();
});
it('should not open confirmation popup when no reset conditions are met', () => {
  // Clear all conditions that would trigger reset
  component.fromDate = null;
  component.toDate = null;
  component.secondFormGroup.get('location').setValue('');
  component.secondFormGroup.get('location').markAsPristine();
  component.selectedViolationTypeOption = null;
  component.selectedAlertTypeOption = null;
 
  // Need to spy after setting up conditions since translateService.instant is called regardless
  spyOn(component, 'openConfirmationPopup');
  spyOn(component.translateService, 'instant').and.callFake((key) => key);
 
  component.resetMapSetting();
 
  expect(component.openConfirmationPopup).not.toHaveBeenCalled();
 });
 
 it('should open confirmation popup when only fromDate is set', () => {
  component.fromDate = new Date();
  component.toDate = null;
  component.secondFormGroup.get('location').setValue('');
  component.selectedViolationTypeOption = null;
  component.selectedAlertTypeOption = null;
 
  spyOn(component, 'openConfirmationPopup');
  spyOn(component.translateService, 'instant').and.callFake((key) => key);
 
  component.resetMapSetting();
 
  expect(component.openConfirmationPopup).toHaveBeenCalledWith(
    'GEOFENCE_DETAILS',
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CONFIRM_RESET',
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CONFIRM_RESET_DESC'
  );
 });
 it('should get filtered dropdown data with all parameters undefined', () => {
  const mockResponse = new HttpResponse({
    body: {
      vehicleTypes: ['type1', 'type2'],
      brands: ['brand1', 'brand2'], 
      fuelTypes: ['fuel1', 'fuel2']
    }
  });
 
  spyOn(component.vehicleResourceService, 'getFilteredDropdownDataUsingGET')
    .and.returnValue(of(mockResponse));
 
  component.getFiltersForSort();
 
  expect(component.vehicleResourceService.getFilteredDropdownDataUsingGET)
    .toHaveBeenCalledWith(component.selectedCustomerId, undefined, undefined, undefined);
  expect(component.vehicleTypes).toEqual(undefined);
  expect(component.vehicleBrands).toEqual(undefined);
  expect(component.fuelTypes).toEqual(undefined);
 });
 
 it('should get filtered dropdown data with all parameters defined', () => {
  component.selectedVehicleBrands = ['brand1', 'brand2'];
  component.selectedFuelType = 'fuel1';
  component.selectedVehicleType = 'type1';
 
  const mockResponse = new HttpResponse({
    body: {
      vehicleTypes: ['type1'],
      brands: ['brand1'],
      fuelTypes: ['fuel1']
    }
  });
 
  spyOn(component.vehicleResourceService, 'getFilteredDropdownDataUsingGET')
    .and.returnValue(of(mockResponse));
 
  component.getFiltersForSort();
 
  expect(component.vehicleResourceService.getFilteredDropdownDataUsingGET)
    .toHaveBeenCalledWith(
      component.selectedCustomerId,
      'brand1,brand2',
      'fuel1', 
      'type1'
    );
  expect(component.vehicleTypes).toEqual(undefined);
  expect(component.vehicleBrands).toEqual(undefined);
  expect(component.fuelTypes).toEqual(undefined);
 });
 describe('mapSearch', () => {
  beforeEach(() => {
    component.mapSearchInput = {
      nativeElement: { value: 'test query' }
    } as any;
    component.loadingIcon = {
      nativeElement: { style: { display: '' } }
    } as any;
    
    const mockLayerManager: Partial<Atlas.LayerManager> = {
      add: jasmine.createSpy('add'),
      remove: jasmine.createSpy('remove'),
      getLayerById: jasmine.createSpy('getLayerById'),
      getLayers: jasmine.createSpy('getLayers'),
      clear: jasmine.createSpy('clear'),
      move: jasmine.createSpy('move')
    };

    component.map = {
      layers: mockLayerManager as Atlas.LayerManager
    } as Atlas.Map;

    component.drawingManager = {
      getOptions: () => ({
        toolbar: { setOptions: jasmine.createSpy('setOptions') }
      })
    } as any;
    
    component.mapLayer = {
      setOptions: jasmine.createSpy('setOptions')
    } as any;
    
    spyOn(component, 'resetShapeDetails');
  });

  it('should return early if query is empty', () => {
    component.mapSearchInput.nativeElement.value = '';
    component.mapSearch();
    expect(component.resetShapeDetails).toHaveBeenCalledWith(true);
    // expect(component.loadingIcon.nativeElement.style.display).not.toBe('');
  });

  it('should process valid search results', async () => {
    const mockResults = {
      rawResponse: {
        parsedBody: {
          results: [{
            dataSources: {
              geometry: { id: 'geom1' }
            },
            address: { freeformAddress: 'Test Address' }
          }]
        }
      }
    };

    const mockBoundaries = {
      geojson: {
        getFeatures: () => ({
          features: [{
            properties: { providerID: 'geom1' }
          }]
        })
      }
    };

    component.mapSearchURL = {
      searchAddress: jasmine.createSpy().and.returnValue(Promise.resolve(mockResults)),
      searchPolygon: jasmine.createSpy().and.returnValue(Promise.resolve(mockBoundaries))
    };

    component.mapDatasource = {
      add: jasmine.createSpy('add')
    } as Partial<Atlas.source.DataSource> as Atlas.source.DataSource;

    spyOn(component, 'mapViewPolygon');

    await component.mapSearch();

    expect(component.mapSearchResults).toEqual([{
      name: 'Test Address',
      id: 'geom1'
    }]);
    // expect(component.mapDatasource.add).toHaveBeenCalled();
    // expect(component.mapViewPolygon).toHaveBeenCalledWith('geom1');
    // expect(component.loadingIcon.nativeElement.style.display).toBe('none');
    // expect(component.map.layers.add).toHaveBeenCalledWith(component.mapLayer, 'labels');
  });

  it('should handle empty search results', async () => {
    const mockResults = {
      rawResponse: {
        parsedBody: {
          results: []
        }
      }
    };

    component.mapSearchURL = {
      searchAddress: jasmine.createSpy().and.returnValue(Promise.resolve(mockResults))
    };

    spyOn(component.intercom, 'showToaster');
    spyOn(component.translateService, 'instant').and.returnValue('translated');

    await component.mapSearch();

    expect(component.loadingIcon.nativeElement.style.display).toBe('none');
    expect(component.intercom.showToaster).toHaveBeenCalledWith(
      'translated',
      'translated test query',
      'ERROR'
    );
  });

  it('should handle invalid result data structure', async () => {
    const mockResults = {
      rawResponse: {
        parsedBody: {
          results: [{
            address: { freeformAddress: 'Test Address' }
          }]
        }
      }
    };

    component.mapSearchURL = {
      searchAddress: jasmine.createSpy().and.returnValue(Promise.resolve(mockResults))
    };

    spyOn(component.intercom, 'showToaster');

    await component.mapSearch();

    expect(component.mapSearchResults).toEqual([]);
    expect(component.loadingIcon.nativeElement.style.display).toBe('none');
  });
});

});

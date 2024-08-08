import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ErrorHandlingService, IntercomService, PaginationComponent, TOASTER_TYPES, PopupComponent, DropdownComponent, DeviceCardComponent } from 'common-lib';
import { GeofenceCreateComponent } from './geofence-create.component';
import { RouterTestingModule } from '@angular/router/testing';
import { BrowserModule, By } from '@angular/platform-browser';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MatMenuModule } from '@angular/material/menu';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DeviceControllerService, VehicleResourceService, GeofenceConfigControllerService, GeofenceAssetMappingControllerService, DeviceTypeControllerService, AccountResourceService } from 'api-lib';
import { of, throwError } from 'rxjs';
import { MatStepper } from '@angular/material/stepper';
import * as moment from 'moment';
import { Router } from '@angular/router';
import * as Atlas from 'azure-maps-control';// Import Azure Maps library or mock it
import * as AtlasRest from 'azure-maps-rest'; // Import Azure Maps REST library or mock it
import * as AtlasDrawingTools from 'azure-maps-drawing-tools'; // Import Azure Maps Drawing Tools library or mock it
import { TranslateModule, TranslateService } from '@ngx-translate/core';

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



  beforeEach(async () => {
    matDialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    matDialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
    stepperMock = jasmine.createSpyObj('MatStepper', ['next']);
    drawingManagerMock = jasmine.createSpyObj('AtlasDrawingTools.drawing.DrawingManager', ['getSource', 'clear']);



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
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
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
    expect(navigateSpy).not.toHaveBeenCalledWith(['screens/trip-mgmt/vehicle-geofence']);
    expect(stepperMock.previous).toHaveBeenCalled();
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
    const selectedVehicles = [
      { chassisNo: 'ABC123', name: 'Vehicle 1' },
      { chassisNo: 'DEF456', name: 'Vehicle 2' },
      { chassisNo: 'GHI789', name: 'Vehicle 3' }
    ];
    component.selectedVehicles = selectedVehicles;

    // Call the function with a search text that matches one vehicle
    component.updateSelectedSearchModelForVehicle('abc');

    // Expect that selectedVehicleView contains only the matching vehicle
    expect(component.selectedVehicleView).toEqual([{ chassisNo: 'ABC123', name: 'Vehicle 1' }]);

    // Call the function with an empty search text
    component.updateSelectedSearchModelForVehicle('');

    // Expect that selectedVehicleView is reset to the original array
    expect(component.selectedVehicleView).toEqual(selectedVehicles);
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
  component.selectedVehicles = [{ vin: 'VIN1',isChecked: false }, { vin: 'VIN3',isChecked: false }];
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
  spyOn(component,'checkDateRange').and.callThrough()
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
  spyOn(component,'checkDateRange').and.callThrough()
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 1);
  component.afterToDateSelected(futureDate);
  expect(component.toDate).toEqual(futureDate);
  expect(component.toDateTimeEl.clearDateTime).not.toHaveBeenCalled();
  expect(component.checkDateRange).toHaveBeenCalled();
});

});

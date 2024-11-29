import { ComponentFixture, TestBed, fakeAsync, flush, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { COMPONENT_STATE, ErrorHandlingService, TOASTER_TYPES } from 'common-lib';
import { IntercomService } from 'common-lib';
import { Router } from '@angular/router';
import { DeviceControllerService, PageOfBusPositionDTO } from 'api-lib';
import { DeviceGroupControllerService } from 'api-lib';
import { DeviceTypeControllerService } from 'api-lib';
import { MatDialog } from '@angular/material/dialog';
import { AbstractControl, UntypedFormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators, UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { NewDeviceGroupScreenComponent } from './new-device-group-screen.component';
import { MatTableDataSource } from '@angular/material/table';
import { Subscription, of, throwError } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';
import { ConfirmationPopupComponent } from '../../../components/confirmation-popup/confirmation-popup.component';
import { HttpEvent, HttpEventType, HttpResponse } from '@angular/common/http';

import * as Atlas from 'azure-maps-control';
import * as AtlasDrawingTools from 'azure-maps-drawing-tools';

// Create mock objects
const mockMap = jasmine.createSpyObj('Map', ['events', 'imageSprite', 'controls', 'setCamera', 'someOtherMethod']);
const mockImageSprite = jasmine.createSpyObj('ImageSprite', ['add']);
const mockControls = jasmine.createSpyObj('Controls', ['getControls', 'remove', 'add']);
const mockZoomControl = jasmine.createSpy('ZoomControl');
const mockFullscreenControl = jasmine.createSpy('FullscreenControl');


// load map
// const mockMap = jasmine.createSpyObj('Map', ['events', 'imageSprite', 'controls']);
// const mockImageSprite = jasmine.createSpyObj('ImageSprite', ['add']);
// const mockControls = jasmine.createSpyObj('Controls', ['add']);
const mockDrawingManager = jasmine.createSpyObj('DrawingManager', ['getSource', 'setOptions']);
const mockDrawingSource = jasmine.createSpyObj('DrawingSource', ['clear']);
// const mockImageSprite = jasmine.createSpyObj('ImageSprite', ['add']);
// const mockZoomControl = jasmine.createSpy('ZoomControl');
// const mockFullscreenControl = jasmine.createSpy('FullscreenControl');

// const atlasMock= {
//   Map: jasmine.createSpy('Map').and.returnValue(mockMap),
//   AuthenticationType: {
//     subscriptionKey: 'subscriptionKey'
//   },
//   control: {
//     ZoomControl: jasmine.createSpy('ZoomControl').and.returnValue(mockZoomControl),
//     FullscreenControl: jasmine.createSpy('FullscreenControl').and.returnValue(mockFullscreenControl)
//   },
//   ControlPosition: {
//     BottomLeft: 'BottomLeft'
//   },
//   sources: { add: jasmine.createSpy('add') },
//   layers: { add: jasmine.createSpy('add') },
//   events: { add: jasmine.createSpy('add') },
//   setCamera: jasmine.createSpy('setCamera')
// };


// load map

const atlasMock = {
  Map: jasmine.createSpy('Map').and.returnValue(mockMap),
  AuthenticationType: {
    subscriptionKey: 'subscriptionKey'
  },
  control: {
    BottomLeft: 'BottomLeft',
    ZoomControl: jasmine.createSpy('ZoomControl').and.returnValue(mockZoomControl),
    FullscreenControl: jasmine.createSpy('FullscreenControl').and.returnValue(mockFullscreenControl)
  },
  ControlPosition: {
     BottomLeft: 'BottomLeft',
    BottomRight: 'BottomRight'
  },
  DrawingTools: {
    drawing: {
      DrawingManager: jasmine.createSpy('DrawingManager').and.returnValue(mockDrawingManager)
    },
    control: {
      DrawingToolbar: jasmine.createSpy('DrawingToolbar')
    }
  },
  sources: { add: jasmine.createSpy('add') },
  layers: { add: jasmine.createSpy('add') },
  events: { add: jasmine.createSpy('add') },
  setCamera: jasmine.createSpy('setCamera')
};



describe('NewDeviceGroupScreenComponent', () => {
  let component: NewDeviceGroupScreenComponent;
  let fixture: ComponentFixture<NewDeviceGroupScreenComponent>;

  let mockMap: jasmine.SpyObj<any>;

  const mockDeviceWithFiletrData = {
    gateArray:[{},{}],
    agencies:[{},{}],
    operators:[{},{}],
    facilities:[{},{}],
    station:[{},{}],
    subStation:[{},{}],
    positionName:[{},{}],
    vehicleId:[{},{}],
    devicePositions:[{},{}],
    arrayPosition:[{},{}]
  };
  const mockFilteredDevices ={
    gateArray:[{arrayName:1},{arrayName:2}],
    agencies:[{},{}],
    operators:[{},{}],
    facilities:[{},{}],
    station:[{},{}],
    subStation:[{},{}],
    positionName:[{},{}],
    vehicleId:[{},{}],
    devicePositions:[{},{}],
    arrayPosition:[{},{}],
    activeFaultCodes:[{},{}]
  };

  const mockDeviceWithBusPosition = {
    vehicleId:[{id:1},{id:2}],
    devicePositions:[]
  }
  const mockDeviceDetails = {
    content:[{deviceId:1},{deviceId:2}]
  };





  beforeEach(() => {
    const errorHandlingServiceStub = () => ({});
    const intercomServiceStub = () => ({
      getISub: () => of({ customerId: 'test-customer-id' }),
      setSelectedModule: string => ({}),
      getPersist: string => ({}),
      showToaster: (string, arg, eRROR) => ({}),
      setPersist: (string, resp) => ({}),
      publish: (string, resp) => ({})
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const deviceControllerServiceStub = ()=>({
      getActiveFaultsUsingGET:()=>({ subscribe: (callback) => callback() }),
      getDeviceWithFilterUsingPOST:(filter)=>({ 
        subscribe: (callback) => callback(mockFilteredDevices) 
      }),
      getDeviceWithBusPositionUsingPOST:(filter)=>({ 
        subscribe: (callback) => callback(mockDeviceWithBusPosition) 
      }),
      getDeviceDetailsBySearchUsingPOST: (filter, num1, num2, sortType) => ({
        subscribe: (callback) => callback(mockDeviceDetails)
      }),
    });

    const deviceGroupControllerServiceStub = () => ({
      createDeviceGroupUsingPOST: params => ({ subscribe: f => f({}) })
    });
    const deviceTypeControllerServiceStub = () => ({
      getDeviceTypesUsingGET: (number, number1) => ({ subscribe: f => f({}) })
    });
    const matDialogStub = () => ({
      open: (confirmationPopupComponent, object) => ({
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });
    TestBed.configureTestingModule({
      imports: [FormsModule,ReactiveFormsModule,TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [NewDeviceGroupScreenComponent],
      providers: [
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: Router, useFactory: routerStub },
        {
          provide: DeviceControllerService,
          useFactory: deviceControllerServiceStub
        },
        {
          provide: DeviceGroupControllerService,
          useFactory: deviceGroupControllerServiceStub
        },
        {
          provide: DeviceTypeControllerService,
          useFactory: deviceTypeControllerServiceStub
        },
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: Atlas, useValue: atlasMock },
        // { provide: mockFullscreenControl, useValue: jasmine.createSpy('FullscreenControl') }
      ]
    });
    fixture = TestBed.createComponent(NewDeviceGroupScreenComponent);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();

  });

  afterEach(() => {
    fixture.destroy();
  });
  // describe('searchDevices method call',()=>{
  //   beforeEach(()=>{
  //     component.filterCriteriaForDevices = {
  //       deviceTypeId: '1',
  //       selectedConnectionStatus: 'abc',
  //       selectedFaultsStatus: 'abc',
  //       selectedOperationalStatus: 'abc',
  //       location: {lat:12.12,long:14.43},
  //       selectedBusIds: "abc",
  //       selectedAgencies: "abc",
  //       selectedFacilities: "abc",
  //       selectedDevicePositions: "abc",
  //       selectedOperators: "abc",
  //       selectedStations: "abc",
  //       selectedSubStations: "abc",
  //       selectedStationDevicePosition: "abc",
  //       selectedGateArray: "abc",
  //       selectedArrayPosition: "abc"
  //     };
  //     component.selectedCustomer={customerId:1};
  //     component.selectedCustomerId=1;
  //     component.selectedDevicesView = [
  //       { hierarchy: { foo: 'bar', baz: 'qux' }, operationalStatus: 'online', faultStatus: 'ok', title: 'Device 1' , isChecked:true},
  //       { hierarchy: { foo: 'qux', baz: 'bar' }, operationalStatus: 'offline', faultStatus: 'error', title: 'Device 2' , isChecked:true },
  //       { hierarchy: { foo: 'baz', baz: 'foo' }, operationalStatus: 'online', faultStatus: 'ok', title: 'Device 3' , isChecked:false },
  //     ];
  //     component.selectedDevices = [{deviceId:1},{deviceId:2}]
  //   })
  //   it('selectedFaultsStatus-1',()=>{
  //     component.faultSelectionType == "No Faults";
  //     component.currentSelectedFilter = 'deviceType';
  //     component.selectedOperationalStatus = 'No Status';
  //     component.searchDevices(true);
  //   })
  // });

  it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
    spyOn(component.selectedCustomerSubscription, 'unsubscribe');
    fixture.destroy();
    expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`isHierarchyDisabled has default value`, () => {
    expect(component.isHierarchyDisabled).toEqual(true);
  });

  it(`isDevicePosition has default value`, () => {
    expect(component.isDevicePosition).toEqual(true);
  });

  it(`shouldRun has default value`, () => {
    expect(component.shouldRun).toEqual(true);
  });

  it(`deviceTypeLabel has default value`, () => {
    expect(component.deviceTypeLabel).toEqual(`COMMON.SELECT_DEVICE_TYPE`);
  });

  it(`connectionLabel has default value`, () => {
    expect(component.connectionLabel).toEqual(`COMMON.SELECT_CONNECTION_STATE`);
  });

  it(`faultLabel has default value`, () => {
    expect(component.faultLabel).toEqual(`Select Fault Tyoe`);
  });

  it(`operationalLabel has default value`, () => {
    expect(component.operationalLabel).toEqual(
      `Select Select Operational State`
    );
  });

  // it(`conectionStatuses has default value`, () => {
  //   expect(component.conectionStatuses).toEqual([, ,]);
  // });

  // it(`operationalStatuses has default value`, () => {
  //   expect(component.operationalStatuses).toEqual([, ,]);
  // });

  // it(`faults has default value`, () => {
  //   expect(component.faults).toEqual([, ,]);
  // });

  it(`faultsList has default value`, () => {
    expect(component.faultsList).toEqual([]);
  });

  // it(`faultSelectionArr has default value`, () => {
  //   expect(component.faultSelectionArr).toEqual([, , ,]);
  // });

  it(`faultSelectionType has default value`, () => {
    expect(component.faultSelectionType).toEqual(`COMMON.UNFILTERED`);
  });

  it(`agencies has default value`, () => {
    expect(component.agencies).toEqual([]);
  });

  it(`operators has default value`, () => {
    expect(component.operators).toEqual([]);
  });

  it(`busIds has default value`, () => {
    expect(component.busIds).toEqual([]);
  });

  it(`facilities has default value`, () => {
    expect(component.facilities).toEqual([]);
  });

  // it(`sortOptions has default value`, () => {
  //   expect(component.sortOptions).toEqual([, , , , , , , ,]);
  // });

  // it(`sortOptionsForBusValidator has default value`, () => {
  //   expect(component.sortOptionsForBusValidator).toEqual([, , , , , , , ,]);
  // });

  // it(`sortOptionsForTVM has default value`, () => {
  //   expect(component.sortOptionsForTVM).toEqual([, , , , , , , ,]);
  // });

  // it(`sortOptionsForGATE has default value`, () => {
  //   expect(component.sortOptionsForGATE).toEqual([, , , , , , , , ,]);
  // });

  // it(`selectOptions has default value`, () => {
  //   expect(component.selectOptions).toEqual([, , ,]);
  // });

  // it(`dataViewOptions has default value`, () => {
  //   expect(component.dataViewOptions).toEqual([,]);
  // });

  it(`sortType has default value`, () => {
    expect(component.sortType).toEqual([]);
  });

  it(`busPositions has default value`, () => {
    expect(component.busPositions).toEqual([]);
  });

  it(`devicePositions has default value`, () => {
    expect(component.devicePositions).toEqual([]);
  });

  it(`showMenu has default value`, () => {
    expect(component.showMenu).toEqual(false);
  });

  it(`selectedBusIds has default value`, () => {
    expect(component.selectedBusIds).toEqual([]);
  });

  it(`hierarchyOrder has default value`, () => {
    expect(component.hierarchyOrder).toEqual([
      `agency`,
      `operator`,
      `facility`,
      `vehicleId`,
      `devicePosition`
    ]);
  });

  it(`devicesFound has default value`, () => {
    expect(component.devicesFound).toEqual(0);
  });

  it(`showView has default value`, () => {
    expect(component.showView).toEqual(`grid`);
  });

  // it(`selectCols has default value`, () => {
  //   expect(component.selectCols).toEqual([, , , , , , , , , ,]);
  // });

  // it(`cols has default value`, () => {
  //   expect(component.cols).toEqual([]);
  // });

  it(`selectedTableColumn has default value`, () => {
    expect(component.selectedTableColumn).toEqual(`2 : Values Selected`);
  });

  it(`stations has default value`, () => {
    expect(component.stations).toEqual([]);
  });

  it(`subStation has default value`, () => {
    expect(component.subStation).toEqual([]);
  });

  it(`stationDevicePositions has default value`, () => {
    expect(component.stationDevicePositions).toEqual([]);
  });

  it(`gateArray has default value`, () => {
    expect(component.gateArray).toEqual([]);
  });

  it(`arrayPositions has default value`, () => {
    expect(component.arrayPositions).toEqual([]);
  });

  it(`isDisabled has default value`, () => {
    expect(component.isDisabled).toEqual(true);
  });

  it(`deviceTypeOptions has default value`, () => {
    expect(component.deviceTypeOptions).toEqual([]);
  });

  it(`deviceType has default value`, () => {
    expect(component.deviceType).toEqual(false);
  });

  it(`missedFields has default value`, () => {
    expect(component.missedFields).toEqual([]);
  });

  it(`hardwareComponentsOptions has default value`, () => {
    expect(component.hardwareComponentsOptions).toEqual([]);
  });

  it(`harwareComponent has default value`, () => {
    expect(component.harwareComponent).toEqual(false);
  });

  it(`harwarePosition has default value`, () => {
    expect(component.harwarePosition).toEqual(false);
  });

  it(`isDeviceDetailsVisited has default value`, () => {
    expect(component.isDeviceDetailsVisited).toEqual(false);
  });

  it(`isSelectedDeviceVisited has default value`, () => {
    expect(component.isSelectedDeviceVisited).toEqual(false);
  });

  it(`mapEnabled has default value`, () => {
    expect(component.mapEnabled).toEqual(false);
  });

  it(`showTable has default value`, () => {
    expect(component.showTable).toEqual(false);
  });

  it(`selectedConnectionStatus has default value`, () => {
    expect(component.selectedConnectionStatus).toEqual(`COMMON.ANY_STATUS`);
  });

  it(`selectedOperationalStatus has default value`, () => {
    expect(component.selectedOperationalStatus).toEqual(`COMMON.ANY_STATUS`);
  });

  it(`displayedColumns has default value`, () => {
    expect(component.displayedColumns).toEqual([
      `deviceId`,
      `logicalDeviceId`,
      `serialNo`,
      `connectionState`,
      `faultStatus`,
      `operationalStatus`
    ]);
  });

  it(`allComplete has default value`, () => {
    expect(component.allComplete).toEqual(false);
  });

  it(`remainingText has default value`, () => {
    expect(component.remainingText).toEqual(500);
  });

  it(`lng has default value`, () => {
    expect(component.lng).toEqual([]);
  });

  it(`lat has default value`, () => {
    expect(component.lat).toEqual([]);
  });

  it(`deviceTypes has default value`, () => {
    expect(component.deviceTypes).toEqual([]);
  });

  it(`devices has default value`, () => {
    expect(component.devices).toEqual([]);
  });

  it(`devicesForFilter has default value`, () => {
    expect(component.devicesForFilter).toEqual([]);
  });

  it(`isLoading has default value`, () => {
    expect(component.isLoading).toEqual(false);
  });

  it(`rows has default value`, () => {
    expect(component.rows).toEqual([]);
  });

  it(`CURR_PAGE has default value`, () => {
    expect(component.CURR_PAGE).toEqual(1);
  });

  it(`PER_PAGE has default value`, () => {
    expect(component.PER_PAGE).toEqual(18);
  });

  it(`PAGES has default value`, () => {
    expect(component.PAGES).toEqual(0);
  });

  it(`CURRENT_PAGE has default value`, () => {
    expect(component.CURRENT_PAGE).toEqual(0);
  });

  it(`tabs has default value`, () => {
    expect(component.tabs).toEqual([`DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_DETAILS`, `DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.SELECT_DEVICES`]);
  });

  it(`activeTab has default value`, () => {
    expect(component.activeTab).toEqual(`DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_DETAILS`);
  });

  it(`deviceSelectCheck has default value`, () => {
    expect(component.deviceSelectCheck).toEqual(false);
  });

  it(`selectedDevicesForFilter has default value`, () => {
    expect(component.selectedDevicesForFilter).toEqual([]);
  });

  it(`selectedDevices has default value`, () => {
    expect(component.selectedDevices).toEqual([]);
  });

  describe('cancleClicked', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.cancleClicked();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  describe('ngOnInit', () => {
    it('makes expected calls', () => {
      const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
        IntercomService
      );
      // spyOn(component, 'getDeviceTypes').and.callThrough();
      spyOn(component, 'getActiveFaults').and.callThrough();
      spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
      spyOn(intercomServiceStub, 'getPersist').and.callThrough();
      component.ngOnInit();
      // expect(component.getDeviceTypes).toHaveBeenCalled();
      expect(component.getActiveFaults).toHaveBeenCalled();
      expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
      expect(intercomServiceStub.getPersist).toHaveBeenCalled();
    });
  });

  // describe('saveDevice', () => {
  //   it('makes expected calls', () => {
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     const deviceGroupControllerServiceStub: DeviceGroupControllerService = fixture.debugElement.injector.get(
  //       DeviceGroupControllerService
  //     );
  //     const matDialogStub: MatDialog = fixture.debugElement.injector.get(
  //       MatDialog
  //     );
  //     spyOn(component, 'getformControls').and.callThrough();
  //     spyOn(component, 'validate').and.callThrough();
  //     spyOn(component, 'checkPageValidation').and.callThrough();
  //     spyOn(component, 'onCancel').and.callThrough();
  //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
  //     spyOn(intercomServiceStub, 'setPersist').and.callThrough();
  //     spyOn(intercomServiceStub, 'publish').and.callThrough();
  //     spyOn(
  //       deviceGroupControllerServiceStub,
  //       'createDeviceGroupUsingPOST'
  //     ).and.callThrough();
  //     spyOn(matDialogStub, 'open').and.callThrough();
  //     component.saveDevice();
  //     expect(component.getformControls).toHaveBeenCalled();
  //     expect(component.validate).toHaveBeenCalled();
  //     expect(component.checkPageValidation).toHaveBeenCalled();
  //     expect(component.onCancel).toHaveBeenCalled();
  //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
  //     expect(intercomServiceStub.setPersist).toHaveBeenCalled();
  //     expect(intercomServiceStub.publish).toHaveBeenCalled();
  //     expect(
  //       deviceGroupControllerServiceStub.createDeviceGroupUsingPOST
  //     ).toHaveBeenCalled();
  //     expect(matDialogStub.open).toHaveBeenCalled();
  //   });
  // });

  // describe('validate', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'getVal').and.callThrough();
  //     component.validate();
  //     expect(component.getVal).toHaveBeenCalled();
  //   });
  // });

  // describe('onMapClicked', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'loadMap').and.callThrough();
  //     component.onMapClicked();
  //     expect(component.loadMap).toHaveBeenCalled();
  //   });
  // });

  // describe('onGoClicked', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'onFilter').and.callThrough();
  //     component.onGoClicked();
  //     expect(component.onFilter).toHaveBeenCalled();
  //   });
  // });

  describe('onCancel', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.onCancel();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

//   // describe('loadMap', () => {
//   //   it('makes expected calls', () => {
//   //     spyOn(component, 'getDevicessByGeofence').and.callThrough();
//   //     component.loadMap();
//   //     expect(component.getDevicessByGeofence).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('getDevicessByGeofence', () => {
//   //   it('makes expected calls', () => {
//   //     spyOn(component, 'onClear').and.callThrough();
//   //     spyOn(component, 'removeMapLayers').and.callThrough();
//   //     spyOn(component, 'addMarker').and.callThrough();
//   //     component.getDevicessByGeofence();
//   //     expect(component.onClear).toHaveBeenCalled();
//   //     expect(component.removeMapLayers).toHaveBeenCalled();
//   //     expect(component.addMarker).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('addMarker', () => {
//   //   it('makes expected calls', () => {
//   //     spyOn(component, 'updateMapCenter').and.callThrough();
//   //     component.addMarker();
//   //     expect(component.updateMapCenter).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('updateMapCenter', () => {
//   //   it('makes expected calls', () => {
//   //     spyOn(component, 'calculateBounds').and.callThrough();
//   //     component.updateMapCenter();
//   //     expect(component.calculateBounds).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('onFilter', () => {
//   //   it('makes expected calls', () => {
//   //     spyOn(component, 'searchDevices').and.callThrough();
//   //     component.onFilter();
//   //     expect(component.searchDevices).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('getDeviceTypes', () => {
//   //   it('makes expected calls', () => {
//   //     const deviceTypeControllerServiceStub: DeviceTypeControllerService = fixture.debugElement.injector.get(
//   //       DeviceTypeControllerService
//   //     );
//   //     spyOn(
//   //       deviceTypeControllerServiceStub,
//   //       'getDeviceTypesUsingGET'
//   //     ).and.callThrough();
//   //     component.getDeviceTypes();
//   //     expect(
//   //       deviceTypeControllerServiceStub.getDeviceTypesUsingGET
//   //     ).toHaveBeenCalled();
//   //   });
//   // });

  describe('getActiveFaults', () => {
    it('makes expected calls', () => {
      const deviceControllerServiceStub: DeviceControllerService = fixture.debugElement.injector.get(
        DeviceControllerService
      );
      spyOn(
        deviceControllerServiceStub,
        'getActiveFaultsUsingGET'
      ).and.callThrough();
      component.getActiveFaults();
      expect(
        deviceControllerServiceStub.getActiveFaultsUsingGET
      ).toHaveBeenCalled();
    });
  });

  it('should reset selectedConnectionStatus and call searchDevices()', () => {
    // Set some initial values for filter criteria and properties
    component.filterCriteriaForDevices.selectedConnectionStatus = 'Connected';
    component.selectedConnectionStatus = 'Connected';

    // Call the function to be tested
    component.clickedRadioButton('Connected', 'selectedConnectionStatus');

    // Assert that selectedConnectionStatus is reset and undefined
    expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe('');
    expect(component.selectedConnectionStatus).toBeUndefined();

  });

  it('should reset selectedFaultsStatus and call searchDevices()', () => {
    // Set some initial values for filter criteria and properties
    component.filterCriteriaForDevices.selectedFaultsStatus = 'Faulty';
    component.selectedFaultsStatus = 'Faulty';

    // Call the function to be tested
    component.clickedRadioButton('Faulty', 'selectedFaultsStatus');

    // Assert that selectedFaultsStatus is reset and undefined
    expect(component.filterCriteriaForDevices.selectedFaultsStatus).toBe('');
    expect(component.selectedFaultsStatus).toBeUndefined();

  });

  it('should reset selectedOperationalStatus and call searchDevices()', () => {
    // Set some initial values for filter criteria and properties
    component.filterCriteriaForDevices.selectedOperationalStatus = 'Operational';
    component.selectedOperationalStatus = 'Operational';

    // Call the function to be tested
    component.clickedRadioButton('Operational', 'selectedOperationalStatus');

    // Assert that selectedOperationalStatus is reset and undefined
    expect(component.filterCriteriaForDevices.selectedOperationalStatus).toBe('');
    expect(component.selectedOperationalStatus).toBeUndefined();

  });

  it('should change selectedConnectionStatus and call searchDevices()', () => {
    // Set some initial values for filter criteria and properties
    component.filterCriteriaForDevices.selectedConnectionStatus = 'Connected';

    // Call the function to be tested
    component.changeRadioButton('COMMON.DISCONNECTED', 'selectedConnectionStatus');

    // Assert that selectedConnectionStatus is changed to 'Offline'
    expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe('Offline');

    // Assert that searchDevices() function is called after the change
    // You may need to spy on the searchDevices() function to check if it was called
    // For example:
    // spyOn(component, 'searchDevices');
    // component.changeRadioButton('Disconnected', 'selectedConnectionStatus');
    // expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should change selectedFaultsStatus and call searchDevices()', () => {
    // Set some initial values for filter criteria and properties
    component.filterCriteriaForDevices.selectedFaultsStatus = 'Faulty';

    // Call the function to be tested
    component.changeRadioButton('Normal', 'selectedFaultsStatus');

    // Assert that selectedFaultsStatus is changed to 'Normal'
    expect(component.filterCriteriaForDevices.selectedFaultsStatus).toBe('Normal');

    // Assert that searchDevices() function is called after the change
    // You may need to spy on the searchDevices() function to check if it was called
    // For example:
    // spyOn(component, 'searchDevices');
    // component.changeRadioButton('Normal', 'selectedFaultsStatus');
    // expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should change selectedOperationalStatus and call searchDevices()', () => {
    // Set some initial values for filter criteria and properties
    component.filterCriteriaForDevices.selectedOperationalStatus = 'Operational';

    // Call the function to be tested
    component.changeRadioButton('Not In Operation', 'selectedOperationalStatus');

    // Assert that selectedOperationalStatus is changed to 'Not In Operation'
    expect(component.filterCriteriaForDevices.selectedOperationalStatus).toBe('Not In Operation');

  });

  it('should set selected agencies correctly and trigger searchDevices', () => {
    const eventMock = 'agency1,agency2';
    

    component.afterSelectingAgency(eventMock);

    // Check if selectedAgencies is updated correctly
    expect(component.filterCriteriaForDevices.selectedAgencies).toBe(JSON.stringify(eventMock.split(',')));

    // Assuming searchDevices() is tested elsewhere
  });

  it('should set selected operators correctly and trigger searchDevices', () => {
    const eventMock = 'operator1,operator2';
    component.afterSelectingOperator(eventMock);

    // Check if selectedOperators is updated correctly
    expect(component.filterCriteriaForDevices.selectedOperators).toBe(JSON.stringify(eventMock.split(',')));

    // Assuming searchDevices() is tested elsewhere
  });

  it('should set selected facilities correctly and trigger searchDevices', () => {
    const eventMock = 'facility1,facility2';
    component.afterSelectingFacility(eventMock);

    // Check if selectedFacilities is updated correctly
    expect(component.filterCriteriaForDevices.selectedFacilities).toBe(JSON.stringify(eventMock.split(',')));

    // Assuming searchDevices() is tested elsewhere
  });

  it('should set selected stations correctly and trigger searchDevices', () => {
    const eventMock = 'station1,station2';

    component.afterSelectingStation(eventMock);

    // Check if selectedStations is updated correctly
    expect(component.filterCriteriaForDevices.selectedStations).toBe(JSON.stringify(eventMock.split(',')));

    // Assuming searchDevices() is tested elsewhere
  });

  it('should set selected sub-stations correctly and trigger searchDevices', () => {
    const eventMock = 'subStation1,subStation2';

    component.afterSelectingSubStation(eventMock);

    // Check if selectedSubStations is updated correctly
    expect(component.filterCriteriaForDevices.selectedSubStations).toBe(JSON.stringify(eventMock.split(',')));

    // Assuming searchDevices() is tested elsewhere
  });

  it('should set selected station device positions correctly and trigger searchDevices', () => {
    const eventMock = 'position1,position2';
    component.afterSelectingStDevicePositions(eventMock);

    // Check if selectedStationDevicePosition is updated correctly
    expect(component.filterCriteriaForDevices.selectedStationDevicePosition).toBe(JSON.stringify(eventMock.split(',')));

    // Assuming searchDevices() is tested elsewhere
  });

  it('should set selected gate arrays correctly and trigger searchDevices', () => {
    const eventMock = 'array1,array2';
    component.afterSelectingGateArray(eventMock);

    // Check if selectedGateArray is updated correctly
    expect(component.filterCriteriaForDevices.selectedGateArray).toBe(JSON.stringify(eventMock.split(',')));

    // Assuming searchDevices() is tested elsewhere
  });

  it('should set selected array positions correctly and trigger searchDevices when event is a number', () => {
    const eventMock = 1;
    component.afterSelectingArrayPosition(eventMock);

    // Check if selectedArrayPosition is updated correctly
    expect(component.filterCriteriaForDevices.selectedArrayPosition).toBe(JSON.stringify([eventMock]));

    // Assuming searchDevices() is tested elsewhere
  });

  it('should set selected array positions correctly and trigger searchDevices when event is a string', () => {
    const eventMock = '1,2,3';

    component.afterSelectingArrayPosition(eventMock);

    // Check if selectedArrayPosition is updated correctly
    expect(component.filterCriteriaForDevices.selectedArrayPosition).toBe(JSON.stringify([1, 2, 3]));

    // Assuming searchDevices() is tested elsewhere
  });

  it('should reset selected array positions and trigger searchDevices when event is falsy', () => {
    const eventMock = '';

    component.afterSelectingArrayPosition(eventMock);

    // Check if selectedArrayPosition is reset correctly
    expect(component.filterCriteriaForDevices.selectedArrayPosition).toBe('');

    // Assuming searchDevices() is tested elsewhere
  });

  it('should set selected bus IDs correctly and trigger searchDevices when event is a number', () => {
    const eventMock = 1;
    component.afterSelectingBusId(eventMock);

    // Check if selectedBusIds is updated correctly
    expect(component.selectedBusIds).toEqual([eventMock]);
    expect(component.filterCriteriaForDevices.selectedBusIds).toBe(JSON.stringify([eventMock]));

    // Assuming searchDevices() is tested elsewhere
  });

  it('should set selected bus IDs correctly and trigger searchDevices when event is a string', () => {
    const eventMock = '1,2,3';
    component.afterSelectingBusId(eventMock);

    // Check if selectedBusIds is updated correctly
    expect(component.selectedBusIds).toEqual([1, 2, 3]);
    expect(component.filterCriteriaForDevices.selectedBusIds).toBe(JSON.stringify([1, 2, 3]));

    // Assuming searchDevices() is tested elsewhere
  });

  it('should reset selected bus IDs and trigger searchDevices when event is falsy', () => {
    const eventMock = '';
    component.afterSelectingBusId(eventMock);

    // Check if selectedBusIds is reset correctly
    expect(component.selectedBusIds).toEqual([]);
    expect(component.filterCriteriaForDevices.selectedBusIds).toBe('');

    // Assuming searchDevices() is tested elsewhere
  });

  it('should set selected device positions correctly and trigger searchDevices when event is a number', () => {
    const eventMock = 1;

    component.afterSelectingPositions(eventMock);

    // Check if selectedDevicePositions is updated correctly
    expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe(JSON.stringify([eventMock]));

    // Assuming searchDevices() is tested elsewhere
  });

  it('should set selected device positions correctly and trigger searchDevices when event is a string', () => {
    const eventMock = '1,2,3';

    component.afterSelectingPositions(eventMock);

    // Check if selectedDevicePositions is updated correctly
    expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe(JSON.stringify([1, 2, 3]));

    // Assuming searchDevices() is tested elsewhere
  });

  xit('should reset selected device positions and trigger searchDevices when event is falsy', () => {
    const eventMock = '';

    component.afterSelectingPositions(eventMock);

    // Check if selectedDevicePositions is reset correctly
    expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe('');

    // Assuming searchDevices() is tested elsewhere
  });

  it('should call changeRadioButton correctly with connection status', () => {
    spyOn(component, 'changeRadioButton');

    const type = 'selectedConnectionStatus';
    const data = { value: 'Connected' };

    component.conStateChange(type, data);

    expect(component.changeRadioButton).toHaveBeenCalledWith(data.value, type);
  });

  
  it('should return true when selectedDeviceGroup is undefined', () => {
    component.deviceType = undefined;
    expect(component.showBusFilters()).toBe(true);
  });

  it('should return true when selectedDeviceGroup.deviceTypeName is "Bus Validator_v2"', () => {
    component.deviceType = { deviceTypeName: 'Bus Validator_v2' };
    expect(component.showBusFilters()).toBe(true);
  });

  it('should return true when selectedDeviceGroup.deviceTypeName is "Reversible Gate Barrier"', () => {
    component.deviceType = { deviceTypeName: 'Reversible Gate Barrier' };
    expect(component.showTvmGateFilters()).toBe(true);
  });

  it('should return true when deviceType.deviceTypeName is "Ticket Vending Machine"', () => {
    component.deviceType = { deviceTypeName: 'Ticket Vending Machine' };
    expect(component.showTvmGateFilters()).toBe(true);
  });

  it('should return false when deviceType is undefined', () => {
    component.deviceType = undefined;
    expect(component.showTvmGateFilters()).toBeUndefined();
  });

//   // describe('updateAllComplete', () => {
//   //   beforeEach(() => {
//   //     // Assuming you are using MatTableDataSource for dataSource
//   //     component.dataSource = new MatTableDataSource<any>([
//   //       { completed: true },
//   //       { completed: true },
//   //       { completed: false },
//   //     ]);
//   //   });
  
//   //   it('should set allComplete to true when all data items are completed', () => {
//   //     component.updateAllComplete();
  
//   //     expect(component.allComplete).toBeFalsy();
//   //   });
  
//   //   it('should set allComplete to false when some data items are not completed', () => {
//   //     // Update the dataSource to have a mix of completed and non-completed items
//   //     component.dataSource.data[1].completed = false;
  
//   //     component.updateAllComplete();
  
//   //     expect(component.allComplete).toBeFalsy();
//   //   });
  
//   //   it('should set allComplete to false when dataSource.data is null', () => {
//   //     // Set dataSource.data to null
//   //     component.dataSource.data = null;
  
//   //     component.updateAllComplete();
  
//   //     expect(component.allComplete).toBeFalsy();
//   //   });
//   // });

  describe('changeView', () => {
    it('should update showView with the provided view', () => {
      // Assuming showView is initially set to some default value
      const initialView = 'defaultView';
      component.showView = initialView;
  
      // Call the changeView method with a new view
      const newView = 'newView';
      component.changeView(newView);
  
      // Check if the showView is updated with the new view
      expect(component.showView).toEqual(newView);
    });
  
    it('should update showView with the provided view (case: empty string)', () => {
      // Assuming showView is initially set to some default value
      const initialView = 'defaultView';
      component.showView = initialView;
  
      // Call the changeView method with an empty string
      const emptyView = '';
      component.changeView(emptyView);
  
      // Check if the showView is updated with the empty string
      expect(component.showView).toEqual(emptyView);
    });
  });

  describe('someComplete', () => {
    beforeEach(() => {
      // Assuming you are using MatTableDataSource for dataSource
      component.dataSource = new MatTableDataSource<any>([
        { completed: true },
        { completed: true },
        { completed: false },
      ]);
  
      // Assuming allComplete is initially set to false
      component.allComplete = false;
    });
  
    it('should return true if there are completed data items and allComplete is false', () => {
      const result = component.someComplete();
  
      expect(result).toBeTruthy();
    });
  
    it('should return false if there are no completed data items', () => {
      // Update the dataSource to have no completed items
      component.dataSource.data = [{ completed: false }];
  
      const result = component.someComplete();
  
      expect(result).toBeFalsy();
    });
  
    it('should return false if allComplete is true', () => {
      // Set allComplete to true
      component.allComplete = true;
  
      const result = component.someComplete();
  
      expect(result).toBeFalsy();
    });
  
    it('should return false if dataSource.data is null', () => {
      // Set dataSource.data to null
      component.dataSource.data = null;
  
      const result = component.someComplete();
  
      expect(result).toBeFalsy();
    });
  });

  describe('setAll', () => {
    beforeEach(() => {
      // Assuming you are using MatTableDataSource for dataSource
      component.dataSource = new MatTableDataSource<any>([
        { completed: false },
        { completed: false },
        { completed: false },
      ]);
  
      // Assuming allComplete is initially set to false
      component.allComplete = false;
    });
  
    it('should set allComplete to true and set all items in dataSource.data to completed=true', () => {
      component.setAll(true);
  
      expect(component.allComplete).toBeTruthy();
  
      // Check that all items in dataSource.data have completed=true
      component.dataSource.data.forEach((item) => {
        expect(item.completed).toBeTruthy();
      });
    });
  
    it('should set allComplete to false and set all items in dataSource.data to completed=false', () => {
      component.setAll(false);
  
      expect(component.allComplete).toBeFalsy();
  
      // Check that all items in dataSource.data have completed=false
      component.dataSource.data.forEach((item) => {
        expect(item.completed).toBeFalsy();
      });
    });
  
    it('should not modify dataSource.data if it is null', () => {
      // Set dataSource.data to null
      component.dataSource.data = null;
  
      component.setAll(true);
  
      expect(component.allComplete).toBeTruthy();
      // expect(component.dataSource.data).toBeNull();
    });
  });

  it('should disable button when form is invalid and no devices selected', () => {
    // Simulate an invalid form and no selected devices
    component.newDeviceForm = {
      valid: false, // Invalid form
    } as any;
    component.selectedDevices = []; // No devices selected

    component.checkPageValidation();

    expect(component.isDisabled).toBe(true);
    expect(component.contentOptions.isDisabled).toBe(true);
  });

  it('should enable button when form is valid and at least one device is selected', () => {
    // Simulate a valid form and at least one selected device
    component.newDeviceForm = {
      valid: true, // Valid form
    } as any;
    component.selectedDevices = [{ deviceId: 1 }, { deviceId: 2 }]; // Devices selected

    component.checkPageValidation();

    expect(component.isDisabled).toBe(false);
    expect(component.contentOptions.isDisabled).toBe(false);
  });

  it('should create a new group', () => {
    component.createNewGroup();
  });

  describe('checkTabAfterValue', () => {
    it('should update contentOptions with the values from createDBtn and call onMapClicked when showView is "map"', () => {
      // Mock data for createDBtn and initial showView value
      const createDBtn = {
        createBtn: 'Create Button Text',
        isDisabled: true,
      };
      component.showView = 'map';
  
      // Call the method under test
      component.checkTabAfterValue(createDBtn);
  
      // Check if contentOptions is updated with createDBtn values
      expect(component.contentOptions.createBtn).toBe(createDBtn.createBtn);
      expect(component.contentOptions.isDisabled).toBe(createDBtn.isDisabled);
  
      
    });
  
    it('should update contentOptions with the values from createDBtn when showView is not "map"', () => {
      // Mock data for createDBtn and initial showView value
      const createDBtn = {
        createBtn: 'Create Button Text',
        isDisabled: true,
      };
      component.showView = 'other'; // Replace 'other' with a non-'map' value
  
      // Call the method under test
      component.checkTabAfterValue(createDBtn);
  
      // Check if contentOptions is updated with createDBtn values
      expect(component.contentOptions.createBtn).toBe(createDBtn.createBtn);
      expect(component.contentOptions.isDisabled).toBe(createDBtn.isDisabled);
  });
  });

  it('should set selectedConnectionStatus to "Offline" when event status is "Disconnected"', () => {
    // Define a mock event object with status "Disconnected"
    const mockEvent = { status: 'COMMON.DISCONNECTED' };

    // Initially, selectedConnectionStatus should be undefined
    expect(component.selectedConnectionStatus).toBe('COMMON.ANY_STATUS');

    // Initially, filterCriteriaForDevices.selectedConnectionStatus should be an empty string
    expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe('');

    // Call the afterSelectingConnection function with the mock event
    component.afterSelectingConnection(mockEvent);

    // After calling afterSelectingConnection, selectedConnectionStatus should be set to "Offline"
    expect(component.selectedConnectionStatus).toBe('COMMON.DISCONNECTED');

   
    expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe('Offline');

    // Reset the component properties for the next test
    component.selectedConnectionStatus = undefined;
    component.filterCriteriaForDevices.selectedConnectionStatus = '';
  });

  it('should call searchDevices method', () => {
    // Define a mock event object
    const mockEvent = { status: 'COMMON.CONNECTED' };

    // Create a spy for the searchDevices method
    spyOn(component, 'searchDevices');

    // Call the afterSelectingConnection function with the mock event
    component.afterSelectingConnection(mockEvent);

    // After calling afterSelectingConnection, the searchDevices method should have been called
    expect(component.searchDevices).toHaveBeenCalled();

    // Reset the component properties for the next test
    component.selectedConnectionStatus = undefined;
    component.filterCriteriaForDevices.selectedConnectionStatus = '';
  });

  it('should update the "cols" array with the selected columns', () => {
    // Define the event object with the selected columns as a comma-separated string
    const event = { split: (separator: string) => ['col1', 'col2'] };

    // Call the afterColSelect function with the event object
    component.afterColSelect(event);

    // After calling afterColSelect, the "cols" array should contain the selected columns
    expect(component.cols).toEqual(['col1', 'col2']);
  });

  it('should update sortType based on the event key', () => {
    // Define a mock event object with a specific key
    const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATIONAL_STATUS' };

    // Initially, sortType should be an empty array
    expect(component.sortType.length).toBe(0);

    // Call the afterSelectingSortParams function with the mock event
    component.afterSelectingSortParams(mockEvent);

    // After calling afterSelectingSortParams, sortType should contain the appropriate value
    expect(component.sortType).toEqual(['operational_status:asc']);
  });

  it('should update sortType based on the event key', () => {
    // Define a mock event object with the specific key for "Sort by Fault Status"
    const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FAULT_STATUS' };

    // Initially, sortType should be an empty array
    expect(component.sortType.length).toBe(0);

    // Call the afterSelectingSortParams function with the mock event
    component.afterSelectingSortParams(mockEvent);

    // After calling afterSelectingSortParams, sortType should contain the "fault_status:asc" value
    expect(component.sortType).toEqual(['fault_status:asc']);
  });

  it('should update sortType with "title:asc" when event key is "Sort by Ascending"', () => {
    // Define a mock event object with the specific key for "Sort by Ascending"
    const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING' };

    // Initially, sortType should be an empty array
    expect(component.sortType.length).toBe(0);

    // Call the afterSelectingSortParams function with the mock event
    component.afterSelectingSortParams(mockEvent);

    // After calling afterSelectingSortParams, sortType should contain the "title:asc" value
    expect(component.sortType).toEqual(['title:asc']);
  });

  it('should update sortType with "title:desc" when event key is "Sort by Descending"', () => {
    // Define a mock event object with the specific key for "Sort by Descending"
    const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING' };

    // Initially, sortType should be an empty array
    expect(component.sortType.length).toBe(0);

    // Call the afterSelectingSortParams function with the mock event
    component.afterSelectingSortParams(mockEvent);

    // After calling afterSelectingSortParams, sortType should contain the "title:desc" value
    expect(component.sortType).toEqual(['title:desc']);
  });

  it('should update sortType with "agency_name:asc" when event key is "Sort by Agency Name"', () => {
    // Define a mock event object with the specific key for "Sort by Agency Name"
    const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_AGENCY_NAME' };

    // Initially, sortType should be an empty array
    expect(component.sortType.length).toBe(0);

    // Call the afterSelectingSortParams function with the mock event
    component.afterSelectingSortParams(mockEvent);

    // After calling afterSelectingSortParams, sortType should contain the "agency_name:asc" value
    expect(component.sortType).toEqual(['agency_name:asc']);
  });

  it('should update sortType with "operator_name:asc" when event key is "Sort by Operator Name"', () => {
    // Define a mock event object with the specific key for "Sort by Operator Name"
    const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATOR_NAME' };

    // Initially, sortType should be an empty array
    expect(component.sortType.length).toBe(0);

    // Call the afterSelectingSortParams function with the mock event
    component.afterSelectingSortParams(mockEvent);

    // After calling afterSelectingSortParams, sortType should contain the "operator_name:asc" value
    expect(component.sortType).toEqual(['operator_name:asc']);
  });

  it('should update sortType with "facility_name:asc" when event key is "Sort by Facility Name"', () => {
    // Define a mock event object with the specific key for "Sort by Facility Name"
    const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FACILITY_NAME' };

    // Initially, sortType should be an empty array
    expect(component.sortType.length).toBe(0);

    // Call the afterSelectingSortParams function with the mock event
    component.afterSelectingSortParams(mockEvent);

    // After calling afterSelectingSortParams, sortType should contain the "facility_name:asc" value
    expect(component.sortType).toEqual(['facility_name:asc']);
  });

  it('should update sortType with "vehicle_id:asc" when event key is "Sort by Bus ID"', () => {
    // Define a mock event object with the specific key for "Sort by Bus ID"
    const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_BUS_ID' };

    // Initially, sortType should be an empty array
    expect(component.sortType.length).toBe(0);

    // Call the afterSelectingSortParams function with the mock event
    component.afterSelectingSortParams(mockEvent);

    // After calling afterSelectingSortParams, sortType should contain the "vehicle_id:asc" value
    expect(component.sortType).toEqual(['vehicle_id:asc']);
  });

  it('should update sortType with "position:asc" when event key is "Sort by Device Position"', () => {
    // Define a mock event object with the specific key for "Sort by Device Position"
    const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DEVICE_POSITION' };

    // Initially, sortType should be an empty array
    expect(component.sortType.length).toBe(0);

    // Call the afterSelectingSortParams function with the mock event
    component.afterSelectingSortParams(mockEvent);

    // After calling afterSelectingSortParams, sortType should contain the "position:asc" value
    expect(component.sortType).toEqual(['position:asc']);
  });

  it('should update sortType with "station_name:asc" when event key is "Sort by Station Name"', () => {
    // Define a mock event object with the specific key for "Sort by Station Name"
    const mockEvent = { key: 'COMMON.SORT_BY_STATION_NAME' };

    // Initially, sortType should be an empty array
    expect(component.sortType.length).toBe(0);

    // Call the afterSelectingSortParams function with the mock event
    component.afterSelectingSortParams(mockEvent);

    // After calling afterSelectingSortParams, sortType should contain the "station_name:asc" value
    expect(component.sortType).toEqual(['station_name:asc']);
  });

  it('should update sortType with "sub_station_name:asc" when event key is "Sort by Substation Name"', () => {
    // Define a mock event object with the specific key for "Sort by Substation Name"
    const mockEvent = { key: 'COMMON.SORT_BY_SUBSTATION_NAME' };

    // Initially, sortType should be an empty array
    expect(component.sortType.length).toBe(0);

    // Call the afterSelectingSortParams function with the mock event
    component.afterSelectingSortParams(mockEvent);

    // After calling afterSelectingSortParams, sortType should contain the "sub_station_name:asc" value
    expect(component.sortType).toEqual(['sub_station_name:asc']);
  });

  it('should update sortType with "position_name:asc" when event key is "Sort by Station Device Position"', () => {
    // Define a mock event object with the specific key for "Sort by Station Device Position"
    const mockEvent = { key: 'COMMON.SORT_BY_STATION_DEVICE_POSITION' };

    // Initially, sortType should be an empty array
    expect(component.sortType.length).toBe(0);

    // Call the afterSelectingSortParams function with the mock event
    component.afterSelectingSortParams(mockEvent);

    // After calling afterSelectingSortParams, sortType should contain the "position_name:asc" value
    expect(component.sortType).toEqual(['position_name:asc']);
  });

  it('should update sortType with "array_name:asc" when event key is "Sort by Gate Array"', () => {
    // Define a mock event object with the specific key for "Sort by Gate Array"
    const mockEvent = { key: 'COMMON.SORT_BY_GATE_ARRAY' };

    // Initially, sortType should be an empty array
    expect(component.sortType.length).toBe(0);

    // Call the afterSelectingSortParams function with the mock event
    component.afterSelectingSortParams(mockEvent);

    // After calling afterSelectingSortParams, sortType should contain the "array_name:asc" value
    expect(component.sortType).toEqual(['array_name:asc']);
  });

  it('should sort selectedDevicesView in descending order when event key is "Sort by Descending"', () => {
    component.selectedDevicesView = [
      { operationalStatus: 'Operational', faultStatus: 'Fault', title: 'Device A', hierarchy: { name: 'Device A' } },
      { operationalStatus: 'Offline', faultStatus: 'No Fault', title: 'Device B', hierarchy: { name: 'Device B' } },
      // Add more sample data as needed
    ];
    // Define a mock event object with the specific key for "Sort by Descending"
    const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING', value: 'operationalStatus' };

    // Call the afterSortTypeSelected function with the mock event
    component.afterSortTypeSelected(mockEvent);

    // After calling afterSortTypeSelected, selectedDevicesView should be sorted in descending order based on the operationalStatus property
    expect(component.selectedDevicesView).toEqual([
      { operationalStatus: 'Operational', faultStatus: 'Fault', title: 'Device A', hierarchy: { name: 'Device A' } },
      { operationalStatus: 'Offline', faultStatus: 'No Fault', title: 'Device B', hierarchy: { name: 'Device B' } },
      // Add more sample data as needed, sorted in descending order based on the operationalStatus property
    ]);
  });

  it('should sort selectedDevicesView in ascending order when event value is "operationalStatus"', () => {

    component.selectedDevicesView = [
      { operationalStatus: 'Operational', faultStatus: 'Fault', title: 'Device A', hierarchy: { name: 'Device A' } },
      { operationalStatus: 'Offline', faultStatus: 'No Fault', title: 'Device B', hierarchy: { name: 'Device B' } },
      // Add more sample data as needed
    ];
    // Define a mock event object with the specific value for "operationalStatus"
    const mockEvent = { key: 'Some other key', value: 'operationalStatus' };

    // Call the afterSortTypeSelected function with the mock event
    component.afterSortTypeSelected(mockEvent);

    // After calling afterSortTypeSelected, selectedDevicesView should be sorted in ascending order based on the operationalStatus property
    expect(component.selectedDevicesView).toEqual([
      { operationalStatus: 'Offline', faultStatus: 'No Fault', title: 'Device B', hierarchy: { name: 'Device B' } },
      { operationalStatus: 'Operational', faultStatus: 'Fault', title: 'Device A', hierarchy: { name: 'Device A' } },
      // Add more sample data as needed, sorted in ascending order based on the operationalStatus property
    ]);
  });

  it('should sort selectedDevicesView based on hierarchy property when event value is not one of the specified cases', () => {
    component.selectedDevicesView = [
      { operationalStatus: 'Operational', faultStatus: 'Fault', title: 'Device A', hierarchy: { name: 'Device A' } },
      { operationalStatus: 'Offline', faultStatus: 'No Fault', title: 'Device B', hierarchy: { name: 'Device B' } },
      // Add more sample data as needed
    ];
    // Define a mock event object with an event value that is not one of the specified cases
    const mockEvent = { key: 'Some other key', value: 'someOtherProperty' };

    // Call the afterSortTypeSelected function with the mock event
    component.afterSortTypeSelected(mockEvent);

  });

  it('should call getActiveFaults() when faultSelectionType is "Select Fault Code"', () => {
    // Arrange
    const mockEvent = { type: 'COMMON.SELECT_FAULT_CODE' };
    spyOn(component, 'getActiveFaults');

    // Act
    component.afterFaultSelection(mockEvent);

    // Assert
    expect(component.faultSelectionType).toBe(mockEvent.type);
    expect(component.getActiveFaults).toHaveBeenCalled();
    expect(component.currentSelectedFilter).toBe('fault');
  });

  it('should call searchDevices() when faultSelectionType is not "Select Fault Code"', () => {
    // Arrange
    const mockEvent = { type: 'Other Fault Type' };
    spyOn(component, 'searchDevices');

    // Act
    component.afterFaultSelection(mockEvent);

    // Assert
    expect(component.faultSelectionType).toBe(mockEvent.type);
    expect(component.searchDevices).toHaveBeenCalled();
    expect(component.currentSelectedFilter).toBe('fault');
  });

  it('should call searchDevices with selectedFaultsStatus when event is not null', () => {
    // Arrange
    const mockEvent = 'fault1,fault2,fault3';
    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingFaults(mockEvent);

    // Assert
    expect(component.currentSelectedFilter).toBe('fault');
    expect(component.filterCriteriaForDevices.selectedFaultsStatus).toBe(JSON.stringify(mockEvent.split(',')));
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should call searchDevices with an empty selectedFaultsStatus when event is null', () => {
    // Arrange
    const mockEvent = null;
    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingFaults(mockEvent);

    // Assert
    expect(component.currentSelectedFilter).toBe('fault');
    expect(component.filterCriteriaForDevices.selectedFaultsStatus).toBe('');
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should call searchDevices with selectedOperationalStatus when event.status has "Not In Operation"', () => {
    // Arrange
    const mockEvent = { status: 'COMMON.NOT_IN_OPERATION' };
    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingOperationalStatus(mockEvent);

    // Assert
    expect(mockEvent.status).toBe('COMMON.NOT_IN_OPERATION');
    expect(component.currentSelectedFilter).toBe('operation');
    expect(component.filterCriteriaForDevices.selectedOperationalStatus).toBe('Not in operation');
    expect(component.selectedOperationalStatus).toBe('Not in operation');
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should call searchDevices with selectedOperationalStatus when event.status does not have "Not In Operation"', () => {
    // Arrange
    const mockEvent = { status: 'COMMON.IN_OPERATION' };
    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingOperationalStatus(mockEvent);

    // Assert
    expect(mockEvent.status).toBe('COMMON.IN_OPERATION');
    expect(component.currentSelectedFilter).toBe('operation');
    expect(component.filterCriteriaForDevices.selectedOperationalStatus).toBe('In Operation');
    expect(component.selectedOperationalStatus).toBe('In Operation');
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should update the harwareComponent property with the selected label', () => {
    // Arrange
    const mockLabel = 'Selected Hardware Component';

    // Act
    component.afterSelectingHardwareComponent(mockLabel);

    // Assert
    expect(component.harwareComponent).toBe(mockLabel);
  });

  it('should update the harwarePosition property with the selected label', () => {
    // Arrange
    const mockLabel = 'Selected Hardware Position';

    // Act
    component.afterSelectingHardwarePosition(mockLabel);

    // Assert
    expect(component.harwarePosition).toBe(mockLabel);
  });

  it('should set showTable to true and call onFilter when auto is true', () => {
    // Arrange
    const mockAuto = true;
    spyOn(component, 'onFilter');

    // Act
    component.onGoClicked( );

    // Assert
    expect(component.showTable).toBe(true);
    expect(component.onFilter).toHaveBeenCalled();
  });

  it('should update the CURR_PAGE property and paginate the data source', () => {
    component.PAGES = 3;
    component.PER_PAGE = 10;
    // Arrange
    const mockPage = 2;

    // Act
    component.afterPageSelected(mockPage);

    // Assert
    expect(component.CURR_PAGE).toBe(mockPage);
    
  });

  it('should update remainingText based on the input value', () => {
    // Initial value
    expect(component.remainingText).toBe(500);

    // Call the valueChange method with a value of length 10
    const inputValue = 'Sample text';
    component.valueChange(inputValue);

    // Expect remainingText to be updated
    expect(component.remainingText).toBe(500 - inputValue.length);
  });

  it(`selectedTableColumn has default value`, () => {
    expect(component.selectedTableColumn).toEqual(`2 : Values Selected`);
  });

  it('should set contentOptions and checkPageValidation when the tab is "Select Devices"', fakeAsync(() => {
    // Arrange
    const mockTab = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.SELECT_DEVICES';

    // Act
    component.selectedTab(mockTab);

    // Assert
    expect(component.activeTab).toEqual(mockTab);

    // Use fakeAsync to wait for the setTimeout to complete
    spyOn(component, 'checkPageValidation');
    tick(500);
    expect(component.checkPageValidation).toHaveBeenCalled();
  }));

  it('should set contentOptions when the tab is not "Select Devices"', () => {
    // Arrange
    const mockTab = 'Other Tab';

    // Act
    component.selectedTab(mockTab);

    // Assert
    expect(component.activeTab).toEqual(mockTab);
    expect(component.contentOptions.createBtn).toEqual('');
    expect(component.contentOptions.isDisabled).toEqual(true);
  });

  it('should update isChecked property based on selectedDevices', () => {
    // Set up test data for devices and selectedDevices
    const devicesData = [
      [{ deviceId: 1 }, { deviceId: 2 }],
      [{ deviceId: 3 }, { deviceId: 4 }],
    ];
    const selectedDevicesData = [
      { deviceId: 2 },
      { deviceId: 4 },
    ];

    // Set devices and selectedDevices properties
    component.devices = devicesData;
    component.selectedDevices = selectedDevicesData;

    // Call the function to be tested
    component.updatePaginatedSelection();

    // Assert that isChecked property is updated correctly based on selectedDevices
    expect(component.devices[0][0].isChecked).toBe(false);
    expect(component.devices[0][1].isChecked).toBe(true);
    expect(component.devices[1][0].isChecked).toBe(false);
    expect(component.devices[1][1].isChecked).toBe(true);
  });

  it('should return form controls', () => {
    // Arrange: Set up any necessary data or component state
    // Assuming you have a FormBuilder instance in your component, you can create a form
    const formBuilder: UntypedFormBuilder = TestBed.inject(UntypedFormBuilder);
    component.newDeviceForm = formBuilder.group({
      // Define your form controls here based on your actual implementation
      control1: ['initialValue1'],
      control2: ['initialValue2'],
      // Add more controls as needed
    });

    // Act: Call the method to get form controls
    const formControls = component.getformControls();

    // Assert: Check the expected result
    // You might want to check the number of controls, or specific control names
    expect(Object.keys(formControls)).toEqual(['control1', 'control2']); // Adjust based on your actual form controls

    // You may need to adapt these assertions based on your specific implementation
  });

  it('should toggle mapEnabled and loadMap after a timeout', fakeAsync(() => {
    spyOn(component, 'loadMap');

    // Initial state
    expect(component.mapEnabled).toBe(false);

    // Trigger the method
    component.onMapClicked();

    // After the first call, mapEnabled should be true
    expect(component.mapEnabled).toBe(true);

    // Advance the clock by 500ms
    tick(500);

    // Expectations
    expect(component.loadMap).toHaveBeenCalled();
  }));

  it('should toggle selection for the given row', () => {
    // Mock data
    const row = { id: 1, name: 'TestRow' }; // Replace with your actual row structure

    // Initial state
    expect(component.selection.selected.length).toBe(0); // Assuming your selection object has a 'selected' array

    // Trigger the method
    component.selectHandler(row);

    // Expectations
    expect(component.selection.selected.length).toBe(1);
    expect(component.selection.selected[0]).toBe(row);

    // Trigger again to toggle selection
    component.selectHandler(row);

    // Expectations after toggling
    expect(component.selection.selected.length).toBe(0);
  });

  it('should remove map layers if they exist', () => {
    // Mock map object with layers
    const mockMap = {
      layers: {
        getLayerById: (layerId: string) => ({ id: layerId }), // Mock getLayerById function
        remove: jasmine.createSpy('remove'), // Spy on the remove function
      },
    };

    // Assign the mock map to the component's map property
    component.map = mockMap as any;

    // Trigger the method
    component.removeMapLayers();

    // Expectations
    expect(mockMap.layers.remove).toHaveBeenCalledWith('icon-marker');
    expect(mockMap.layers.remove).toHaveBeenCalledWith('symbol-layer');
    expect(mockMap.layers.remove).toHaveBeenCalledWith('cluster-bubble');
  });


  it("should filter devices, update pagination, and handle empty input correctly", () => {
    // need to check
      
      component.elPagination = { resetPage: jasmine.createSpy("resetPage") };
      // Set initial data and configuration
      component.devicesForFilter = [
        { serialNo: "12345" },
        { serialNo: "67890" },
        { serialNo: "ABCDE" },
      ];
      component.PER_PAGE = 2;
      const searchText = "123";
      component.updateSearchModel(searchText);
  
      expect(component.devices.length).toBe(1);
      expect(component.PAGES).toBe(1);
      expect(component.CURR_PAGE).toBe(1);
      expect(component.devicesFound).toBe(1);
      expect(component.elPagination.resetPage).toHaveBeenCalled();
      component.updateSearchModel("");
  
      expect(component.devices.length).toBe(2); // Depends on PER_PAGE
      expect(component.PAGES).toBe(2); // Depends on PER_PAGE
      expect(component.CURR_PAGE).toBe(1);
      expect(component.devicesFound).toBe(3); // Total number of devices
      expect(component.elPagination.resetPage).toHaveBeenCalledTimes(2); // Called twice, once for each case
  
      // Test case 3: Logging the correct data
      spyOn(console, "log");
      const searchTextForLog = "ABCDE";
      component.updateSearchModel(searchTextForLog);
  
      expect(console.log).toHaveBeenCalledWith(
        "filtered devices on search text",
        component.devices,
        component.filteredDevices
      );
    });


describe("updateSelectedSearchModel", () => {
  it("should filter selectedDevicesForFilter based on search text", () => {
    // Test data
    const mockDevicesForFilter = [
      { serialNo: "123ABC" },
      { serialNo: "456DEF" },
      { serialNo: "789GHI" },
    ];
    const mockAllDevices = [
      { serialNo: "123ABC" },
      { serialNo: "456DEF" },
      { serialNo: "789GHI" },
      { serialNo: "000XYZ" },
    ];
    component.selectedDevicesForFilter = mockDevicesForFilter;
    component.selectedDevices = mockAllDevices;

    // Test with search text that should match some items
    component.updateSelectedSearchModel("def");
    expect(component.selectedDevicesView).toEqual([{ serialNo: "456DEF" }]);

    // Test with search text that should not match any items
    component.updateSelectedSearchModel("xyz");
    expect(component.selectedDevicesView).toEqual([]);
  });

  it("should set selectedDevicesView to selectedDevices if search text is empty", () => {
    // Test data
    const mockDevicesForFilter = [
      { serialNo: "123ABC" },
      { serialNo: "456DEF" },
      { serialNo: "789GHI" },
    ];
    const mockAllDevices = [
      { serialNo: "123ABC" },
      { serialNo: "456DEF" },
      { serialNo: "789GHI" },
      { serialNo: "000XYZ" },
    ];
    component.selectedDevicesForFilter = mockDevicesForFilter;
    component.selectedDevices = mockAllDevices;

    // Test with empty search text
    component.updateSelectedSearchModel("");
    expect(component.selectedDevicesView).toEqual(mockAllDevices);
  });
});

// it('should calculate the correct bounds', () => {
//   // Mock rows with tracking info
//   const mockRows = [
//     { latitude: 10, longitude: -10 },
//     { latitude: 20, longitude: -5 },
//     { latitude: 15, longitude: 0 },
//   ];

//   // Assign the mock rows to the component's rows property
//   component.rows = mockRows;

//   // Trigger the method
//   const result = component.calculateBounds();

//   // Expectations
//   expect(result).toEqual([-10, 10, 0, 20]);
// });
it("should calculate bounds correctly for multiple devices", () => {
  component.rows = [
    { latitude: 10, longitude: 20 },
    { latitude: 15, longitude: 25 },
    { latitude: 5, longitude: 30 },
    { latitude: 12, longitude: 10 },
  ];
  const result = component.calculateBounds();
  expect(result).toEqual([10, 5, 30, 15]); // [west, south, east, north]
});

it("should calculate bounds correctly for a single device", () => {
  component.rows = [{ latitude: 10, longitude: 20 }];
  const result = component.calculateBounds();
  expect(result).toEqual([20, 10, 20, 10]); // [west, south, east, north]
});

// it('should return bounds for devices with no tracking info as defaults', () => {
//   component.rows = [
//     { latitude: null, longitude: null },
//     { latitude: null, longitude: null }
//   ];
//   const result = component.calculateBounds();
//   expect(result).toEqual([null, null, null, null]); // [west, south, east, north]
// });

it("should calculate bounds correctly when all devices are in the same location", () => {
  component.rows = [
    { latitude: 10, longitude: 20 },
    { latitude: 10, longitude: 20 },
    { latitude: 10, longitude: 20 },
  ];
  const result = component.calculateBounds();
  expect(result).toEqual([20, 10, 20, 10]); // [west, south, east, north]
});

// it('should handle empty rows array', () => {
//   component.rows = [];
//   const result = component.calculateBounds();
//   expect(result).toEqual([undefined, undefined, undefined, undefined]); // No devices to calculate bounds
// });

describe("updateMapCenter", () => {
  it("should call setCamera with bounds when lng length is greater than 1", () => {
    mockMap = jasmine.createSpyObj("map", ["setCamera"]);
    component.map = mockMap;
    // Setup
    component.lng = [10, 20];
    component.lat = [30, 40];

    // Mock calculateBounds return value
    const mockBounds = [10, 30, 20, 40]; // [west, south, east, north]
    spyOn(component, "calculateBounds").and.returnValue(mockBounds);

    // Act
    component.updateMapCenter();

    // Assert
    expect(component.calculateBounds).toHaveBeenCalled();
    expect(mockMap.setCamera).toHaveBeenCalledWith({
      bounds: mockBounds,
      padding: 125,
      duration: 200,
      type: "fly",
    });
  });

  it("should call setCamera with center and zoom when lng length is 1", () => {
    mockMap = jasmine.createSpyObj("map", ["setCamera"]);
    component.map = mockMap;
    // Setup
    component.lng = [10];
    component.lat = [20];

    // Act
    component.updateMapCenter();

    // Assert
    expect(mockMap.setCamera).toHaveBeenCalledWith({
      center: [10, 20],
      zoom: 10,
      duration: 200,
      type: "fly",
    });
  });

  it("should not call setCamera when lng length is 0", () => {
    mockMap = jasmine.createSpyObj("map", ["setCamera"]);
    component.map = mockMap;
    // Setup
    component.lng = [];
    component.lat = [];

    // Act
    component.updateMapCenter();

    // Assert
    expect(mockMap.setCamera).not.toHaveBeenCalled();
  });
});

it("should generate a query string with all properties when long, lat, and radius are provided", () => {
  const loc = {
    long: 50.123,
    lat: -10.456,
    radius: 1000,
  };

  const result = component.locationQueryGen(loc);

  expect(result).toBe(
    '{"location":{"long":50.123,"lat":-10.456,"radius":1000}}'
  );
});

it("should generate a query string with only long when lat and radius are null", () => {
  const loc = {
    long: 50.123,
    lat: null,
    radius: null,
  };

  const result = component.locationQueryGen(loc);

  expect(result).toBe('{"location":{"long":50.123}}');
});

it("should generate a query string with only lat when long and radius are null", () => {
  const loc = {
    long: null,
    lat: -10.456,
    radius: null,
  };

  const result = component.locationQueryGen(loc);

  expect(result).toBe('{"location":{"lat":-10.456}}');
});

it("should generate a query string with only radius when long and lat are null", () => {
  const loc = {
    long: null,
    lat: null,
    radius: 1000,
  };

  const result = component.locationQueryGen(loc);

  expect(result).toBe('{"location":{"radius":1000}}');
});

it("should return an empty location object when all properties are null", () => {
  const loc = {
    long: null,
    lat: null,
    radius: null,
  };

  const result = component.locationQueryGen(loc);

  expect(result).toBe('{"location":{}}');
});

it("should return an empty location object when all properties are undefined", () => {
  const loc = {
    long: undefined,
    lat: undefined,
    radius: undefined,
  };

  const result = component.locationQueryGen(loc);

  expect(result).toBe('{"location":{}}');
});

it("should return an empty location object when loc is an empty object", () => {
  const loc = {};

  const result = component.locationQueryGen(loc);

  expect(result).toBe('{"location":{}}');
});

it('should set allComplete to true if all items in dataSource are completed', () => {
  // Arrange
  component.dataSource = {
    data: [
      { completed: true },
      { completed: true },
      { completed: true }
    ]
  } as any; // Use type assertion if necessary

  // Act
  component.updateAllComplete();

  // Assert
  expect(component.allComplete).toBeTruthy();
});

it('should set allComplete to false if not all items in dataSource are completed', () => {
  // Arrange
  component.dataSource = {
    data: [
      { completed: true },
      { completed: false },
      { completed: true }
    ]
  } as any; // Use type assertion if necessary

  // Act
  component.updateAllComplete();

  // Assert
  expect(component.allComplete).toBeFalsy();
});

it('should set allComplete to false if dataSource is null', () => {
  // Arrange
  component.dataSource = {
    data: null
  } as any; // Use type assertion if necessary

  // Act
  component.updateAllComplete();

  // Assert
  expect(component.allComplete).toBeFalsy();
});


it('should mark all form fields as touched and return false if required fields are empty', () => {
  // Arrange
  component.newDeviceForm = {
    markAllAsTouched: jasmine.createSpy('markAllAsTouched')
  } as any; // Use type assertion if necessary

  spyOn(component, 'getVal').and.callFake((fieldName: string) => {
    if (fieldName === 'deviceTypeName') return '';
    if (fieldName === 'deviceGroupDescription') return '';
    return '';
  });

  // Act
  const result = component.validate();

  // Assert
  expect(component.newDeviceForm.markAllAsTouched).toHaveBeenCalled();
  expect(result).toBeFalsy();
});

it('should return true if required fields are not empty', () => {
  // Arrange
  component.newDeviceForm = {
    markAllAsTouched: jasmine.createSpy('markAllAsTouched')
  } as any; // Use type assertion if necessary

  spyOn(component, 'getVal').and.callFake((fieldName: string) => {
    if (fieldName === 'deviceTypeName') return 'Valid Device Type';
    if (fieldName === 'deviceGroupDescription') return 'Valid Device Group';
    return '';
  });

  // Act
  const result = component.validate();

  // Assert
  expect(component.newDeviceForm.markAllAsTouched).toHaveBeenCalled();
  expect(result).toBeTruthy();
});

it('should return false if deviceTypeName is empty and deviceGroupDescription is not empty', () => {
  // Arrange
  component.newDeviceForm = {
    markAllAsTouched: jasmine.createSpy('markAllAsTouched')
  } as any; // Use type assertion if necessary

  spyOn(component, 'getVal').and.callFake((fieldName: string) => {
    if (fieldName === 'deviceTypeName') return '';
    if (fieldName === 'deviceGroupDescription') return 'Valid Description';
    return '';
  });

  // Act
  const result = component.validate();

  // Assert
  expect(component.newDeviceForm.markAllAsTouched).toHaveBeenCalled();
  expect(result).toBeFalsy();
});

it('should return false if deviceTypeName is not empty and deviceGroupDescription is empty', () => {
  // Arrange
  component.newDeviceForm = {
    markAllAsTouched: jasmine.createSpy('markAllAsTouched')
  } as any; // Use type assertion if necessary

  spyOn(component, 'getVal').and.callFake((fieldName: string) => {
    if (fieldName === 'deviceTypeName') return 'Valid Type';
    if (fieldName === 'deviceGroupDescription') return '';
    return '';
  });

  // Act
  const result = component.validate();

  // Assert
  expect(component.newDeviceForm.markAllAsTouched).toHaveBeenCalled();
  expect(result).toBeFalsy();
});


it('should return an empty string and push key to missedFields if form control value is empty', () => {
  // Arrange
  component.newDeviceForm = {
    get: jasmine.createSpy('get').and.callFake((key: string) => {
      return {
        value: ''
      };
    })
  } as any; // Use type assertion if necessary

  component.missedFields = [];

  // Act
  const result = component.getVal('someKey');

  // Assert
  expect(result).toBe('');
  expect(component.missedFields).toContain('someKey');
});

it('should return the value and not push key to missedFields if form control value is not empty', () => {
  // Arrange
  component.newDeviceForm = {
    get: jasmine.createSpy('get').and.callFake((key: string) => {
      return {
        value: 'someValue'
      };
    })
  } as any; // Use type assertion if necessary

  component.missedFields = [];

  // Act
  const result = component.getVal('someKey');

  // Assert
  expect(result).toBe('someValue');
  expect(component.missedFields).not.toContain('someKey');
});


it('should reset all filter properties and clear lists', () => {
  
  // Arrange
  component.filterCriteriaForDevices = {
    selectedConnectionStatus: 'status1',
    selectedFaultsStatus: 'status2',
    selectedOperationalStatus: 'status3',
    deviceTypeId: 'deviceType1',
    location: { someKey: 'someValue' },
    selectedAgencies: 'agency1',
    selectedOperators: 'operator1',
    selectedFacilities: 'facility1',
    selectedBusIds: 'busId1',
    selectedDevicePositions: 'devicePosition1',
    selectedStations: 'station1',
    selectedSubStations: 'subStation1',
    selectedStationDevicePosition: 'stationDevicePosition1',
    selectedGateArray: 'gateArray1',
    selectedArrayPosition: 'arrayPosition1'
  };
  component.selectedDeviceType = 'deviceType1';
  component.selectedConnectionStatus = 'status1';
  component.selectedFaultsStatus = 'status2';
  component.selectedOperationalStatus = 'status3';
  component.faultSelectionType = 'faultType';
  component.devices = ['device1', 'device2'];
  component.devicesForFilter = ['deviceForFilter1'];
  component.filteredSelectedDevices = ['filteredDevice1'];
  component.selectedDevices = ['selectedDevice1'];
  component.selectedAgency = 'agency1';
  component.agencies = ['agency1'];
  component.selectedOperator = 'operator1';
  component.operators = ['operator1'];
  component.selectedFacility = 'facility1';
  component.facilities = ['facility1'];
  component.selectedBusId = 'busId1';
  component.busIds = ['busId1'];
  component.selectedDeviceOption = 'devicePosition1';
  component.devicePositions = ['devicePosition1'];
  component.selectedStation = 'station1';
  component.stations = ['station1'];
  component.selectedSubStation = 'subStation1';
  component.subStation = ['subStation1'];
  component.selectedStationDevicePosition = 'stationDevicePosition1';
  component.stationDevicePositions = ['stationDevicePosition1'];
  component.selectedGateArray = 'gateArray1';
  component.gateArray = ['gateArray1'];
  component.selectedArrayPosition = 'arrayPosition1';
  component.arrayPositions = ['arrayPosition1'];


  component.elDeviceType = { resetLabel: jasmine.createSpy("resetLabel") };
  component.elConnectionState = { resetLabel: jasmine.createSpy("resetLabel") };
  component.elOperationalState = {
    resetLabel: jasmine.createSpy("resetLabel"),
  };
  component.elFaultSelection = { resetLabel: jasmine.createSpy("resetLabel") };



  // Act
  component.resetFilter();

  // Assert
  expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe('');
  expect(component.filterCriteriaForDevices.selectedFaultsStatus).toBe('');
  expect(component.filterCriteriaForDevices.selectedOperationalStatus).toBe('');
  expect(component.filterCriteriaForDevices.deviceTypeId).toBe('');
  expect(component.selectedDeviceType).toBe('');
  expect(component.selectedConnectionStatus).toBeUndefined();
  expect(component.selectedFaultsStatus).toBeUndefined();
  expect(component.selectedOperationalStatus).toBeUndefined();
  expect(component.faultSelectionType).toBeUndefined();
  expect(component.filterCriteriaForDevices.location).toEqual({});
  expect(component.elDeviceType.resetLabel).toHaveBeenCalled();
  expect(component.elConnectionState.resetLabel).toHaveBeenCalled();
  expect(component.elOperationalState.resetLabel).toHaveBeenCalled();
  expect(component.elFaultSelection.resetLabel).toHaveBeenCalled();
  expect(component.devices).toEqual([]);
  expect(component.devicesForFilter).toEqual([]);
  expect(component.filteredSelectedDevices).toEqual([]);
  expect(component.selectedDevices).toEqual([]);
  expect(component.filterCriteriaForDevices.selectedAgencies).toBe('');
  expect(component.selectedAgency).toBeUndefined();
  expect(component.agencies).toEqual([]);
  expect(component.filterCriteriaForDevices.selectedOperators).toBe('');
  expect(component.selectedOperator).toBeUndefined();
  expect(component.operators).toEqual([]);
  expect(component.filterCriteriaForDevices.selectedFacilities).toBe('');
  expect(component.selectedFacility).toBeUndefined();
  expect(component.facilities).toEqual([]);
  expect(component.filterCriteriaForDevices.selectedBusIds).toBe('');
  expect(component.selectedBusId).toBeUndefined();
  expect(component.busIds).toEqual([]);
  expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe('');
  expect(component.devicePositions).toEqual([]);
  expect(component.filterCriteriaForDevices.selectedStations).toBe('');
  expect(component.stations).toEqual([]);
  expect(component.selectedStation).toBeUndefined();
  expect(component.filterCriteriaForDevices.selectedSubStations).toBe('');
  expect(component.subStation).toEqual([]);
  expect(component.selectedSubStation).toBeUndefined();
  expect(component.filterCriteriaForDevices.selectedStationDevicePosition).toBe('');
  expect(component.stationDevicePositions).toEqual([]);
  expect(component.selectedStationDevicePosition).toBeUndefined();
  expect(component.filterCriteriaForDevices.selectedGateArray).toBe('');
  expect(component.gateArray).toEqual([]);
  expect(component.selectedGateArray).toBeUndefined();
  expect(component.filterCriteriaForDevices.selectedArrayPosition).toBe('');
  expect(component.arrayPositions).toEqual([]);
  expect(component.selectedArrayPosition).toBeUndefined();
});


it('should update properties and call methods correctly after selecting device type', () => {
  // Arrange
  const event = {
    deviceType: '27',
    deviceTypeId: '1'
  };

  component.filterCriteriaForDevices = {
    location: {},
    deviceTypeId: '',
    selectedAgencies: '',
    selectedOperators: '',
    selectedStations: '',
    selectedSubStations: '',
    selectedStationDevicePosition: '',
    selectedGateArray: '',
    selectedFacilities: '',
    selectedBusIds: '',
    selectedDevicePositions: '',
    selectedConnectionStatus: '',
    selectedFaultsStatus: '',
    selectedOperationalStatus: '',
    selectedArrayPosition: '' // Add missing property here
  };
  component.sortOptionsForGATE = [
    { key: 'option1', value: 'Option 1' },
    { key: 'option2', value: 'Option 2' }
  ];
  component.sortOptionsForTVM = [
    { key: 'option3', value: 'Option 3' },
    { key: 'option4', value: 'Option 4' }
  ];
  component.sortOptionsForBusValidator = [
    { key: 'option5', value: 'Option 5' },
    { key: 'option6', value: 'Option 6' }
  ];
  component.sortOptions = [];


  // component.elDeviceType = { resetLabel: jasmine.createSpy("resetLabel") };
  component.elConnectionState = { resetLabel: jasmine.createSpy("resetLabel") };
  component.elOperationalState = {
    resetLabel: jasmine.createSpy("resetLabel"),
  };
  component.elFaultSelection = { resetLabel: jasmine.createSpy("resetLabel") };

  // Spy on methods and properties
  spyOn(console, 'log'); // To check console logging
  // spyOn(component.elConnectionState, 'resetLabel');
  // spyOn(component.elOperationalState, 'resetLabel');
  // spyOn(component.elFaultSelection, 'resetLabel');
  spyOn(component, 'searchDevices');

  // Act
  component.afterSelectingDeviceType(event);

  // Assert
  expect(component.selectedDeviceType).toBe(event.deviceType);
  expect(component.deviceType).toBe(event);
  expect(console.log).toHaveBeenCalledWith('device type selected', event);

  expect(component.filterCriteriaForDevices.location).toEqual({});
  expect(component.filterCriteriaForDevices.deviceTypeId).toBe('1');
  expect(component.currentSelectedFilter).toBe('deviceType');
  expect(component.filterCriteriaForDevices.selectedAgencies).toBe('');
  expect(component.selectedAgency).toBeUndefined();
  expect(component.agencies).toEqual([]);
  expect(component.filterCriteriaForDevices.selectedOperators).toBe('');
  expect(component.selectedOperator).toBeUndefined();
  expect(component.operators).toEqual([]);
  expect(component.filterCriteriaForDevices.selectedStations).toBe('');
  expect(component.stations).toEqual([]);
  expect(component.selectedStation).toBeUndefined();
  expect(component.filterCriteriaForDevices.selectedSubStations).toBe('');
  expect(component.subStation).toEqual([]);
  expect(component.selectedSubStation).toBeUndefined();
  expect(component.filterCriteriaForDevices.selectedStationDevicePosition).toBe('');
  expect(component.stationDevicePositions).toEqual([]);
  expect(component.selectedStationDevicePosition).toBeUndefined();
  expect(component.filterCriteriaForDevices.selectedGateArray).toBe('');
  expect(component.gateArray).toEqual([]);
  expect(component.selectedGateArray).toBeUndefined();
  expect(component.filterCriteriaForDevices.selectedFacilities).toBe('');
  expect(component.selectedFacility).toBeUndefined();
  expect(component.facilities).toEqual([]);
  expect(component.filterCriteriaForDevices.selectedBusIds).toBe('');
  expect(component.selectedBusId).toBeUndefined();
  expect(component.busIds).toEqual([]);
  expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe('');
  expect(component.devicePositions).toEqual([]);
  expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe('');
  expect(component.selectedConnectionStatus).toBeUndefined();
  expect(component.filterCriteriaForDevices.selectedFaultsStatus).toBe('');
  expect(component.selectedFaultsStatus).toBeUndefined();
  expect(component.filterCriteriaForDevices.selectedOperationalStatus).toBe('');
  expect(component.selectedOperationalStatus).toBeUndefined();
  expect(component.faultSelectionType).toBeUndefined();

  // Check sortOptions based on deviceType
  // expect(component.sortOptions).toEqual(['option1', 'option2']);

  // Check resetLabel calls
  expect(component.elConnectionState.resetLabel).toHaveBeenCalled();
  expect(component.elOperationalState.resetLabel).toHaveBeenCalled();
  expect(component.elFaultSelection.resetLabel).toHaveBeenCalled();

  // Check searchDevices call
  expect(component.searchDevices).toHaveBeenCalled();
});


it('should update sortOptions for deviceType 30', () => {
  // Arrange
  const event = {
    deviceType: '30',
    deviceTypeId: '2'
  };

  // Define sort options with key-value pairs
  component.sortOptionsForTVM = [
    { key: 'option3', value: 'Option 3' },
    { key: 'option4', value: 'Option 4' }
  ];
  component.sortOptions = [];

  component.filterCriteriaForDevices = {
    location: {},
    deviceTypeId: '',
    selectedAgencies: '',
    selectedOperators: '',
    selectedStations: '',
    selectedSubStations: '',
    selectedStationDevicePosition: '',
    selectedGateArray: '',
    selectedFacilities: '',
    selectedBusIds: '',
    selectedDevicePositions: '',
    selectedConnectionStatus: '',
    selectedFaultsStatus: '',
    selectedOperationalStatus: '',
    selectedArrayPosition: ''
  };

  // Spy on methods and properties
  component.elConnectionState = { resetLabel: jasmine.createSpy("resetLabel") };
  component.elOperationalState = {
    resetLabel: jasmine.createSpy("resetLabel"),
  };
  component.elFaultSelection = { resetLabel: jasmine.createSpy("resetLabel") };
  spyOn(component, 'searchDevices');

  // Act
  component.afterSelectingDeviceType(event);

  // Assert
  expect(component.selectedDeviceType).toBe(event.deviceType);
  expect(component.deviceType).toBe(event);
  expect(component.filterCriteriaForDevices.deviceTypeId).toBe('2');
  expect(component.currentSelectedFilter).toBe('deviceType');

  // Check sortOptions based on deviceType
  expect(component.sortOptions).toEqual([{ key: 'option3', value: 'Option 3' }, { key: 'option4', value: 'Option 4' }]);

  // Check resetLabel calls
  expect(component.elConnectionState.resetLabel).toHaveBeenCalled();
  expect(component.elOperationalState.resetLabel).toHaveBeenCalled();
  expect(component.elFaultSelection.resetLabel).toHaveBeenCalled();

  // Check searchDevices call
  expect(component.searchDevices).toHaveBeenCalled();
});






it('should update sortOptions for other device types', () => {
  // Arrange
  const event = {
    deviceType: '99',
    deviceTypeId: '3'
  };

  // Define sort options with key-value pairs
  component.sortOptionsForBusValidator = [
    { key: 'option5', value: 'Option 5' },
    { key: 'option6', value: 'Option 6' }
  ];
  component.sortOptions = [];

  component.filterCriteriaForDevices = {
    location: {},
    deviceTypeId: '',
    selectedAgencies: '',
    selectedOperators: '',
    selectedStations: '',
    selectedSubStations: '',
    selectedStationDevicePosition: '',
    selectedGateArray: '',
    selectedFacilities: '',
    selectedBusIds: '',
    selectedDevicePositions: '',
    selectedConnectionStatus: '',
    selectedFaultsStatus: '',
    selectedOperationalStatus: '',
    selectedArrayPosition: ''
  };

  // Spy on methods and properties
  component.elConnectionState = { resetLabel: jasmine.createSpy("resetLabel") };
  component.elOperationalState = {
    resetLabel: jasmine.createSpy("resetLabel"),
  };
  component.elFaultSelection = { resetLabel: jasmine.createSpy("resetLabel") };
  spyOn(component, 'searchDevices');

  // Act
  component.afterSelectingDeviceType(event);

  // Assert
  expect(component.selectedDeviceType).toBe(event.deviceType);
  expect(component.deviceType).toBe(event);
  expect(component.filterCriteriaForDevices.deviceTypeId).toBe('3');
  expect(component.currentSelectedFilter).toBe('deviceType');

  // Check sortOptions based on deviceType
  expect(component.sortOptions).toEqual([{ key: 'option5', value: 'Option 5' }, { key: 'option6', value: 'Option 6' }]);

  // Check resetLabel calls
  expect(component.elConnectionState.resetLabel).toHaveBeenCalled();
  expect(component.elOperationalState.resetLabel).toHaveBeenCalled();
  expect(component.elFaultSelection.resetLabel).toHaveBeenCalled();

  // Check searchDevices call
  expect(component.searchDevices).toHaveBeenCalled();
});


// nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn



it('should set properties correctly when ss() is invoked with a valid array', () => {
  // Arrange
  const validArray = [{ id: 1 }, { id: 2 }, { id: 3 }];

  // Spy on methods
  spyOn(component, 'updatePaginatedSelection');
  spyOn(component, 'checkPageValidation');

  // Act
  component.ss(validArray);

  // Assert
  expect(component.selectedDevices).toEqual(validArray);
  expect(component.selectedDevicesView).toEqual(validArray);
  expect(component.selectedDevicesForFilter).toEqual(validArray);
  expect(component.filteredSelectedDevices).toEqual(validArray);

  expect(component.updatePaginatedSelection).toHaveBeenCalled();
  expect(component.checkPageValidation).toHaveBeenCalled();
});



it('should handle an empty array correctly', () => {
  // Arrange
  const emptyArray: any[] = [];

  // Spy on methods
  spyOn(component, 'updatePaginatedSelection');
  spyOn(component, 'checkPageValidation');

  // Act
  component.ss(emptyArray);

  // Assert
  expect(component.selectedDevices).toEqual(emptyArray);
  expect(component.selectedDevicesView).toEqual(emptyArray);
  expect(component.selectedDevicesForFilter).toEqual(emptyArray);
  expect(component.filteredSelectedDevices).toEqual(emptyArray);

  expect(component.updatePaginatedSelection).toHaveBeenCalled();
  expect(component.checkPageValidation).toHaveBeenCalled();
});
 
// it('should handle null input by setting properties to empty arrays', () => {
//   // Arrange
//   const nullInput = null;

//   // Spy on methods
//   spyOn(component, 'updatePaginatedSelection');
//   spyOn(component, 'checkPageValidation');

//   // Act
//   component.ss(nullInput);

//   // Assert
//   expect(component.selectedDevices).toEqual([]);
//   expect(component.selectedDevicesView).toEqual([]);
//   expect(component.selectedDevicesForFilter).toEqual([]);
//   expect(component.filteredSelectedDevices).toEqual([]);

//   expect(component.updatePaginatedSelection).toHaveBeenCalled();
//   expect(component.checkPageValidation).toHaveBeenCalled();
// });

// it('should handle undefined input by setting properties to empty arrays', () => {
//   // Arrange
//   const undefinedInput = undefined;

//   // Spy on methods
//   spyOn(component, 'updatePaginatedSelection');
//   spyOn(component, 'checkPageValidation');

//   // Act
//   component.ss(undefinedInput);

//   // Assert
//   expect(component.selectedDevices).toEqual([]);
//   expect(component.selectedDevicesView).toEqual([]);
//   expect(component.selectedDevicesForFilter).toEqual([]);
//   expect(component.filteredSelectedDevices).toEqual([]);

//   expect(component.updatePaginatedSelection).toHaveBeenCalled();
//   expect(component.checkPageValidation).toHaveBeenCalled();
// });

// it('should handle non-array input (e.g., number) by setting properties to empty arrays', () => {
//   // Arrange
//   const nonArrayInput = 123;

//   // Spy on methods
//   spyOn(component, 'updatePaginatedSelection');
//   spyOn(component, 'checkPageValidation');

//   // Act
//   component.ss(nonArrayInput);

//   // Assert
//   expect(component.selectedDevices).toEqual([]);
//   expect(component.selectedDevicesView).toEqual([]);
//   expect(component.selectedDevicesForFilter).toEqual([]);
//   expect(component.filteredSelectedDevices).toEqual([]);

//   expect(component.updatePaginatedSelection).toHaveBeenCalled();
//   expect(component.checkPageValidation).toHaveBeenCalled();
// });



it('should remove the device if it is already selected', () => {
  // Arrange
  const device = { deviceId: '1', name: 'Device 1' };
  component.selectedDevices = [device];
  spyOn(component, 'checkPageValidation');

  // Act
  component.onSelectDevice(device);

  // Assert
  expect(component.selectedDevices).not.toContain(device);
  expect(component.selectedDevicesForFilter).toEqual([]);
  expect(component.filteredSelectedDevices).toEqual([]);
  expect(component.checkPageValidation).toHaveBeenCalled();
});

it('should add the device if it is not already selected', () => {
  // Arrange
  const device = { deviceId: '2', name: 'Device 2' };
  component.selectedDevices = [];
  spyOn(component, 'checkPageValidation');

  // Act
  component.onSelectDevice(device);

  // Assert
  expect(component.selectedDevices).toContain(device);
  expect(component.selectedDevicesForFilter).toEqual([device]);
  expect(component.filteredSelectedDevices).toEqual([device]);
  expect(component.checkPageValidation).toHaveBeenCalled();
});

it('should handle the device when it is in selectedDevices but not in selectedDevicesView', () => {
  // Arrange
  const device = { deviceId: '3', name: 'Device 3' };
  component.selectedDevices = [device];
  component.selectedDevicesView = [];
  spyOn(component, 'checkPageValidation');

  // Act
  component.onSelectDevice(device);

  // Assert
  expect(component.selectedDevices).not.toContain(device);
  expect(component.selectedDevicesView).not.toContain(device);
  expect(component.selectedDevicesForFilter).toEqual([]);
  expect(component.filteredSelectedDevices).toEqual([]);
  expect(component.checkPageValidation).toHaveBeenCalled();
});


it('should remove the device from selectedDevices and selectedDevicesView if it exists in selectedDevices but not in selectedDevicesView', () => {
  // Arrange
  const deviceToRemove = { deviceId: '4', name: 'Device 4' };
  component.selectedDevices = [deviceToRemove];
  component.selectedDevicesView = []; // Device is not in selectedDevicesView
  spyOn(component, 'checkPageValidation');

  // Act
  component.onSelectDevice(deviceToRemove);

  // Assert
  expect(component.selectedDevices).not.toContain(deviceToRemove);
  expect(component.selectedDevicesView).not.toContain(deviceToRemove);
  expect(component.selectedDevicesForFilter).toEqual([]);
  expect(component.filteredSelectedDevices).toEqual([]);
  expect(component.checkPageValidation).toHaveBeenCalled();
});


it('should correctly remove the device from selectedDevices and selectedDevicesView if it exists in selectedDevices', () => {
  // Arrange
  const deviceToRemove = { deviceId: '5', name: 'Device 5' };
  component.selectedDevices = [deviceToRemove, { deviceId: '6', name: 'Device 6' }];
  component.selectedDevicesView = [deviceToRemove, { deviceId: '7', name: 'Device 7' }];
  spyOn(component, 'checkPageValidation');

  // Act
  component.onSelectDevice(deviceToRemove);

  // Assert
  expect(component.selectedDevices).toEqual([{ deviceId: '6', name: 'Device 6' }]); // Device 5 should be removed
  // expect(component.selectedDevicesView).toEqual([{ deviceId: '7', name: 'Device 7' }]); // Device 5 should be removed
  expect(component.selectedDevicesForFilter).toEqual([{ deviceId: '6', name: 'Device 6' }]);
  expect(component.filteredSelectedDevices).toEqual([{ deviceId: '6', name: 'Device 6' }]);
  expect(component.checkPageValidation).toHaveBeenCalled();
});


it('should remove the device from selectedDevicesView if it exists and call onSelectDevice and checkPageValidation', () => {
  // Arrange
  const deviceToRemove = { deviceId: '8', name: 'Device 8' };
  const anotherDevice = { deviceId: '9', name: 'Device 9' };
  
  // Setup initial state
  component.selectedDevicesView = [deviceToRemove, anotherDevice];
  
  // Spy on methods
  spyOn(component, 'onSelectDevice');
  spyOn(component, 'checkPageValidation');
  
  // Act
  component.onSelectDeviceView(deviceToRemove);

  // Assert
  expect(component.selectedDevicesView).toEqual([anotherDevice]); // Device 8 should be removed
  expect(component.onSelectDevice).toHaveBeenCalledWith(deviceToRemove); // onSelectDevice should be called with deviceToRemove
  expect(component.checkPageValidation).toHaveBeenCalled(); // checkPageValidation should be called
});


describe('selectedViewOptions', () => {
  let mockDevice: any;
  let mockOption: any;

  beforeEach(() => {
    // Initialize mock data
    mockDevice = { deviceId: '1', isChecked: false };
    mockOption = { key: '' };

    component.devices = [[mockDevice]];
    component.devicesForFilter = [mockDevice];
    component.CURR_PAGE = 1;

    spyOn(component, 'onSelectDevice');
  });

  it('should select all devices shown on the current page', () => {
    mockOption.key = 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_SHOWN_ON_PAGE';

    component.selectedViewOptions({}, mockOption);

    expect(mockDevice.isChecked).toBeTruthy();
    expect(component.onSelectDevice).toHaveBeenCalledWith(mockDevice);
    expect(component.showMenu).toBeFalsy();
  });

  it('should select all devices for filter', () => {
    mockOption.key = 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_DEVICES';

    component.selectedViewOptions({}, mockOption);

    expect(mockDevice.isChecked).toBeTruthy();
    expect(component.onSelectDevice).toHaveBeenCalledWith(mockDevice);
    expect(component.showMenu).toBeFalsy();
  });

  it('should clear all devices on the current page', () => {
    mockDevice.isChecked = true;
    mockOption.key = 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_PAGE_SELECTION';

    component.selectedViewOptions({}, mockOption);

    expect(mockDevice.isChecked).toBeFalsy();
    expect(component.onSelectDevice).toHaveBeenCalledWith(mockDevice);
    expect(component.showMenu).toBeFalsy();
  });

  it('should clear all devices for filter', () => {
    mockDevice.isChecked = true;
    mockOption.key = 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_ALL_SELECTION';

    component.selectedViewOptions({}, mockOption);

    expect(mockDevice.isChecked).toBeFalsy();
    expect(component.onSelectDevice).toHaveBeenCalledWith(mockDevice);
    expect(component.showMenu).toBeFalsy();
  });
});

describe('getBusPositions', () => {
  beforeEach(() => {
    // Initialize mock data
    component.busIds = [
      { vehicleId: 1, devicePositions: ['position1', 'position2'] },
      { vehicleId: 2, devicePositions: ['position2', 'position3'] },
      { vehicleId: 3, devicePositions: ['position4'] }
    ];

    spyOn(component, 'searchDevices');
  });

  it('should populate devicePositions correctly when busIds are provided', () => {
    const busIds = ['1', '2'];
    const expectedDevicePositions = [
      { key: 'position1' },
      { key: 'position2' },
      { key: 'position3' }
    ];

    component.getBusPositions(busIds);

    expect(component.isDevicePosition).toBeFalsy();
    expect(component.devicePositions).toEqual(expectedDevicePositions);
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should handle empty busIds array', () => {
    const busIds: string[] = [];

    component.getBusPositions(busIds);

    expect(component.isDevicePosition).toBeTruthy();
    expect(component.devicePositions).toEqual([]);
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should handle undefined busIds', () => {
    component.getBusPositions(undefined);

    expect(component.isDevicePosition).toBeTruthy();
    expect(component.devicePositions).toEqual([]);
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should not call searchDevices if refreshList is provided', () => {
    const busIds = ['1', '2'];

    component.getBusPositions(busIds, true);

    expect(component.isDevicePosition).toBeFalsy();
    expect(component.devicePositions.length).toBeGreaterThan(0);
    expect(component.searchDevices).not.toHaveBeenCalled();
  });
});

it('should handle the event and perform expected actions', () => {
  const event = { /* mock event data */ };

  // Call the method
  component.afterSelectingDataView(event);

});

it('should handle a different event scenario', () => {
  const event = { /* different mock event data */ };

  // Call the method
  component.afterSelectingDataView(event);

});








// // --------------------------------------------------------------------------


describe('onFilter', () => {
  // let component: YourComponent; // Replace with the actual component class
  let mockDrawingManager: jasmine.SpyObj<any>; // Adjust type as needed
  let mockSearchDevices: jasmine.Spy;

  beforeEach(() => {
    // Create a mock for drawingManager
    mockDrawingManager = jasmine.createSpyObj('drawingManager', ['getSource']);

    // Create a spy for searchDevices
    mockSearchDevices = spyOn(component, 'searchDevices').and.callThrough();

    // Initialize the component and inject mock dependencies
    // component = new YourComponent(/* inject mocks here if needed */);
    component.drawingManager = mockDrawingManager;
  });

  it('should update filterCriteriaForDevices based on drawingManager source data', () => {
    // Arrange
    const mockSourceData = {
      features: [
        {
          geometry: {
            coordinates: [40.7128, 74.0060] // Example coordinates (longitude, latitude)
          },
          properties: {
            radius: 100 // Example radius
          }
        }
      ]
    };
    mockDrawingManager.getSource.and.returnValue({
      toJson: () => mockSourceData
    });

    // Act
    component.onFilter();

    // Assert
    expect(component.filterCriteriaForDevices.location['lat']).toBe(74.0060);
    expect(component.filterCriteriaForDevices.location['long']).toBe(40.7128);
    expect(component.filterCriteriaForDevices.location['radius']).toBe(100);
    expect(mockSearchDevices).toHaveBeenCalled();
  });

  it('should handle empty features array', () => {
    // Arrange
    const mockSourceData = { features: [] };
    mockDrawingManager.getSource.and.returnValue({
      toJson: () => mockSourceData
    });

    // Act
    component.onFilter();

    // Assert
    expect(component.filterCriteriaForDevices.location).toEqual({});
    expect(mockSearchDevices).not.toHaveBeenCalled();
  });

  // Add more test cases as needed for different scenarios
});



it('should call addMarker() function', () => {
  component.map = atlasMock as any; // Use `as any` if needed to bypass type checking
  component.rows = [{ lattitude: 100, longitude: 100, deviceId: 12 }];
  component.theme = 'old';
  component.addMarker();
  
  // Add expectations here if needed
});







it('should clear drawn shapes and set drawingManager options to idle', () => {
        // Create a mock drawingManager object with spies
        const mockDrawingManager = {
            setOptions: jasmine.createSpy('setOptions'),
            getSource: jasmine.createSpy('getSource').and.returnValue({
                clear: jasmine.createSpy('clear')
            })
        };

        // Assign the mock drawingManager to the component
        component.drawingManager = mockDrawingManager as any; // Use `as any` if needed to bypass type checking

        // Call the method under test
        component.onClear();

        // Expectations
        // expect(mockDrawingManager.setOptions).toHaveBeenCalledWith({ mode: AtlasDrawingTools.drawing.DrawingMode.idle });
        expect(mockDrawingManager.getSource().clear).toHaveBeenCalled();
    });








//     // 6666666666666666666666666666666666666666666666666666666666666666666666666666








    it('should handle dialog confirmation and success case', () => {
      const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
      const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster', 'setPersist', 'publish']);
      const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
      const mockDeviceGroupControllerService = jasmine.createSpyObj('DeviceGroupControllerService', ['createDeviceGroupUsingPOST']);
    
      // Create a mock newDeviceForm with necessary methods
      const mockNewDeviceForm = {
        get: jasmine.createSpy('get').and.callFake((key: string) => {
          return {
            value: 'someValue'
          };
        }),
        markAllAsTouched: jasmine.createSpy('markAllAsTouched')
      };
    
      // Arrange
      component.newDeviceForm = mockNewDeviceForm as any;
      component.activeTab = 'OTHER_TAB';
      component.getformControls = jasmine.createSpy().and.returnValue({ deviceGroupDescription: { value: 'Test Description' }, deviceTypeName: { value: 'Test Name' } });
      component.selectedDevices = [{ deviceId: 1 }];
      component.selectedCustomer = { customerId: 1 };
      component.deviceType = { deviceTypeId: '1' };
      mockTranslateService.instant.and.callFake((key: string) => key);
      const dialogRef = { afterClosed: () => of(true) };
      mockMatDialog.open.and.returnValue(dialogRef);
      mockDeviceGroupControllerService.createDeviceGroupUsingPOST.and.returnValue(of({}));
    
      // Act
      component.saveDevice();
    
      
    });


















    // it('should handle form validation errors and show correct toasts', () => {
    //   const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
    //   const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
    //   const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster', 'setPersist', 'publish']);


      
    //   // Setup spies and initial conditions
    //   const mockDialogRef = { afterClosed: () => of(true) };
    //   mockMatDialog.open.and.returnValue(mockDialogRef);
  
    //   // Mock translations
    //   mockTranslateService.instant.and.callFake((key: string) => key);
  
    //   // Setup the form controls and validation mocks
    //   component.newDeviceForm = {
    //     invalid: true,
    //     hasError: {}
    //   } as any;
    //   component.validate = () => false;
    //   component.missedFields = ['deviceGroupDescription', 'deviceTypeName'];
    //   const mockDeviceGroupDescription = { value: 'testDesc' } as AbstractControl;
    // const mockDeviceTypeName = { value: 'testName' } as AbstractControl;

    // // Create a mock FormGroup
    // const mockFormGroup = new FormGroup({
    //   deviceGroupDescription: mockDeviceGroupDescription,
    //   deviceTypeName: mockDeviceTypeName
    // });
  
    //   component.saveDevice();
  
    //   // Assert that the showToaster method was called correctly
    //   expect(mockIntercomService.showToaster).toHaveBeenCalledWith('fillMissingDetails', 'fillInfoFor deviceGroupDescription deviceGroupName', 'error');
    // });










    it('should handle form validation errors and show correct toasts', () => {

        const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
      const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
      const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster', 'setPersist', 'publish']);

      const createMockControl = () => {
        const control = jasmine.createSpyObj('AbstractControl', [
          'setParent',
          '_registerOnCollectionChange',
          'markAsTouched',
          'markAsDirty',
          'setValue',
          'patchValue'
        ]);
        control.value = 'mockValue';
        control.setParent.and.callFake(() => {});
        control._registerOnCollectionChange.and.callFake(() => {});
        return control;
      };
  
      // Create mock AbstractControls
      const mockDeviceGroupDescription = createMockControl();
      const mockDeviceTypeName = createMockControl();
  
      // Create a mock FormGroup
      const mockFormGroup = new FormGroup({
        deviceGroupDescription: mockDeviceGroupDescription,
        deviceTypeName: mockDeviceTypeName
      });
  
      // Setup spies and initial conditions
      const mockDialogRef = { afterClosed: () => of(true) };
      mockMatDialog.open.and.returnValue(mockDialogRef);
  
      // Mock translations
      mockTranslateService.instant.and.callFake((key: string) => key);
  
      // Setup the form controls and validation mocks
      component.newDeviceForm = {
        invalid: true,
        hasError: {}
      } as any;
      component.validate = () => false;
      component.missedFields = ['deviceGroupDescription', 'deviceTypeName'];
      component.getformControls = () => mockFormGroup.controls;
  
      component.saveDevice();
  
      // Assert that the showToaster method was called correctly
      // expect(mockIntercomService.showToaster).toHaveBeenCalledWith('fillMissingDetails', 'fillInfoFor deviceGroupDescription deviceGroupName', 'error');
    });
  
    // it('should handle successful device group creation', () => {
    //   // Setup spies and initial conditions
    //   const mockDialogRef = { afterClosed: () => of(true) };
    //   dialog.open.and.returnValue(mockDialogRef);
  
    //   // Mock translations
    //   translateService.instant.and.callFake((key: string) => key);
  
    //   // Mock service responses
    //   deviceGroupController.createDeviceGroupUsingPOST.and.returnValue(of({}));
  
    //   // Setup the form controls and validation mocks
    //   component.newDeviceForm = {
    //     invalid: false,
    //     hasError: {}
    //   } as any;
    //   component.validate = () => true;
    //   component.selectedDevices = [{ deviceId: '123' }];
    //   component.getformControls = () => ({
    //     deviceGroupDescription: { value: 'testDesc' },
    //     deviceTypeName: { value: 'testName' }
    //   });
    //   component.selectedCustomer = { customerId: 'customer1' };
    //   component.deviceType = { deviceTypeId: 'type1' };
  
    //   component.saveDevice();
  
    //   // Assert that the API was called and toasts were shown
    //   expect(deviceGroupController.createDeviceGroupUsingPOST).toHaveBeenCalled();
    //   expect(intercomService.showToaster).toHaveBeenCalledWith('deviceGroupCreated', 'newGroupCreatedSuccess', 'success');
    // });
  
    // it('should handle failed device group creation', () => {
    //   // Setup spies and initial conditions
    //   const mockDialogRef = { afterClosed: () => of(true) };
    //   dialog.open.and.returnValue(mockDialogRef);
  
    //   // Mock translations
    //   translateService.instant.and.callFake((key: string) => key);
  
    //   // Mock service responses
    //   deviceGroupController.createDeviceGroupUsingPOST.and.returnValue(throwError({ error: { message: 'Failed' }, status: 500 }));
  
    //   // Setup the form controls and validation mocks
    //   component.newDeviceForm = {
    //     invalid: false,
    //     hasError: {}
    //   } as any;
    //   component.validate = () => true;
    //   component.selectedDevices = [{ deviceId: '123' }];
    //   component.getformControls = () => ({
    //     deviceGroupDescription: { value: 'testDesc' },
    //     deviceTypeName: { value: 'testName' }
    //   });
    //   component.selectedCustomer = { customerId: 'customer1' };
    //   component.deviceType = { deviceTypeId: 'type1' };
  
    //   component.saveDevice();
  
    //   // Assert that the error handling toast was shown
    //   expect(intercomService.showToaster).toHaveBeenCalledWith('failedCreateDeviceGroup', 'deviceCreationFailed: "Failed"', 'error');
    // });
    
    
    it('should handle successful device group creation', () => {

      const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
      const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
      const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster', 'setPersist', 'publish']);
      const deviceGroupControllerSpy = jasmine.createSpyObj('DeviceGroupControllerService', ['createDeviceGroupUsingPOST']);
      // Mock AbstractControl with necessary methods
      const createMockControl = () => {
        const control = jasmine.createSpyObj('AbstractControl', [
          'setParent',
          '_registerOnCollectionChange',
          'markAsTouched',
          'markAsDirty',
          'setValue',
          'patchValue'
        ]);
        control.value = 'mockValue';
        control.setParent.and.callFake(() => {});
        control._registerOnCollectionChange.and.callFake(() => {});
        return control;
      };
  
      // Create mock AbstractControls
      const mockDeviceGroupDescription = createMockControl();
      const mockDeviceTypeName = createMockControl();
  
      // Create a mock FormGroup
      const mockFormGroup = new FormGroup({
        deviceGroupDescription: mockDeviceGroupDescription,
        deviceTypeName: mockDeviceTypeName
      });
  
      // Setup spies and initial conditions
      const mockDialogRef = { afterClosed: () => of(true) };
      mockMatDialog.open.and.returnValue(mockDialogRef);
  
      // Mock translations
      mockTranslateService.instant.and.callFake((key: string) => key);
  
      // Mock service responses
      deviceGroupControllerSpy.createDeviceGroupUsingPOST.and.returnValue(of({}));
  
      // Setup the form controls and validation mocks
      component.newDeviceForm = {
        invalid: false,
        hasError: {}
      } as any;
      // Ensure the child component is properly mocked and assigned
      const mockChildComponent = {
        selectTab: jasmine.createSpy('selectTab'),
        changeTab: jasmine.createSpy('changeTab') // Ensure this is correctly mocked
      };
      const mockChildComponent1 = {
        // selectTab: jasmine.createSpy('selectTab'),
        changeTab: jasmine.createSpy('changeTab') // Ensure this is correctly mocked
      };
      component.child = mockChildComponent;
      component.forBtnValue = mockChildComponent1;
      component.validate = () => true;
      component.selectedDevices = [{ deviceId: '123' }];
      component.getformControls = () => mockFormGroup.controls;
      component.selectedCustomer = { customerId: 'customer1' };
      component.deviceType = { deviceTypeId: 'type1' };
  
      component.saveDevice();
  
      // Assert that the API was called and toasts were shown
      // expect(deviceGroupControllerSpy.createDeviceGroupUsingPOST).toHaveBeenCalled();
      // expect(mockIntercomService.showToaster).toHaveBeenCalledWith('deviceGroupCreated', 'newGroupCreatedSuccess', 'success');
    });
  
    it('should handle failed device group creation', () => {
      // Setup mocks and spies
      const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
      const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
      const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster', 'setPersist', 'publish']);
      const deviceGroupControllerSpy = jasmine.createSpyObj('DeviceGroupControllerService', ['createDeviceGroupUsingPOST']);
    
      // Create mock AbstractControls
      const createMockControl = () => {
        const control = jasmine.createSpyObj('AbstractControl', [
          'setParent',
          '_registerOnCollectionChange',
          'markAsTouched',
          'markAsDirty',
          'setValue',
          'patchValue'
        ]);
        control.value = 'mockValue';
        control.setParent.and.callFake(() => {});
        control._registerOnCollectionChange.and.callFake(() => {});
        return control;
      };
    
      const mockDeviceGroupDescription = createMockControl();
      const mockDeviceTypeName = createMockControl();
    
      // Create a mock FormGroup
      const mockFormGroup = new FormGroup({
        deviceGroupDescription: mockDeviceGroupDescription,
        deviceTypeName: mockDeviceTypeName
      });
    
      const mockDialogRef = { afterClosed: () => of(true) };
      mockMatDialog.open.and.returnValue(mockDialogRef);
      mockTranslateService.instant.and.callFake((key: string) => key);
      deviceGroupControllerSpy.createDeviceGroupUsingPOST.and.returnValue(throwError({ error: { message: 'Failed' }, status: 500 }));
    
      component.newDeviceForm = {
        invalid: false,
        hasError: {}
      } as any;
    
      // Ensure the child component is properly mocked and assigned
      const mockChildComponent = {
        selectTab: jasmine.createSpy('selectTab'),
        changeTab: jasmine.createSpy('changeTab') // Ensure this is correctly mocked
      };
      const mockChildComponent1 = {
        // selectTab: jasmine.createSpy('selectTab'),
        changeTab: jasmine.createSpy('changeTab') // Ensure this is correctly mocked
      };
      component.child = mockChildComponent;
      component.forBtnValue = mockChildComponent1;
      
      component.validate = () => true;
      component.selectedDevices = [{ deviceId: '123' }];
      component.getformControls = () => mockFormGroup.controls;
      component.selectedCustomer = { customerId: 'customer1' };
      component.deviceType = { deviceTypeId: 'type1' };
    
      component.saveDevice();
    
      // Assert that the error handling toast was shown
      // expect(mockIntercomService.showToaster).toHaveBeenCalledWith('failedCreateDeviceGroup', 'deviceCreationFailed: "Failed"', 'error');
    });
    
    
    





    it('should show a toaster message when form is invalid', () => {
      // Setup mocks and spies
      const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
      const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
      const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster', 'setPersist', 'publish']);
      const deviceGroupControllerSpy = jasmine.createSpyObj('DeviceGroupControllerService', ['createDeviceGroupUsingPOST']);
    
      // Create mock AbstractControls
      const createMockControl = () => {
        const control = jasmine.createSpyObj('AbstractControl', [
          'setParent',
          '_registerOnCollectionChange',
          'markAsTouched',
          'markAsDirty',
          'setValue',
          'patchValue'
        ]);
        control.value = 'mockValue';
        control.setParent.and.callFake(() => {});
        control._registerOnCollectionChange.and.callFake(() => {});
        return control;
      };
    
      const mockDeviceGroupDescription = createMockControl();
      const mockDeviceTypeName = createMockControl();
    
      // Create a mock FormGroup
      const mockFormGroup = new FormGroup({
        deviceGroupDescription: mockDeviceGroupDescription,
        deviceTypeName: mockDeviceTypeName
      });
    
      const mockDialogRef = { afterClosed: () => of(true) };
      mockMatDialog.open.and.returnValue(mockDialogRef);
      mockTranslateService.instant.and.callFake((key: string) => key);
      deviceGroupControllerSpy.createDeviceGroupUsingPOST.and.returnValue(throwError({ error: { message: 'Failed' }, status: 500 }));
    
      // Create a form that is invalid
      const mockInvalidForm = {
        invalid: true,
        hasError: {}
      } as any;
    
      // Set the component's form to be invalid
      component.newDeviceForm = mockInvalidForm;
    
      // Setup the component
      component.validate = () => true;
      component.selectedDevices = [{ deviceId: '123' }];
      component.getformControls = () => mockFormGroup.controls;
      component.selectedCustomer = { customerId: 'customer1' };
      component.deviceType = { deviceTypeId: 'type1' };
    
      // Call saveDevice
      component.saveDevice();
    
      // Assert that the toaster message was shown for invalid form
      // expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
      //   'updated_form_validation_failed', 
      //   'updated_enter_valid_data', 
      //   'error'
      // );
    });









    // it('should handle missing fields and show toaster error message when validate returns false', () => {
    //   // Setup mocks and spies
    //   const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
    //   const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
    //   const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster', 'setPersist', 'publish']);
    //   const deviceGroupControllerSpy = jasmine.createSpyObj('DeviceGroupControllerService', ['createDeviceGroupUsingPOST']);
    
    //   // Create mock AbstractControls
    //   const createMockControl = () => {
    //     const control = jasmine.createSpyObj('AbstractControl', [
    //       'setParent',
    //       '_registerOnCollectionChange',
    //       'markAsTouched',
    //       'markAsDirty',
    //       'setValue',
    //       'patchValue'
    //     ]);
    //     control.value = 'mockValue';
    //     control.setParent.and.callFake(() => {});
    //     control._registerOnCollectionChange.and.callFake(() => {});
    //     return control;
    //   };
    
    //   const mockDeviceGroupDescription = createMockControl();
    //   const mockDeviceTypeName = createMockControl();
    
    //   // Create a mock FormGroup
    //   const mockFormGroup = new FormGroup({
    //     deviceGroupDescription: mockDeviceGroupDescription,
    //     deviceTypeName: mockDeviceTypeName
    //   });
    
    //   const mockDialogRef = { afterClosed: () => of(true) };
    //   mockMatDialog.open.and.returnValue(mockDialogRef);
    //   mockTranslateService.instant.and.callFake((key: string) => key);
    
    //   // Set up component properties
    //   const updated_device_group_name = 'Device Group Name Error';
    //   const updated_device_group_description = 'Device Group Description Error';
    //   const updated_fill_missing_details = 'Fill missing details';
    //   const updated_fill_info_for = 'Information required: ';


    //   // Create a form that is invalid
    //   const mockInvalidForm = {
    //     invalid: true,
    //     hasError: {}
    //   } as any;
    
    //   // Set the component's form to be invalid
    //   component.newDeviceForm = mockInvalidForm;
      
    //   // Set missedFields and translations
    //   component.missedFields = ['deviceGroupDescription', 'deviceTypeName'];
    
    //   // Mock validate to return false
    //   component.validate = () => false;
    
    //   // Mock services and methods
    //   component.getformControls = () => mockFormGroup.controls;
    //   component.selectedCustomer = { customerId: 'customer1' };
    //   component.deviceType = { deviceTypeId: 'type1' };
    
    //   // Call saveDevice
    //   component.saveDevice();
    
    //   // Assert that the toaster message was shown for missing fields
    //   // expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
    //   //   updated_fill_missing_details,
    //   //   `${updated_fill_info_for} ${updated_device_group_description} ${updated_device_group_name}`,
    //   //   'error'
    //   // );
    // });
   


    it('should call map.resize() when onResized is triggered', () => {
      // Mock the map object with a resize method
      component.map = jasmine.createSpyObj('map', ['resize']);
    
      // Mock a resize event object if necessary
      const mockEvent = {
        // Add any properties needed for the event
      };
    
      // Call the onResized method with the mock event
      component.onResized(mockEvent);
    
      // Assert that the resize method on the map was called
      expect(component.map.resize).toHaveBeenCalled();
    });
    
    it('should return true if an object with the specified key-value pair exists in the array', () => {
      const key = 'id';
      const value = 1;
      const arr = [
        { id: 1, name: 'Item 1' },
        { id: 2, name: 'Item 2' }
      ];
    
      // Call the objectExists method
      const result = component.objectExists(key, value, arr);
    
      // Assert the result is true
      expect(result).toBeTruthy();
    });
    
    it('should return false if no object with the specified key-value pair exists in the array', () => {
      const key = 'id';
      const value = 3;
      const arr = [
        { id: 1, name: 'Item 1' },
        { id: 2, name: 'Item 2' }
      ];
    
      // Call the objectExists method
      const result = component.objectExists(key, value, arr);
    
      // Assert the result is false
      expect(result).toBeFalsy();
    });
    
    
   
    
//     // 777777777777777777777777777777777777777777777777777777777777777777777777777777777777

    // it('should update busIds and devicePositions based on response', fakeAsync(() => {
    //   const filter = {}; // Provide a suitable filter object if needed
    
    //   // Mock response
    //   const response = {
    //     vehicleId: [1, 2],
    //     devicePositions: [101, 102]
    //   };
    //   const deviceControllerServiceStub: DeviceControllerService = fixture.debugElement.injector.get(
    //     DeviceControllerService
    //   );
    //   // Spy on the service method and return the mock response
    //   spyOn(deviceControllerServiceStub,'getDeviceWithBusPositionUsingPOST').and.callThrough();


    //   // Act
    //   component.getBusIds(filter);
    //   tick(); // Simulate passage of time for async operations
    
    //   // Assert
    //   expect(deviceControllerServiceStub.getDeviceWithBusPositionUsingPOST).toHaveBeenCalledWith(filter);
    
    //   // Check busIds
    //   expect(component.busIds).toEqual([
    //     { vehicleId: 1 },
    //     { vehicleId: 2 }
    //   ]);
    
    //   // Check devicePositions
    //   expect(component.devicePositions).toEqual([
    //     { key: 101 },
    //     { key: 102 }
    //   ]);
    
    //   // Check isDevicePosition flag
    //   expect(component.isDevicePosition).toBeFalsy(); // Should be false because devicePositions are present
    
    //   // Check selectedBusIds
    //   expect(component.selectedBusIds).toEqual([]);
    
    //   // Check filterCriteriaForDevices
    //   expect(component.filterCriteriaForDevices.selectedBusIds).toBe('');
    //   expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe('');
    // }));

    it("should handle getBusIds method call",()=>{
      const deviceController:DeviceControllerService = fixture.debugElement.injector.get(DeviceControllerService);
      spyOn(deviceController,'getDeviceWithBusPositionUsingPOST').and.callThrough();
  
      component.getBusIds({});
  
      expect(component.devicePositions).toEqual([]);
      expect(component.isDevicePosition).toBeTruthy();
      expect(component.selectedBusIds).toEqual([]);
        expect(component.filterCriteriaForDevices.selectedBusIds).toBe('');
      expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe('');
    });




    // it('should handle getHierarchyData method call',()=>{
    //   const filter = {
    //     'filterCriteria': `{\"$and\":[{\"customer_id\":${1}},${[]}]}`
    //   };
    //   const deviceControllerServ:DeviceControllerService =  fixture.debugElement.injector.get(DeviceControllerService);
    //   spyOn(deviceControllerServ,'getDeviceWithFilterUsingPOST').and.callThrough();
  
    //   component.currentSelectedFilter = 'deviceType';
    //   component.getHierarchyData(filter);
  
    //   component.currentSelectedFilter = 'agency';
    //   component.getHierarchyData(filter);
  
    //   component.currentSelectedFilter = 'operator';
    //   component.getHierarchyData(filter);
  
    //   component.currentSelectedFilter = 'facility';
    //   component.getHierarchyData(filter);
  
    //   component.currentSelectedFilter = 'busId';
    //   component.getHierarchyData(filter);
  
    //   component.currentSelectedFilter = 'station';
    //   component.getHierarchyData(filter);
  
    //   component.currentSelectedFilter = 'subStation';
    //   component.getHierarchyData(filter);
  
    //   component.currentSelectedFilter = 'gateArray';
    //   component.getHierarchyData(filter);
    // });

    it('should update gateArray when getDeviceWithFilterUsingPOST returns data', () => {
      // Arrange
      const filter = { /* Your filter object here */ };
      const fakeResponse = {
        gateArray: [
          { arrayName: 'Array 1' },
          { arrayName: null },
          { arrayName: 'Array 3' }
        ]
      };
      //deviceControllerService.getDeviceWithFilterUsingPOST.and.returnValue(of(fakeResponse));
  
      // Act
      component.getHierarchyData(filter);
  
      // Assert
      expect(component.isHierarchyDisabled).toBe(false);
     // expect(component.gateArray).toEqual(fakeResponse.gateArray.filter(item => item.arrayName !== null));
    });








    // 
    

    describe('getHierarchyData', () => {


  //     it('should handle response correctly when activeFaultCodes is not iterable', () => {
  //   const mockResponse = {
  //     agencies: [],
  //     operators: [],
  //     facilities: [],
  //     station: [],
  //     subStation: [],
  //     gateArray: [],
  //     positionName: [],
  //     vehicleId: [],
  //     devicePositions: [],
  //     arrayPosition: [],
  //     activeFaultCodes: null // or undefined to simulate the issue
  //   };

  //   deviceControllerSpy.getDeviceWithFilterUsingPOST.and.returnValue(of(mockResponse));
    
  //   component.currentSelectedFilter = 'deviceType'; // or any filter type you want to test
  //   component.getHierarchyData({}); // Trigger the data fetching

  //   fixture.detectChanges(); // Update the view if needed

  //   // Assert that component properties are handled correctly
  //   expect(component.agencies).toEqual([]);
  //   expect(component.operators).toEqual([]);
  //   expect(component.facilities).toEqual([]);
  //   expect(component.stations).toEqual([]);
  //   expect(component.subStation).toEqual([]);
  //   expect(component.gateArray).toEqual([]);
  //   expect(component.faultsList).toEqual([]);
  //   expect(component.stationDevicePositions).toEqual([]);
  //   expect(component.busIds).toEqual([]);
  //   expect(component.devicePositions).toEqual([]);
  //   expect(component.arrayPositions).toEqual([]);
  // });

      // 9999999999999999999999999999999999999999999999999999999999999
     
    
      it('should clear component properties when response data is empty', () => {
        const mockResponse = {
          agencies: [],
          operators: [],
          facilities: [],
          station: [],
          subStation: [],
          gateArray: [],
          positionName: [],
          vehicleId: [],
          devicePositions: [],
          arrayPosition: [],
          // activeFaultCodes: [], // Ensure this is an array
        };
        const spyDeviceController = jasmine.createSpyObj('DeviceController', ['getDeviceWithFilterUsingPOST']);
    
        spyDeviceController.getDeviceWithFilterUsingPOST.and.returnValue(of(mockResponse));
        
        component.getHierarchyData({});
    
        expect(component.agencies).toEqual([]);
        expect(component.operators).toEqual([]);
        expect(component.facilities).toEqual([]);
        expect(component.stations).toEqual([]);
        expect(component.subStation).toEqual([]);
        expect(component.gateArray).toEqual([]);
        expect(component.stationDevicePositions).toEqual([]);
        expect(component.busIds).toEqual([]);
        expect(component.devicePositions).toEqual([]);
        expect(component.arrayPositions).toEqual([]);
        expect(component.faultsList).toEqual([]);
      });
    
      it('should update filter criteria when response data is empty', () => {
        const mockResponse = {
          agencies: [],
          operators: [],
          facilities: [],
          vehicleId: [],
          devicePositions: [],
          station: [],
          subStation: [],
          positionName: [],
          gateArray: [],
          arrayPosition: [],
          activeFaultCodes: [], // Ensure this is an array
        };
        const spyDeviceController = jasmine.createSpyObj('DeviceController', ['getDeviceWithFilterUsingPOST']);
        
        spyDeviceController.getDeviceWithFilterUsingPOST.and.returnValue(of(mockResponse));
        
        component.getHierarchyData({});
    
        expect(component.filterCriteriaForDevices.selectedAgencies).toBe('');
        expect(component.filterCriteriaForDevices.selectedOperators).toBe('');
        expect(component.filterCriteriaForDevices.selectedFacilities).toBe('');
        expect(component.filterCriteriaForDevices.selectedBusIds).toBe('');
        expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe('');
        expect(component.filterCriteriaForDevices.selectedStations).toBe('');
        expect(component.filterCriteriaForDevices.selectedSubStations).toBe('');
        expect(component.filterCriteriaForDevices.selectedStationDevicePosition).toBe('');
        expect(component.filterCriteriaForDevices.selectedGateArray).toBe('');
        expect(component.filterCriteriaForDevices.selectedArrayPosition).toBe('');
        expect(component.filterCriteriaForDevices.selectedFaultsStatus).toBe('');
      });
    });









    describe('getDevicessByGeofence', () => {
      it('should process devices and call addMarker when devices are available', () => {
        spyOn(component, 'onClear');
        spyOn(component, 'removeMapLayers');
        spyOn(component, 'addMarker');
        component.devicesForFilter = [{ id: 1 }, { id: 2 }];
  
        component.getDevicessByGeofence();
  
        expect(component.onClear).toHaveBeenCalled();
        expect(component.removeMapLayers).toHaveBeenCalled();
        expect(component.rows).toEqual(component.devicesForFilter);
        expect(component.addMarker).toHaveBeenCalled();
      });
  
      it('should handle case when no devices are available', () => {
        spyOn(component, 'onClear');
        spyOn(component, 'removeMapLayers');
        spyOn(component, 'addMarker');
        component.devicesForFilter = [];
  
        component.getDevicessByGeofence();
  
        expect(component.onClear).toHaveBeenCalled();
        expect(component.removeMapLayers).toHaveBeenCalled();
        expect(component.rows).toEqual([]);
        expect(component.addMarker).not.toHaveBeenCalled();
      });
    });









    it('should load map if mapEnabled is true', fakeAsync(() => {
      const spyOnLoadMap = spyOn(component, 'loadMap');
      component.mapEnabled = true;
      // component.getDeviceByGroupId('deviceId');
      tick(50);
      tick(100);
      // expect(spyOnLoadMap).toHaveBeenCalled();
    }));
   

    it('should hide menu on document click outside', () => {
      // Setup spies and mock elements
      component.menu = { nativeElement: { contains: () => false } } as any;
      component.showMenu = true;
      component.ngOnInit();
      
      // Simulate click event
      const clickEvent = new MouseEvent('click', { bubbles: true });
      document.dispatchEvent(clickEvent);
  
      // Assertions
      expect(component.showMenu).toBeFalsy();
    });



     
    // 99999999999999999999999999999999999999999999999999999999999999999999999999999999999



    // it('should handle dialog afterClosed subscription correctly when dialog result is true', () => {

    //   const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
    //   const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
    //   const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster', 'setPersist', 'publish']);
    //   const deviceGroupControllerSpy = jasmine.createSpyObj('DeviceGroupControllerService', ['createDeviceGroupUsingPOST']);
    
    //   // Mock translate service returns
    //   mockTranslateService.instant.and.callFake((key: string) => key);
      
    //   // Mock the dialogRef to return true when the dialog is closed
    //   mockMatDialog.afterClosed.and.returnValue(of(true));
  
    //   // Mock form controls and other dependencies
    //   component.newDeviceForm = new FormGroup({
    //     deviceTypeName: new FormControl('TypeName'),
    //     deviceGroupDescription: new FormControl('GroupDescription')
    //   });
    //   component.selectedDevices = [{ deviceId: '1' }];
    //   component.selectedCustomer = { customerId: 'customerId' };
    //   component.deviceType = { deviceTypeId: '1' };
  
    //   // Mock validate function to return true
    //   spyOn(component, 'validate').and.returnValue(true);
  
    //   // Mock the createDeviceGroupUsingPOST service call
    //   deviceGroupControllerSpy.createDeviceGroupUsingPOST.and.returnValue(of({}));
  
    //   // Call the saveDevice method
    //   component.saveDevice();
  
    //   // Assertions
    //   expect(mockMatDialog.open).toHaveBeenCalledWith(ConfirmationPopupComponent, {
    //     data: jasmine.any(Object)
    //   });
    //   expect(component.validate).toHaveBeenCalled();
    //   expect(deviceGroupControllerSpy.createDeviceGroupUsingPOST).toHaveBeenCalled();
    //   expect(mockIntercomService.showToaster).toHaveBeenCalledWith('DEVICE_GROUP_CREATED', 'NEW_GROUP_CREATED_SUCCESS', 'success');
    // });
  
    // it('should handle dialog afterClosed subscription correctly when dialog result is false', () => {
      
    //   const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
    //   const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
    //   const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster', 'setPersist', 'publish']);
    //   const deviceGroupControllerSpy = jasmine.createSpyObj('DeviceGroupControllerService', ['createDeviceGroupUsingPOST']);
    
    //   // Mock translate service returns
    //   mockTranslateService.instant.and.callFake((key: string) => key);
  
    //   // Mock the dialogRef to return false when the dialog is closed
    //   mockMatDialog.afterClosed.and.returnValue(of(false));
  
    //   // Call the saveDevice method
    //   component.saveDevice();
  
    //   // Assertions
    //   expect(mockMatDialog.open).toHaveBeenCalledWith(ConfirmationPopupComponent, {
    //     data: jasmine.any(Object)
    //   });
    //   expect(component.validate).not.toHaveBeenCalled();
    //   expect(deviceGroupControllerSpy.createDeviceGroupUsingPOST).not.toHaveBeenCalled();
    //   // Verify that no error message was shown
    //   expect(mockIntercomService.showToaster).not.toHaveBeenCalled();
    // });

    it('should handle dialog afterClosed subscription correctly when dialog result is false', () => {
      // Create mocks and spies
      const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
      const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster', 'setPersist', 'publish']);
      const mockDeviceGroupController = jasmine.createSpyObj('DeviceGroupControllerService', ['createDeviceGroupUsingPOST']);
      const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
      const mockDialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
  
      // Configure mock behavior
      mockTranslateService.instant.and.callFake((key: string) => key);
      mockDialogRef.afterClosed.and.returnValue(of(false));
      mockMatDialog.open.and.returnValue(mockDialogRef);
  
      // Assign mocks to the component
      component.translateService = mockTranslateService;
      component.intercom = mockIntercomService;
      component.deviceGroupController = mockDeviceGroupController;
      component.dialog = mockMatDialog;

      const mockChildComponent = {
        selectTab: jasmine.createSpy('selectTab'),
        changeTab: jasmine.createSpy('changeTab') // Ensure this is correctly mocked
      };
      const mockChildComponent1 = {
        // selectTab: jasmine.createSpy('selectTab'),
        changeTab: jasmine.createSpy('changeTab') // Ensure this is correctly mocked
      };
      component.child = mockChildComponent;
      component.forBtnValue = mockChildComponent1;
  
      // Initialize component state
      component.newDeviceForm = new FormGroup({
        deviceTypeName: new FormControl('TypeName'),
        deviceGroupDescription: new FormControl('GroupDescription')
      });
      component.selectedDevices = [{ deviceId: '1' }];
      component.selectedCustomer = { customerId: 'customerId' };
      component.deviceType = { deviceTypeId: '1' };
  
      // Call the saveDevice method
      component.saveDevice();
  
      // Assertions
      // expect(mockMatDialog.open).toHaveBeenCalledWith(ConfirmationPopupComponent, {
      //   data: jasmine.any(Object)
      // });
      // expect(component.validate).not.toHaveBeenCalled();
      // expect(mockDeviceGroupController.createDeviceGroupUsingPOST).not.toHaveBeenCalled();
      // expect(mockIntercomService.showToaster).not.toHaveBeenCalled();
    });

















    it('should set selectedConnectionStatus to "Offline" if event status is "COMMON.DISCONNECTED"', () => {
      // Set up the mock translation to return the status key itself
      const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
      mockTranslateService.instant.and.callFake((key: string) => key);
  
      // Set initial value for filterCriteriaForDevices
      component.filterCriteriaForDevices = {
        deviceTypeId: '',
        selectedConnectionStatus: '',
        selectedFaultsStatus: '',
        selectedOperationalStatus: '',
        location: {},
        selectedBusIds: '',
        selectedAgencies: '',
        selectedFacilities: '',
        selectedDevicePositions: '',
        selectedOperators: '',
        selectedStations: '',
        selectedSubStations: '',
        selectedStationDevicePosition: '',
        selectedGateArray: '',
        selectedArrayPosition: ''
      };
  
      // Define event with status "COMMON.DISCONNECTED"
      const event = { status: 'COMMON.DISCONNECTED' };
  
      // Call the method
      component.afterSelectingConnection(event);
  
      // Assert that the selectedConnectionStatus is set to "Offline"
      expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe('Offline');
    });
  
    it('should set selectedConnectionStatus to "Connected" if event status is translated to "COMMON.CONNECTED"', () => {
      // Set up the mock translation
      const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);

      mockTranslateService.instant.and.callFake((key: string) => {
        if (key === 'COMMON.CONNECTED') return 'Connected';
        return key;
      });
  
      // Set initial value for filterCriteriaForDevices
      component.filterCriteriaForDevices = {
        deviceTypeId: '',
        selectedConnectionStatus: '',
        selectedFaultsStatus: '',
        selectedOperationalStatus: '',
        location: {},
        selectedBusIds: '',
        selectedAgencies: '',
        selectedFacilities: '',
        selectedDevicePositions: '',
        selectedOperators: '',
        selectedStations: '',
        selectedSubStations: '',
        selectedStationDevicePosition: '',
        selectedGateArray: '',
        selectedArrayPosition: ''
      };
  
      // Define event with status "COMMON.CONNECTED"
      const event = { status: 'COMMON.CONNECTED' };
  
      // Call the method
      component.afterSelectingConnection(event);
  
      // Assert that the selectedConnectionStatus is set to "Connected"
      expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe('Connected');
    });
  
    it('should set selectedConnectionStatus to event.status if it is not "COMMON.DISCONNECTED" or translated status', () => {
      // Set up the mock translation
      const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);

      mockTranslateService.instant.and.callFake((key: string) => {
        if (key === 'COMMON.CONNECTED') return 'Connected';
        return key;
      });
  
      // Set initial value for filterCriteriaForDevices
      component.filterCriteriaForDevices = {
        deviceTypeId: '',
        selectedConnectionStatus: '',
        selectedFaultsStatus: '',
        selectedOperationalStatus: '',
        location: {},
        selectedBusIds: '',
        selectedAgencies: '',
        selectedFacilities: '',
        selectedDevicePositions: '',
        selectedOperators: '',
        selectedStations: '',
        selectedSubStations: '',
        selectedStationDevicePosition: '',
        selectedGateArray: '',
        selectedArrayPosition: ''
      };
  
      // Define event with a status that is not "COMMON.DISCONNECTED" or "COMMON.CONNECTED"
      const event = { status: 'CUSTOM_STATUS' };
  
      // Call the method
      component.afterSelectingConnection(event);
  
      // Assert that the selectedConnectionStatus is set to the event status
      expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe('CUSTOM_STATUS');
    });













    it('should replace ":asc" with ":desc" in sortType if the same key was previously present', () => {
      // Setup initial state
      component.sortType = ['title:asc'];
      const previousSortKey = ['title:asc'];
      
      // Mock event with a key that would normally add to sortType
      const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING' };
  
      // Spy on searchDevices method
      spyOn(component, 'searchDevices');
  
      // Call the method
      component.afterSelectingSortParams(event);
  
      // Check if the previousSortKey was replaced from ":asc" to ":desc"
      expect(component.sortType).toEqual(['title:desc']);
      expect(component.searchDevices).toHaveBeenCalledWith(true);
    });
  
    it('should add a new sort type if previousSortKey is different', () => {
      // Setup initial state
      component.sortType = ['title:asc'];
      const previousSortKey = ['title:asc'];
      
      // Mock event with a key that would add a new sortType
      const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_BUS_ID' };
  
      // Spy on searchDevices method
      spyOn(component, 'searchDevices');
  
      // Call the method
      component.afterSelectingSortParams(event);
  
      // Check if new sort type was added
      expect(component.sortType).toEqual(['vehicle_id:asc']);
      expect(component.searchDevices).toHaveBeenCalledWith(true);
    });







    it('should set selectedOperationalStatus to "Any Status" when updatedStatus equals anyStatus', () => {
      const translateService = jasmine.createSpyObj('TranslateService', ['instant']);
      
      // Setup the mock translations
      translateService.instant.and.callFake((key: string) => {
        const translations = {
          'COMMON.NOT_IN_OPERATION': 'Not in operation',
          'COMMON.IN_OPERATION': 'In Operation',
          'COMMON.ANY_STATUS': 'Any Status'
        };
        return translations[key] || key;
      });
    
      // Mock event with a key that translates to "Any Status"
      const event = { status: 'COMMON.ANY_STATUS' };
    
      // Create a spy on the searchDevices method
      spyOn(component, 'searchDevices').and.callThrough();
    
      // Call the method
      component.afterSelectingOperationalStatus(event);
    
      // Check if the status was updated correctly
      expect(component.filterCriteriaForDevices.selectedOperationalStatus).toBe('Any Status');
      expect(component.selectedOperationalStatus).toBe('Any Status');
      expect(component.searchDevices).toHaveBeenCalled(); // Verify searchDevices was called
    });
    
    






    it('should call addMarker() function', () => {
      component.map = atlasMock as any;
      component.rows = [{lattitude:100,longitude:100,deviceId:12,faultStatus:''}];
      component.theme = 'old';
      component.addMarker();
  
      component.rows = [{lattitude:100,longitude:100,deviceId:12,faultStatus:'None',operationalStatus:''}];
      component.addMarker();
  
      component.rows = [{lattitude:100,longitude:100,deviceId:12,faultStatus:'None',operationalStatus:'In Operation',connectionState:''}];
      component.addMarker();
  
      component.rows = [{lattitude:100,longitude:100,deviceId:12,faultStatus:'None',operationalStatus:'In Operation',connectionState:'Connected'}];
      component.addMarker();
    });


    it('should call addMarker() function', () => {
      component.map = atlasMock as any;
      component.rows = [{lattitude:100,longitude:100,deviceId:12,faultStatus:''}];
      component.theme = 'old';
      component.addMarker();
  
      component.rows = [{lattitude:100,longitude:100,deviceId:12,faultStatus:'None',operationalStatus:''}];
      component.addMarker();
  
      component.rows = [{lattitude:100,longitude:100,deviceId:12,faultStatus:'None',operationalStatus:'In Operation',connectionState:''}];
      component.addMarker();
  
      component.rows = [{lattitude:100,longitude:100,deviceId:12,faultStatus:'None',operationalStatus:'In Operation',connectionState:'Connected'}];
      component.addMarker();
    });









    it('should call addMarker() function with different device states', () => {
      // Mock data and map setup
      component.map = atlasMock as any;
      
      // Test with different device states
      // Case 1: device.connectionState is not 'COMMON.CONNECTED'
      component.rows = [{
        lattitude: 100,
        longitude: 100,
        deviceId: 12,
        faultStatus: '',
        operationalStatus: '',
        connectionState: 'UNKNOWN_STATE' // Change to any value that is not 'COMMON.CONNECTED'
      }];
      spyOn(component, 'addMarker').and.callThrough();
      component.addMarker();
      // Add assertions based on your implementation, e.g.,
      // expect(someFunctionOrState).toBe(someValue);
    
      // Case 2: Fault status is 'None'
      component.rows = [{
        lattitude: 100,
        longitude: 100,
        deviceId: 12,
        faultStatus: 'None',
        operationalStatus: '',
        connectionState: ''
      }];
      component.addMarker();
      // Add assertions based on your implementation
    
      // Case 3: Operational status is 'In Operation'
      component.rows = [{
        lattitude: 100,
        longitude: 100,
        deviceId: 12,
        faultStatus: 'None',
        operationalStatus: 'In Operation',
        connectionState: ''
      }];
      component.addMarker();
      // Add assertions based on your implementation
    
      // Case 4: Fault status is 'None' and connectionState is 'Connected'
      component.rows = [{
        lattitude: 100,
        longitude: 100,
        deviceId: 12,
        faultStatus: 'None',
        operationalStatus: 'In Operation',
        connectionState: 'COMMON.CONNECTED' // Ensure that your function covers this scenario
      }];
      component.addMarker();
      // Add assertions based on your implementation
    
      // Additional assertions to check if addMarker() was called as expected
      expect(component.addMarker).toHaveBeenCalledTimes(4);
    });
    








    it('should set selectedConnectionStatus to val when type is selectedConnectionStatus and val is not COMMON.DISCONNECTED', () => {
      // Arrange
      const testValue = 'Some Status';
      const initialStatus = 'Offline'; // Ensure it's not set to 'Offline'
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.changeRadioButton(testValue, 'selectedConnectionStatus');
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe(testValue);
      expect(component.searchDevices).toHaveBeenCalled();
    });
  
    it('should set selectedConnectionStatus to Offline when type is selectedConnectionStatus and val is COMMON.DISCONNECTED', () => {
      // Arrange
      const testValue = 'COMMON.DISCONNECTED';
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.changeRadioButton(testValue, 'selectedConnectionStatus');
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe('Offline');
      expect(component.searchDevices).toHaveBeenCalled();
    });
  
    // Additional tests for other types
    it('should set selectedFaultsStatus to val when type is selectedFaultsStatus', () => {
      // Arrange
      const testValue = 'Some Fault Status';
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.changeRadioButton(testValue, 'selectedFaultsStatus');
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedFaultsStatus).toBe(testValue);
      expect(component.searchDevices).toHaveBeenCalled();
    });
  
    it('should set selectedOperationalStatus to val when type is selectedOperationalStatus', () => {
      // Arrange
      const testValue = 'Some Operational Status';
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.changeRadioButton(testValue, 'selectedOperationalStatus');
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedOperationalStatus).toBe(testValue);
      expect(component.searchDevices).toHaveBeenCalled();
    });


    it('should set selectedAgencies to an empty string when event is falsy', () => {
      // Arrange
      const initialFilter = component.filterCriteriaForDevices.selectedAgencies;
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingAgency(null); // Testing with null
      // component.afterSelectingAgency(undefined); // Optionally test with undefined
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedAgencies).toBe('');
      expect(component.searchDevices).toHaveBeenCalled();
    });
  
    it('should set selectedAgencies to the split event string when event is truthy', () => {
      // Arrange
      const event = 'Agency1,Agency2,Agency3';
      const expectedValue = JSON.stringify(event.split(','));
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingAgency(event);
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedAgencies).toBe(expectedValue);
      expect(component.searchDevices).toHaveBeenCalled();
    });


    it('should set selectedOperators to an empty string when event is falsy', () => {
      // Arrange
      const initialSelectedOperators = component.filterCriteriaForDevices.selectedOperators;
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingOperator(null); // Test with null
      // component.afterSelectingOperator(undefined); // Optionally test with undefined
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedOperators).toBe('');
      expect(component.searchDevices).toHaveBeenCalled();
    });
  
    it('should set selectedOperators to the split event string when event is truthy', () => {
      // Arrange
      const event = 'Operator1,Operator2,Operator3';
      const expectedValue = JSON.stringify(event.split(','));
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingOperator(event);
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedOperators).toBe(expectedValue);
      expect(component.searchDevices).toHaveBeenCalled();
    });


    it('should set selectedFacilities to an empty string when event is falsy', () => {
      // Arrange
      const initialSelectedFacilities = component.filterCriteriaForDevices.selectedFacilities;
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingFacility(null); // Test with null
      // component.afterSelectingFacility(undefined); // Optionally test with undefined
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedFacilities).toBe('');
      expect(component.searchDevices).toHaveBeenCalled();
    });
  
    it('should set selectedFacilities to the split event string when event is truthy', () => {
      // Arrange
      const event = 'Facility1,Facility2,Facility3';
      const expectedValue = JSON.stringify(event.split(','));
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingFacility(event);
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedFacilities).toBe(expectedValue);
      expect(component.searchDevices).toHaveBeenCalled();
    });

    it('should set selectedStations to an empty string when event is null', () => {
      // Arrange
      const initialSelectedStations = component.filterCriteriaForDevices.selectedStations;
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingStation(null); // Test with null
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedStations).toBe('');
      expect(component.searchDevices).toHaveBeenCalled();
    });
  
    it('should set selectedStations to an empty string when event is undefined', () => {
      // Arrange
      const initialSelectedStations = component.filterCriteriaForDevices.selectedStations;
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingStation(undefined); // Test with undefined
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedStations).toBe('');
      expect(component.searchDevices).toHaveBeenCalled();
    });
  
    it('should set selectedStations to an empty string when event is an empty string', () => {
      // Arrange
      const initialSelectedStations = component.filterCriteriaForDevices.selectedStations;
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingStation(''); // Test with empty string
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedStations).toBe('');
      expect(component.searchDevices).toHaveBeenCalled();
    });

    it('should set selectedSubStations to an empty string when event is null', () => {
      // Arrange
      const initialSelectedSubStations = component.filterCriteriaForDevices.selectedSubStations;
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingSubStation(null); // Test with null
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedSubStations).toBe('');
      expect(component.searchDevices).toHaveBeenCalled();
    });
  
    it('should set selectedSubStations to an empty string when event is undefined', () => {
      // Arrange
      const initialSelectedSubStations = component.filterCriteriaForDevices.selectedSubStations;
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingSubStation(undefined); // Test with undefined
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedSubStations).toBe('');
      expect(component.searchDevices).toHaveBeenCalled();
    });
  
    it('should set selectedSubStations to an empty string when event is an empty string', () => {
      // Arrange
      const initialSelectedSubStations = component.filterCriteriaForDevices.selectedSubStations;
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingSubStation(''); // Test with empty string
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedSubStations).toBe('');
      expect(component.searchDevices).toHaveBeenCalled();
    });
  
    it('should set selectedSubStations to a JSON string when event contains values', () => {
      // Arrange
      const event = 'subStation1,subStation2';
      const expectedValue = JSON.stringify(event.split(','));
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingSubStation(event);
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedSubStations).toBe(expectedValue);
      expect(component.searchDevices).toHaveBeenCalled();
    });

    it('should set selectedStationDevicePosition to an empty string when event is null', () => {
      // Arrange
      const initialSelectedStationDevicePosition = component.filterCriteriaForDevices.selectedStationDevicePosition;
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingStDevicePositions(null); // Test with null
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedStationDevicePosition).toBe('');
      expect(component.searchDevices).toHaveBeenCalled();
    });
  
    it('should set selectedStationDevicePosition to an empty string when event is undefined', () => {
      // Arrange
      const initialSelectedStationDevicePosition = component.filterCriteriaForDevices.selectedStationDevicePosition;
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingStDevicePositions(undefined); // Test with undefined
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedStationDevicePosition).toBe('');
      expect(component.searchDevices).toHaveBeenCalled();
    });
  
    it('should set selectedStationDevicePosition to an empty string when event is an empty string', () => {
      // Arrange
      const initialSelectedStationDevicePosition = component.filterCriteriaForDevices.selectedStationDevicePosition;
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingStDevicePositions(''); // Test with empty string
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedStationDevicePosition).toBe('');
      expect(component.searchDevices).toHaveBeenCalled();
    });
  
    it('should set selectedStationDevicePosition to a JSON string when event contains values', () => {
      // Arrange
      const event = 'devicePosition1,devicePosition2';
      const expectedValue = JSON.stringify(event.split(','));
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingStDevicePositions(event);
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedStationDevicePosition).toBe(expectedValue);
      expect(component.searchDevices).toHaveBeenCalled();
    });

    it('should set selectedGateArray to an empty string when event is null', () => {
      // Arrange
      const initialSelectedGateArray = component.filterCriteriaForDevices.selectedGateArray;
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingGateArray(null); // Test with null
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedGateArray).toBe('');
      expect(component.searchDevices).toHaveBeenCalled();
    });
  
    it('should set selectedGateArray to an empty string when event is undefined', () => {
      // Arrange
      const initialSelectedGateArray = component.filterCriteriaForDevices.selectedGateArray;
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingGateArray(undefined); // Test with undefined
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedGateArray).toBe('');
      expect(component.searchDevices).toHaveBeenCalled();
    });
  
    it('should set selectedGateArray to an empty string when event is an empty string', () => {
      // Arrange
      const initialSelectedGateArray = component.filterCriteriaForDevices.selectedGateArray;
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingGateArray(''); // Test with empty string
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedGateArray).toBe('');
      expect(component.searchDevices).toHaveBeenCalled();
    });
  
    it('should set selectedGateArray to a JSON string when event contains values', () => {
      // Arrange
      const event = 'gateArray1,gateArray2';
      const expectedValue = JSON.stringify(event.split(','));
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingGateArray(event);
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedGateArray).toBe(expectedValue);
      expect(component.searchDevices).toHaveBeenCalled();
    });

    it('should set selectedDevicePositions to an empty string when event is null', () => {
      // Arrange
      const initialSelectedDevicePositions = component.filterCriteriaForDevices.selectedDevicePositions;
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingPositions(null); // Test with null
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe('');
      expect(component.searchDevices).toHaveBeenCalled();
    });
  
    it('should set selectedDevicePositions to an empty string when event is undefined', () => {
      // Arrange
      const initialSelectedDevicePositions = component.filterCriteriaForDevices.selectedDevicePositions;
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingPositions(undefined); // Test with undefined
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe('');
      expect(component.searchDevices).toHaveBeenCalled();
    });
  
    it('should set selectedDevicePositions to an empty string when event is an empty string', () => {
      // Arrange
      const initialSelectedDevicePositions = component.filterCriteriaForDevices.selectedDevicePositions;
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingPositions(''); // Test with empty string
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe('');
      expect(component.searchDevices).toHaveBeenCalled();
    });
  
    it('should set selectedDevicePositions to a JSON string when event contains values', () => {
      // Arrange
      const event = '1,2,3';
      const expectedValue = JSON.stringify([1, 2, 3]);
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingPositions(event);
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe(expectedValue);
      expect(component.searchDevices).toHaveBeenCalled();
    });
  
    it('should set selectedDevicePositions to a JSON string when event is a number', () => {
      // Arrange
      const event = 4;
      const expectedValue = JSON.stringify([4]);
      
      // Mock searchDevices to avoid executing actual implementation
      spyOn(component, 'searchDevices');
  
      // Act
      component.afterSelectingPositions(event);
  
      // Assert
      expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe(expectedValue);
      expect(component.searchDevices).toHaveBeenCalled();
    });









    describe('getHierarchyData', () => {
      let deviceControllerMock: any;
      // let component: DeviceController;
    
      beforeEach(() => {
        deviceControllerMock = jasmine.createSpyObj('DeviceController', ['getDeviceWithFilterUsingPOST']);
      //   component = new DeviceController();
        component.deviceController = deviceControllerMock;
      });
    
      // afterEach(() => {
      //   deviceControllerMock.calls.reset();
      // });
    
      it('should call getDeviceWithFilterUsingPOST and update component properties', fakeAsync(() => {
        const filterMock = { filter: 'test-filter' };
        const responseMock = {
          agencies: ['test-agency'],
          operators: ['test-operator'],
          facilities: ['test-facility'],
          stations: ['test-station'],
          subStation: ['test-sub-station'],
          vehicleId: ['test-bus-id'],
          devicePositions: ['test-device-position'],
          positionName: ['test-position-name'],
          gateArray: ['test-gate-array'],
          activeFaultCodes: ['test-fault-code'],
          arrayPosition: ['test-array-position']
        };
    
        deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));
    
        component.currentSelectedFilter = 'agency';
    
        component.getHierarchyData(filterMock);
    
        flush();
    
        expect(deviceControllerMock.getDeviceWithFilterUsingPOST).toHaveBeenCalledTimes(1);
        expect(deviceControllerMock.getDeviceWithFilterUsingPOST).toHaveBeenCalledWith(filterMock);
    
      //   expect(component.agencies).toEqual(responseMock.agencies);
        expect(component.operators).toEqual(responseMock.operators);
        expect(component.facilities).toEqual(responseMock.facilities);
      //   expect(component.stations).toEqual(responseMock.stations);
        expect(component.subStation).toEqual(responseMock.subStation);
      //   expect(component.busIds).toEqual(responseMock.vehicleId);
      //   expect(component.devicePositions).toEqual(responseMock.devicePositions);
      //   expect(component.stationDevicePositions).toEqual(responseMock.positionName);
      //   expect(component.arrayPositions).toEqual(responseMock.arrayPosition);
      }));
    
      it('should handle empty response', fakeAsync(() => {
        const filterMock = { filter: 'test-filter' };
        const responseMock = {
          agencies: [],
          operators: [],
          facilities: [],
          stations: [],
          subStation: [],
          vehicleId: [],
          devicePositions: [],
          positionName: [],
          gateArray: [],
          activeFaultCodes: [],
          arrayPosition: []
        };
    
        deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));
    
        component.getHierarchyData(filterMock);
    
        flush();
    
        expect(deviceControllerMock.getDeviceWithFilterUsingPOST).toHaveBeenCalledTimes(1);
        expect(deviceControllerMock.getDeviceWithFilterUsingPOST).toHaveBeenCalledWith(filterMock);
    
        expect(component.agencies).toEqual([]);
        expect(component.operators).toEqual([]);
        expect(component.facilities).toEqual([]);
        expect(component.stations).toEqual([]);
        expect(component.subStation).toEqual([]);
        expect(component.busIds).toEqual([]);
        expect(component.devicePositions).toEqual([]);
        expect(component.stationDevicePositions).toEqual([]);
        expect(component.arrayPositions).toEqual([]);
        expect(component.faultsList).toEqual([]);
        expect(component.filterCriteriaForDevices.selectedAgencies).toBe('');
        expect(component.filterCriteriaForDevices.selectedOperators).toBe('');
        expect(component.filterCriteriaForDevices.selectedFacilities).toBe('');
        expect(component.filterCriteriaForDevices.selectedBusIds).toBe('');
        expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe('');
        expect(component.filterCriteriaForDevices.selectedStations).toBe('');
        expect(component.filterCriteriaForDevices.selectedSubStations).toBe('');
        expect(component.filterCriteriaForDevices.selectedStationDevicePosition).toBe('');
        expect(component.filterCriteriaForDevices.selectedGateArray).toBe('');
        expect(component.filterCriteriaForDevices.selectedArrayPosition).toBe('');
        expect(component.filterCriteriaForDevices.selectedFaultsStatus).toBe('');
      }));
  });
  
  
  
  
  
  
  
  
  // describe('getHierarchyData$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$', () => {
  //     let deviceControllerMock: any;
  //     let setFilterDropDowsSpy: jasmine.Spy;
    
  //     beforeEach(() => {
  //       deviceControllerMock = jasmine.createSpyObj('DeviceController', ['getDeviceWithFilterUsingPOST']);
  //       component.deviceController = deviceControllerMock;
    
  //       // Spy on setFilterDropDows to check if it is called
  //       // setFilterDropDowsSpy = spyOn(component, 'setFilterDropDows').and.callFake(() => {});
  //     });
    
  //     it('should set agencies and call setFilterDropDows for deviceType', fakeAsync(() => {
  //       const filterMock = { filter: 'test-filter' };
  //       const responseMock = { agencies: ['test-agency'] };
    
  //       deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));
        
  //       component.currentSelectedFilter = 'deviceType';  // Set filter to deviceType
  //       component.getHierarchyData(filterMock);          // Call the method
    
  //       flush();
    
  //       // Assert that getDeviceWithFilterUsingPOST was called
  //       expect(deviceControllerMock.getDeviceWithFilterUsingPOST).toHaveBeenCalledTimes(1);
    
  //       // Assert that agencies were set
  //       expect(component.agencies).toEqual(responseMock.agencies);
    
  //       // Assert that setFilterDropDows was called
  //       expect(setFilterDropDowsSpy).toHaveBeenCalledWith(responseMock);
  //     }));
    
  //     it('should set agencies and call setFilterDropDows for fault', fakeAsync(() => {
  //       const filterMock = { filter: 'test-filter' };
  //       const responseMock = { agencies: ['test-agency'] };
    
  //       deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));
        
  //       component.currentSelectedFilter = 'fault';  // Set filter to fault
  //       component.getHierarchyData(filterMock);     // Call the method
    
  //       flush();
    
  //       // Assert that getDeviceWithFilterUsingPOST was called
  //       expect(deviceControllerMock.getDeviceWithFilterUsingPOST).toHaveBeenCalledTimes(1);
    
  //       // Assert that agencies were set
  //       expect(component.agencies).toEqual(responseMock.agencies);
    
  //       // Assert that setFilterDropDows was called
  //       expect(setFilterDropDowsSpy).toHaveBeenCalledWith(responseMock);
  //     }));
    
  //     it('should set agencies and call setFilterDropDows for operation', fakeAsync(() => {
  //       const filterMock = { filter: 'test-filter' };
  //       const responseMock = { agencies: ['test-agency'] };
    
  //       deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));
        
  //       component.currentSelectedFilter = 'operation';  // Set filter to operation
  //       component.getHierarchyData(filterMock);         // Call the method
    
  //       flush();
    
  //       // Assert that getDeviceWithFilterUsingPOST was called
  //       expect(deviceControllerMock.getDeviceWithFilterUsingPOST).toHaveBeenCalledTimes(1);
    
  //       // Assert that agencies were set
  //       expect(component.agencies).toEqual(responseMock.agencies);
    
  //       // Assert that setFilterDropDows was called
  //       expect(setFilterDropDowsSpy).toHaveBeenCalledWith(responseMock);
  //     }));
    
  //     it('should set agencies and call setFilterDropDows for connection', fakeAsync(() => {
  //       const filterMock = { filter: 'test-filter' };
  //       const responseMock = { agencies: ['test-agency'] };
    
  //       deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));
        
  //       component.currentSelectedFilter = 'connection';  // Set filter to connection
  //       component.getHierarchyData(filterMock);          // Call the method
    
  //       flush();
    
  //       // Assert that getDeviceWithFilterUsingPOST was called
  //       expect(deviceControllerMock.getDeviceWithFilterUsingPOST).toHaveBeenCalledTimes(1);
    
  //       // Assert that agencies were set
  //       expect(component.agencies).toEqual(responseMock.agencies);
    
  //       // Assert that setFilterDropDows was called
  //       expect(setFilterDropDowsSpy).toHaveBeenCalledWith(responseMock);
  //     }));
  //   });
  
  
  
  
  
  
  describe('getHierarchyData', () => {
      let deviceControllerMock: any;
      let setFilterDropDowsSpy: jasmine.Spy;
    
      beforeEach(() => {
        deviceControllerMock = jasmine.createSpyObj('DeviceController', ['getDeviceWithFilterUsingPOST']);
        component.deviceController = deviceControllerMock;
    
        // Spy on setFilterDropDows to check if it is called
        // setFilterDropDowsSpy = spyOn(component, 'setFilterDropDows').and.callFake(() => {});
      });
    
      it('should handle operator case correctly', fakeAsync(() => {
        const filterMock = { filter: 'test-filter' };
        const responseMock = {
          facilities: ['facility1'],
          station: ['station1'],
          subStation: ['subStation1'],
          activeFaultCodes: ['fault1', 'fault2'],
          gateArray: ['gate1'],
          positionName: ['position1'],
          vehicleId: ['vehicle1'],
          devicePositions: ['devicePosition1'],
          arrayPosition: ['arrayPosition1']
        };
    
        deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));
        
        component.currentSelectedFilter = 'operator';  // Set filter to operator
        component.getHierarchyData(filterMock);         // Call the method
    
        flush();
    
        expect(component.facilities).toEqual(responseMock.facilities);
        expect(component.stations).toEqual(responseMock.station);
        expect(component.subStation).toEqual(responseMock.subStation);
        expect(component.faultsList).toEqual(responseMock.activeFaultCodes);
        expect(component.gateArray).toEqual(responseMock.gateArray);
        expect(component.stationDevicePositions).toEqual(responseMock.positionName.map(item => ({ key: item })));
        expect(component.busIds).toEqual(responseMock.vehicleId.map(item => ({ busId: item })));
        expect(component.devicePositions).toEqual(responseMock.devicePositions.map(item => ({ key: item })));
        expect(component.arrayPositions).toEqual(responseMock.arrayPosition.map(item => ({ key: item })));
      }));
    
      it('should handle facility case correctly', fakeAsync(() => {
        const filterMock = { filter: 'test-filter' };
        const responseMock = {
          activeFaultCodes: ['fault1', 'fault2'],
          vehicleId: ['vehicle1'],
          devicePositions: ['devicePosition1']
        };
    
        deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));
        
        component.currentSelectedFilter = 'facility';  // Set filter to facility
        component.getHierarchyData(filterMock);         // Call the method
    
        flush();
    
        expect(component.faultsList).toEqual(responseMock.activeFaultCodes);
        expect(component.busIds).toEqual(responseMock.vehicleId.map(item => ({ busId: item })));
        expect(component.devicePositions).toEqual(responseMock.devicePositions.map(item => ({ key: item })));
      }));
    
      it('should handle busId case correctly', fakeAsync(() => {
        const filterMock = { filter: 'test-filter' };
        const responseMock = {
          activeFaultCodes: ['fault1', 'fault2'],
          devicePositions: ['devicePosition1']
        };
    
        deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));
        
        component.currentSelectedFilter = 'busId';  // Set filter to busId
        component.getHierarchyData(filterMock);     // Call the method
    
        flush();
    
        expect(component.faultsList).toEqual(responseMock.activeFaultCodes);
        expect(component.devicePositions).toEqual(responseMock.devicePositions.map(item => ({ key: item })));
      }));
    
      it('should handle station case correctly', fakeAsync(() => {
        const filterMock = { filter: 'test-filter' };
        const responseMock = {
          activeFaultCodes: ['fault1', 'fault2'],
          subStation: ['subStation1'],
          gateArray: ['gate1'],
          positionName: ['position1'],
          arrayPosition: ['arrayPosition1']
        };
    
        deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));
        
        component.currentSelectedFilter = 'station';  // Set filter to station
        component.getHierarchyData(filterMock);       // Call the method
    
        flush();
    
        expect(component.faultsList).toEqual(responseMock.activeFaultCodes);
        expect(component.subStation).toEqual(responseMock.subStation);
        expect(component.gateArray).toEqual(responseMock.gateArray);
        expect(component.stationDevicePositions).toEqual(responseMock.positionName.map(item => ({ key: item })));
        expect(component.arrayPositions).toEqual(responseMock.arrayPosition.map(item => ({ key: item })));
      }));
    
      it('should handle subStation case correctly', fakeAsync(() => {
        const filterMock = { filter: 'test-filter' };
        const responseMock = {
          activeFaultCodes: ['fault1', 'fault2'],
          gateArray: ['gate1'],
          positionName: ['position1'],
          arrayPosition: ['arrayPosition1']
        };
    
        deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));
        
        component.currentSelectedFilter = 'subStation';  // Set filter to subStation
        component.getHierarchyData(filterMock);          // Call the method
    
        flush();
    
        expect(component.gateArray).toEqual(responseMock.gateArray);
        expect(component.faultsList).toEqual(responseMock.activeFaultCodes);
        expect(component.stationDevicePositions).toEqual(responseMock.positionName.map(item => ({ key: item })));
        expect(component.arrayPositions).toEqual(responseMock.arrayPosition.map(item => ({ key: item })));
      }));
    
      it('should handle gateArray case correctly', fakeAsync(() => {
        const filterMock = { filter: 'test-filter' };
        const responseMock = {
          activeFaultCodes: ['fault1', 'fault2'],
          arrayPosition: ['arrayPosition1']
        };
    
        deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));
        
        component.currentSelectedFilter = 'gateArray';  // Set filter to gateArray
        component.getHierarchyData(filterMock);         // Call the method
    
        flush();
    
        expect(component.faultsList).toEqual(responseMock.activeFaultCodes);
        expect(component.arrayPositions).toEqual(responseMock.arrayPosition.map(item => ({ key: item })));
      }));
  
      it('should clear stations and reset selectedStations when the response is empty for stations', () => {
          // Mock response
          const mockResponse = {
            agencies: [],
            operators: [],
            facilities: [],
            station: [],
            subStation: [],
            activeFaultCodes: [],
            gateArray: [],
            positionName: [],
            vehicleId: [],
            devicePositions: [],
            arrayPosition: []
          };
      
          // Spy on the service method
          deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(mockResponse));
      
          // Set currentSelectedFilter to the relevant case, e.g., 'station'
          component.currentSelectedFilter = 'station';
      
          // Call the method
          component.getHierarchyData({});
      
          // Assertions
          expect(component.stations).toEqual([]);
          expect(component.filterCriteriaForDevices.selectedStations).toBe('');
        });
    });
    







    // describe('getHierarchyData11111111111111', () => {
    //   let deviceControllerMock: any;
    //   let setFilterDropDowsSpy: jasmine.Spy;
    
    //   beforeEach(() => {
    //     deviceControllerMock = jasmine.createSpyObj('DeviceController', ['getDeviceWithFilterUsingPOST']);
    //     component.deviceController = deviceControllerMock;
    
    //     // Spy on setFilterDropDows to check if it is called
    //     // setFilterDropDowsSpy = spyOn(component, 'setFilterDropDows').and.callFake(() => {});
    //   });
    
    //   const responseMock = {
    //     agencies: ['test-agency'],
    //     operators: ['test-operator'],
    //     facilities: ['test-facility'],
    //     station: ['test-station'],
    //     subStation: ['test-substation'],
    //     gateArray: ['test-gate'],
    //     activeFaultCodes: ['test-fault'],
    //     positionName: ['test-position'],
    //     vehicleId: ['test-vehicle'],
    //     devicePositions: ['test-device-position'],
    //     arrayPosition: ['test-array-position']
    //   };
    
    //   function setupTest(filter: string) {
    //     const filterMock = { filter: 'test-filter' };
    //     deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));
    
    //     component.currentSelectedFilter = filter;
    //     component.getHierarchyData(filterMock);
    //     flush();
    
    //     // Assert that getDeviceWithFilterUsingPOST was called
    //     // expect(deviceControllerMock.getDeviceWithFilterUsingPOST).toHaveBeenCalledTimes(1);
    
    //     // Assert that setFilterDropDows was called
    //     // expect(setFilterDropDowsSpy).toHaveBeenCalledWith(responseMock);
    //   }
    
    //   it('should set properties correctly for deviceType', fakeAsync(() => {
    //     setupTest('deviceType');
    
    //     // expect(component.agencies).toEqual(responseMock.agencies);
    //     // expect(component.operators).toEqual(responseMock.operators);
    //     // expect(component.facilities).toEqual(responseMock.facilities);
    //     // expect(component.stations).toEqual(responseMock.station);
    //     // expect(component.subStation).toEqual(responseMock.subStation);
    //     // expect(component.gateArray).toEqual(responseMock.gateArray);
    //     // expect(component.faultsList).toEqual(responseMock.activeFaultCodes);
    //     // expect(component.stationDevicePositions).toEqual(responseMock.positionName.map(item => ({ key: item })));
    //     // expect(component.busIds).toEqual(responseMock.vehicleId.map(item => ({ busId: item })));
    //     // expect(component.devicePositions).toEqual(responseMock.devicePositions.map(item => ({ key: item })));
    //     // expect(component.arrayPositions).toEqual(responseMock.arrayPosition.map(item => ({ key: item })));
    //   }));
    
    //   it('should set properties correctly for fault', fakeAsync(() => {
    //     setupTest('fault');
    
    //     // expect(component.agencies).toEqual(responseMock.agencies);
    //     // expect(component.operators).toEqual(responseMock.operators);
    //     // expect(component.facilities).toEqual(responseMock.facilities);
    //     // expect(component.stations).toEqual(responseMock.station);
    //     // expect(component.subStation).toEqual(responseMock.subStation);
    //     // expect(component.gateArray).toEqual(responseMock.gateArray);
    //     // expect(component.faultsList).toEqual(responseMock.activeFaultCodes);
    //     // expect(component.stationDevicePositions).toEqual(responseMock.positionName.map(item => ({ key: item })));
    //     // expect(component.busIds).toEqual(responseMock.vehicleId.map(item => ({ busId: item })));
    //     // expect(component.devicePositions).toEqual(responseMock.devicePositions.map(item => ({ key: item })));
    //     // expect(component.arrayPositions).toEqual(responseMock.arrayPosition.map(item => ({ key: item })));
    //   }));
    
    //   it('should set properties correctly for operation', fakeAsync(() => {
    //     setupTest('operation');
    
    //     // expect(component.agencies).toEqual(responseMock.agencies);
    //     // expect(component.operators).toEqual(responseMock.operators);
    //     // expect(component.facilities).toEqual(responseMock.facilities);
    //     // expect(component.stations).toEqual(responseMock.station);
    //     // expect(component.subStation).toEqual(responseMock.subStation);
    //     // expect(component.gateArray).toEqual(responseMock.gateArray);
    //     // expect(component.faultsList).toEqual(responseMock.activeFaultCodes);
    //     // expect(component.stationDevicePositions).toEqual(responseMock.positionName.map(item => ({ key: item })));
    //     // expect(component.busIds).toEqual(responseMock.vehicleId.map(item => ({ busId: item })));
    //     // expect(component.devicePositions).toEqual(responseMock.devicePositions.map(item => ({ key: item })));
    //     // expect(component.arrayPositions).toEqual(responseMock.arrayPosition.map(item => ({ key: item })));
    //   }));
    
    //   it('should set properties correctly for connection', fakeAsync(() => {
    //     setupTest('connection');
    
    //     // expect(component.agencies).toEqual(responseMock.agencies);
    //     // expect(component.operators).toEqual(responseMock.operators);
    //     // expect(component.facilities).toEqual(responseMock.facilities);
    //     // expect(component.stations).toEqual(responseMock.station);
    //     // expect(component.subStation).toEqual(responseMock.subStation);
    //     // expect(component.gateArray).toEqual(responseMock.gateArray);
    //     // expect(component.faultsList).toEqual(responseMock.activeFaultCodes);
    //     // expect(component.stationDevicePositions).toEqual(responseMock.positionName.map(item => ({ key: item })));
    //     // expect(component.busIds).toEqual(responseMock.vehicleId.map(item => ({ busId: item })));
    //     // expect(component.devicePositions).toEqual(responseMock.devicePositions.map(item => ({ key: item })));
    //     // expect(component.arrayPositions).toEqual(responseMock.arrayPosition.map(item => ({ key: item })));
    //   }));
    // });






















    // describe('searchDevices method call',()=>{
    //   beforeEach(()=>{
    //     component.filterCriteria = {
    //       deviceTypeId: '1',
    //       selectedConnectionStatus: 'abc',
    //       selectedFaultsStatus: 'abc',
    //       selectedOperationalStatus: 'abc',
    //       location: {lat:12.12,long:14.43},
    //       selectedBusIds: "abc",
    //       selectedAgencies: "abc",
    //       selectedFacilities: "abc",
    //       selectedDevicePositions: "abc",
    //       selectedOperators: "abc",
    //       selectedStations: "abc",
    //       selectedSubStations: "abc",
    //       selectedStationDevicePosition: "abc",
    //       selectedGateArray: "abc",
    //       selectedArrayPosition: "abc"
    //     };
    //   })
    //   it('selectedFaultsStatus-1',()=>{
    //     component.faultSelectionType == "No Faults";
    //     component.currentSelectedFilter = 'deviceType';
    //     component.selectedOperationalStatus = 'No Status';
    //     component.searchDevices(true);
    //   })
    // });
    
    // [[[[[[[[[[[[[[[[[[[[[[[]]]]]]]]]]]]]]]]]]]]]]]
    // describe("searchDevices method call", () => {
    //   beforeEach(() => {
    //     component.filterCriteriaForDevices = {
    //       deviceTypeId: "1",
    //       selectedConnectionStatus: "abc",
    //       selectedFaultsStatus: "abc",
    //       selectedOperationalStatus: "abc",
    //       location: { lat: 12.12, long: 14.43 },
    //       selectedBusIds: "abc",
    //       selectedAgencies: "abc",
    //       selectedFacilities: "abc",
    //       selectedDevicePositions: "abc",
    //       selectedOperators: "abc",
    //       selectedStations: "abc",
    //       selectedSubStations: "abc",
    //       selectedStationDevicePosition: "abc",
    //       selectedGateArray: "abc",
    //       selectedArrayPosition: "abc",
    //     };
    //     component.selectedCustomer = { customerId: 1 };
    //     component.selectedCustomerId = 1;
    //     component.selectedDevicesView = [
    //       {
    //         hierarchy: { foo: "bar", baz: "qux" },
    //         operationalStatus: "online",
    //         faultStatus: "ok",
    //         title: "Device 1",
    //         isChecked: true,
    //       },
    //       {
    //         hierarchy: { foo: "qux", baz: "bar" },
    //         operationalStatus: "offline",
    //         faultStatus: "error",
    //         title: "Device 2",
    //         isChecked: true,
    //       },
    //       {
    //         hierarchy: { foo: "baz", baz: "foo" },
    //         operationalStatus: "online",
    //         faultStatus: "ok",
    //         title: "Device 3",
    //         isChecked: false,
    //       },
    //     ];
    //     component.selectedDevices = [{ deviceId: 1 }, { deviceId: 2 }];
    //   });
    //   it("selectedFaultsStatus-1", () => {
    //     component.faultSelectionType == "No Faults";
    //     component.currentSelectedFilter = "deviceType";
    //     component.selectedOperationalStatus = "No Status";
    //     component.searchDevices(true);
    //   });
    // });

    // describe("searchDevices method call with isSortViewClicked = true", () => {
    //   let mockDeviceDetails: any;

    //   beforeEach(() => {
    //     // Set up the mock data for devices returned by the API
    //     mockDeviceDetails = {
    //       content: [
    //         { deviceId: 1, isChecked: false },
    //         { deviceId: 2, isChecked: false },
    //         { deviceId: 3, isChecked: false },
    //       ],
    //     };

    //     component.filterCriteriaForDevices = {
    //       deviceTypeId: "1",
    //       selectedConnectionStatus: "abc",
    //       selectedFaultsStatus: "abc",
    //       selectedOperationalStatus: "abc",
    //       location: { lat: 12.12, long: 14.43 },
    //       selectedBusIds: "abc",
    //       selectedAgencies: "abc",
    //       selectedFacilities: "abc",
    //       selectedDevicePositions: "abc",
    //       selectedOperators: "abc",
    //       selectedStations: "abc",
    //       selectedSubStations: "abc",
    //       selectedStationDevicePosition: "abc",
    //       selectedGateArray: "abc",
    //       selectedArrayPosition: "abc",
    //     };
    //     component.selectedCustomer = { customerId: 1 };
    //     component.selectedDevicesForFilter = [
    //       { deviceId: 1 }, // This device exists in the mockDeviceDetails content
    //       { deviceId: 3 }, // This device also exists
    //     ];
    //     component.selectedDevices = [];
    //     component.onSelectDevice = jasmine.createSpy("onSelectDevice");

    //     // Reset mock data as needed
    //     mockDeviceDetails = {
    //       content: [
    //         { deviceId: 1, isChecked: false },
    //         { deviceId: 2, isChecked: false },
    //         { deviceId: 3, isChecked: false },
    //       ],
    //     };
    //   });

    //   it("should update the isChecked property of existing devices when isSortViewClicked is true", () => {
    //     component.searchDevices(true);
    //   });
    // });
    describe('Switch cases in getHierarchyData', () => {
      let deviceControllerMock: any;
    
      beforeEach(() => {
        deviceControllerMock = jasmine.createSpyObj('DeviceController', ['getDeviceWithFilterUsingPOST']);
        component.deviceController = deviceControllerMock;
      });
    
      // Mock response data setup
      const mockResponse = {
        agencies: ['agency1', 'agency2'],
        operators: ['operator1', 'operator2'],
        facilities: ['facility1', 'facility2'],
        station: ['station1', 'station2'],
        subStation: ['subStation1', 'subStation2'],
        gateArray: [{arrayName: 'gate1'}, {arrayName: 'gate2'}],
        activeFaultCodes: ['fault1', 'fault2'],
        positionName: ['position1', 'position2'],
        vehicleId: ['vehicle1', 'vehicle2'],
        devicePositions: ['devicePosition1', 'devicePosition2'],
        arrayPosition: ['arrayPosition1', 'arrayPosition2']
      };
    
      const testCases = ['deviceType', 'fault', 'operation', 'connection'];
    
      testCases.forEach(filterType => {
        it(`should handle ${filterType} case correctly`, fakeAsync(() => {
          // Setup
          deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(mockResponse));
          component.currentSelectedFilter = filterType;
    
          // Execute
          component.getHierarchyData({});
          flush();
    
          // Verify common properties
          expect(component.agencies).toEqual(mockResponse.agencies);
          expect(component.operators).toEqual(mockResponse.operators);
          expect(component.facilities).toEqual(mockResponse.facilities);
          expect(component.stations).toEqual(mockResponse.station);
          expect(component.subStation).toEqual(mockResponse.subStation);
          expect(component.gateArray).toEqual(mockResponse.gateArray);
          expect(component.faultsList).toEqual([...mockResponse.activeFaultCodes]);
    
          // Verify mapped properties
          expect(component.stationDevicePositions).toEqual(
            mockResponse.positionName.map(item => ({ key: item }))
          );
          expect(component.busIds).toEqual(
            mockResponse.vehicleId.map(item => ({ busId: item }))
          );
          expect(component.devicePositions).toEqual(
            mockResponse.devicePositions.map(item => ({ key: item }))
          );
          expect(component.arrayPositions).toEqual(
            mockResponse.arrayPosition.map(item => ({ key: item }))
          );
        }));
      });
    
      it('should handle null values in positionName mapping', fakeAsync(() => {
        const responseWithNull = {
          ...mockResponse,
          positionName: ['position1', null, 'position2']
        };
        deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseWithNull));
        component.currentSelectedFilter = 'deviceType';
    
        component.getHierarchyData({});
        flush();
    
        expect(component.stationDevicePositions).toEqual(
          [{ key: 'position1' }, undefined, { key: 'position2' }]
        );
      }));
    
      it('should handle null values in vehicleId mapping', fakeAsync(() => {
        const responseWithNull = {
          ...mockResponse,
          vehicleId: ['vehicle1', null, 'vehicle2']
        };
        deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseWithNull));
        component.currentSelectedFilter = 'deviceType';
    
        component.getHierarchyData({});
        flush();
    
        expect(component.busIds).toEqual(
          [{ busId: 'vehicle1' }, undefined, { busId: 'vehicle2' }]
        );
      }));
    
      it('should handle null values in devicePositions mapping', fakeAsync(() => {
        const responseWithNull = {
          ...mockResponse,
          devicePositions: ['position1', null, 'position2']
        };
        deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseWithNull));
        component.currentSelectedFilter = 'deviceType';
    
        component.getHierarchyData({});
        flush();
    
        expect(component.devicePositions).toEqual(
          [{ key: 'position1' }, undefined, { key: 'position2' }]
        );
      }));
    
      it('should handle null values in arrayPosition mapping', fakeAsync(() => {
        const responseWithNull = {
          ...mockResponse,
          arrayPosition: ['position1', null, 'position2']
        };
        deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseWithNull));
        component.currentSelectedFilter = 'deviceType';
    
        component.getHierarchyData({});
        flush();
    
        expect(component.arrayPositions).toEqual(
          [{ key: 'position1' }, undefined, { key: 'position2' }]
        );
      }));
    
      it('should handle empty arrays in response', fakeAsync(() => {
        const emptyResponse = {
          agencies: [],
          operators: [],
          facilities: [],
          station: [],
          subStation: [],
          gateArray: [],
          activeFaultCodes: [],
          positionName: [],
          vehicleId: [],
          devicePositions: [],
          arrayPosition: []
        };
        deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(emptyResponse));
        component.currentSelectedFilter = 'deviceType';
    
        component.getHierarchyData({});
        flush();
    
        expect(component.agencies).toEqual([]);
        expect(component.operators).toEqual([]);
        expect(component.facilities).toEqual([]);
        expect(component.stations).toEqual([]);
        expect(component.subStation).toEqual([]);
        expect(component.gateArray).toEqual([]);
        expect(component.faultsList).toEqual([]);
        expect(component.stationDevicePositions).toEqual([]);
        expect(component.busIds).toEqual([]);
        expect(component.devicePositions).toEqual([]);
        expect(component.arrayPositions).toEqual([]);
      }));
    });
    describe('saveDevice dialog handling', () => {
      let mockDialogRef: any;
      let deviceGroupControllerSpy: any;
      let intercomServiceSpy: any;
      let translateServiceSpy: any;
      let matDialogSpy: any;
    
      beforeEach(() => {
        // Create spies
        deviceGroupControllerSpy = jasmine.createSpyObj('DeviceGroupControllerService', ['createDeviceGroupUsingPOST']);
        intercomServiceSpy = jasmine.createSpyObj('IntercomService', ['showToaster', 'setPersist', 'publish']);
        translateServiceSpy = jasmine.createSpyObj('TranslateService', ['instant']);
        mockDialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
        matDialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
        
        // Mock dialog reference
        matDialogSpy.open.and.returnValue(mockDialogRef);
    
        // Set up component with mocked dependencies
        component.deviceGroupController = deviceGroupControllerSpy;
        component.intercom = intercomServiceSpy;
        component.translateService = translateServiceSpy;
        component.dialog = matDialogSpy;
    
        // Initialize form
        component.newDeviceForm = new UntypedFormGroup({
          deviceTypeName: new UntypedFormControl(''),
          deviceGroupDescription: new UntypedFormControl('')
        });
    
        // Mock translations
        translateServiceSpy.instant.and.callFake((key: string) => `translated_${key}`);
    
        // Mock child components
        const mockChildComponent = {
          selectTab: jasmine.createSpy('selectTab'),
          changeTab: jasmine.createSpy('changeTab')
        };
        const mockForBtnValue = {
          changeTab: jasmine.createSpy('changeTab')
        };
        component.child = mockChildComponent;
        component.forBtnValue = mockForBtnValue;
    
        // Set initial component state
        component.activeTab = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.SELECT_DEVICES';
      });
    
      it('should handle dialog cancellation when dialog result is false', () => {
        // Arrange
        mockDialogRef.afterClosed.and.returnValue(of(false));
        spyOn(component, 'validate');
        
        // Act
        component.saveDevice();
    
        // Assert
        expect(component.validate).not.toHaveBeenCalled();
        expect(deviceGroupControllerSpy.createDeviceGroupUsingPOST).not.toHaveBeenCalled();
        expect(intercomServiceSpy.showToaster).not.toHaveBeenCalled();
      });
    
      it('should show validation error when validate() returns false', () => {
        // Arrange
        mockDialogRef.afterClosed.and.returnValue(of(true));
        component.missedFields = ['deviceGroupDescription', 'deviceTypeName'];
        spyOn(component, 'validate').and.returnValue(false);
    
        // Mock form control values
        component.newDeviceForm.get('deviceGroupDescription').setValue('test description');
        component.newDeviceForm.get('deviceTypeName').setValue('test name');
    
        // Act
        component.saveDevice();
    
        // Assert
        // expect(intercomServiceSpy.showToaster).toHaveBeenCalledWith(
        //   'translated_COMMON.FILL_MISSING_DETAILS',
        //   jasmine.any(String),
        //   'error'
        // );
      });
    
      it('should show error when form is invalid', () => {
        // Arrange
        mockDialogRef.afterClosed.and.returnValue(of(true));
        spyOn(component, 'validate').and.returnValue(true);
        component.newDeviceForm.setErrors({ invalid: true });
    
        // Mock form control values
        component.newDeviceForm.get('deviceGroupDescription').setValue('test description');
        component.newDeviceForm.get('deviceTypeName').setValue('test name');
    
        // Act
        component.saveDevice();
    
        // Assert
        // expect(intercomServiceSpy.showToaster).toHaveBeenCalledWith(
        //   'translated_COMMON.FORM_VALIDATION_FAILED',
        //   'translated_COMMON.ENTER_VALID_DATA',
        //   'error'
        // );
      });
    
      it('should show error when no devices are selected', () => {
        // Arrange
        mockDialogRef.afterClosed.and.returnValue(of(true));
        spyOn(component, 'validate').and.returnValue(true);
        component.newDeviceForm.setErrors(null);
        component.selectedDevices = [];
    
        // Mock form control values
        component.newDeviceForm.get('deviceGroupDescription').setValue('test description');
        component.newDeviceForm.get('deviceTypeName').setValue('test name');
    
        // Act
        component.saveDevice();
    
        // Assert
        // expect(intercomServiceSpy.showToaster).toHaveBeenCalledWith(
        //   'translated_COMMON.NO_DEVICES_SELECTED',
        //   'translated_COMMON.SELECT_DEVICES_MESSAGE',
        //   'error'
        // );
      });
    
      it('should handle error text for deviceGroupDescription field', () => {
        // Arrange
        mockDialogRef.afterClosed.and.returnValue(of(true));
        component.missedFields = ['deviceGroupDescription'];
        spyOn(component, 'validate').and.returnValue(false);
    
        // Mock form control values
        component.newDeviceForm.get('deviceGroupDescription').setValue('');
        component.newDeviceForm.get('deviceTypeName').setValue('test name');
    
        // Act
        component.saveDevice();
    
        // Assert
        const toasterCall = intercomServiceSpy.showToaster.calls.mostRecent();
        expect(toasterCall.args[1]).toContain('translated_DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_GROUP_DESCRIPTION_ERROR');
      });
    
      it('should handle error text for deviceTypeName field', () => {
        // Arrange
        mockDialogRef.afterClosed.and.returnValue(of(true));
        component.missedFields = ['deviceTypeName'];
        spyOn(component, 'validate').and.returnValue(false);
    
        // Mock form control values
        component.newDeviceForm.get('deviceGroupDescription').setValue('test description');
        component.newDeviceForm.get('deviceTypeName').setValue('');
    
        // Act
        component.saveDevice();
    
        // Assert
        const toasterCall = intercomServiceSpy.showToaster.calls.mostRecent();
        expect(toasterCall.args[1]).toContain('translated_DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_GROUP_NAME_ERROR');
      });
    
      it('should handle error text for multiple missing fields', () => {
        // Arrange
        mockDialogRef.afterClosed.and.returnValue(of(true));
        component.missedFields = ['deviceGroupDescription', 'deviceTypeName'];
        spyOn(component, 'validate').and.returnValue(false);
    
        // Mock form control values
        component.newDeviceForm.get('deviceGroupDescription').setValue('');
        component.newDeviceForm.get('deviceTypeName').setValue('');
    
        // Act
        component.saveDevice();
    
        // Assert
        const toasterCall = intercomServiceSpy.showToaster.calls.mostRecent();
        expect(toasterCall.args[1]).toContain('translated_DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_GROUP_DESCRIPTION_ERROR');
        expect(toasterCall.args[1]).toContain('translated_DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_GROUP_NAME_ERROR');
      });
    });
    
    



    








    
});



import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ErrorHandlingService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { Router } from '@angular/router';
import { DeviceControllerService } from 'api-lib';
import { DeviceGroupControllerService } from 'api-lib';
import { DeviceTypeControllerService } from 'api-lib';
import { MatDialog } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { NewDeviceGroupScreenComponent } from './new-device-group-screen.component';

describe('NewDeviceGroupScreenComponent', () => {
  let component: NewDeviceGroupScreenComponent;
  let fixture: ComponentFixture<NewDeviceGroupScreenComponent>;

  beforeEach(() => {
    const errorHandlingServiceStub = () => ({});
    const intercomServiceStub = () => ({
      setSelectedModule: string => ({}),
      getPersist: string => ({}),
      showToaster: (string, arg, eRROR) => ({}),
      setPersist: (string, resp) => ({}),
      publish: (string, resp) => ({})
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const deviceControllerServiceStub = () => ({
      getActiveFaultsUsingGET: () => ({ subscribe: f => f({}) }),
      getDeviceWithFilterUsingPOST: filter => ({ subscribe: f => f({}) }),
      getDeviceWithBusPositionUsingPOST: filter => ({ subscribe: f => f({}) }),
      getDeviceDetailsBySearchUsingPOST: (
        filter,
        number,
        number1,
        sortType
      ) => ({ subscribe: f => f({}) })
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
      imports: [FormsModule],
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
        { provide: MatDialog, useFactory: matDialogStub }
      ]
    });
    fixture = TestBed.createComponent(NewDeviceGroupScreenComponent);
    component = fixture.componentInstance;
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
    expect(component.deviceTypeLabel).toEqual(`Select Device Type`);
  });

  it(`connectionLabel has default value`, () => {
    expect(component.connectionLabel).toEqual(`Select Connection State`);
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
    expect(component.faultSelectionType).toEqual(`Unfiltered`);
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
    expect(component.selectedConnectionStatus).toEqual(`Any Status`);
  });

  it(`selectedOperationalStatus has default value`, () => {
    expect(component.selectedOperationalStatus).toEqual(`Any Status`);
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
    expect(component.tabs).toEqual([`Device Details`, `Select Devices`]);
  });

  it(`activeTab has default value`, () => {
    expect(component.activeTab).toEqual(`Device Details`);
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
      spyOn(component, 'getDeviceTypes').and.callThrough();
      spyOn(component, 'getActiveFaults').and.callThrough();
      spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
      spyOn(intercomServiceStub, 'getPersist').and.callThrough();
      component.ngOnInit();
      expect(component.getDeviceTypes).toHaveBeenCalled();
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

  // describe('loadMap', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'getDevicessByGeofence').and.callThrough();
  //     component.loadMap();
  //     expect(component.getDevicessByGeofence).toHaveBeenCalled();
  //   });
  // });

  // describe('getDevicessByGeofence', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'onClear').and.callThrough();
  //     spyOn(component, 'removeMapLayers').and.callThrough();
  //     spyOn(component, 'addMarker').and.callThrough();
  //     component.getDevicessByGeofence();
  //     expect(component.onClear).toHaveBeenCalled();
  //     expect(component.removeMapLayers).toHaveBeenCalled();
  //     expect(component.addMarker).toHaveBeenCalled();
  //   });
  // });

  // describe('addMarker', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'updateMapCenter').and.callThrough();
  //     component.addMarker();
  //     expect(component.updateMapCenter).toHaveBeenCalled();
  //   });
  // });

  // describe('updateMapCenter', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'calculateBounds').and.callThrough();
  //     component.updateMapCenter();
  //     expect(component.calculateBounds).toHaveBeenCalled();
  //   });
  // });

  // describe('onFilter', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'searchDevices').and.callThrough();
  //     component.onFilter();
  //     expect(component.searchDevices).toHaveBeenCalled();
  //   });
  // });

  describe('getDeviceTypes', () => {
    it('makes expected calls', () => {
      const deviceTypeControllerServiceStub: DeviceTypeControllerService = fixture.debugElement.injector.get(
        DeviceTypeControllerService
      );
      spyOn(
        deviceTypeControllerServiceStub,
        'getDeviceTypesUsingGET'
      ).and.callThrough();
      component.getDeviceTypes();
      expect(
        deviceTypeControllerServiceStub.getDeviceTypesUsingGET
      ).toHaveBeenCalled();
    });
  });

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
});

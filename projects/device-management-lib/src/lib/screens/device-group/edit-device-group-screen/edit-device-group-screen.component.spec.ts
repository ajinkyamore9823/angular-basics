import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ErrorHandlingService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { Router } from '@angular/router';
import { DeviceControllerService } from 'api-lib';
import { DeviceTypeControllerService } from 'api-lib';
import { DeviceGroupControllerService } from 'api-lib';
import { MatDialog } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { EditDeviceGroupScreenComponent } from './edit-device-group-screen.component';

describe('EditDeviceGroupScreenComponent', () => {
  let component: EditDeviceGroupScreenComponent;
  let fixture: ComponentFixture<EditDeviceGroupScreenComponent>;

  beforeEach(() => {
    const errorHandlingServiceStub = () => ({});
    const intercomServiceStub = () => ({
      showToaster: (string, arg, eRROR) => ({}),
      publish: (string, resp) => ({}),
      setSelectedModule: string => ({}),
      getISub: string => ({ subscribe: f => f({}) }),
      getPersist: string => ({})
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const deviceControllerServiceStub = () => ({
      getDeviceDetailsBySearchUsingPOST: (
        filter,
        number,
        number1,
        sortType
      ) => ({ subscribe: f => f({}) }),
      getDeviceWithFilterUsingPOST: filter => ({ subscribe: f => f({}) }),
      getDeviceWithBusPositionUsingPOST: filter => ({ subscribe: f => f({}) })
    });
    const deviceTypeControllerServiceStub = () => ({
      getDeviceTypesUsingGET: (number, number1) => ({ subscribe: f => f({}) })
    });
    const deviceGroupControllerServiceStub = () => ({
      updateDeviceGroupUsingPOST: params => ({ subscribe: f => f({}) }),
      getDeviceGroupSummaryUsingGET: id => ({ subscribe: f => f({}) })
    });
    const matDialogStub = () => ({
      open: (confirmationPopupComponent, object) => ({
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });
    TestBed.configureTestingModule({
      imports: [FormsModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [EditDeviceGroupScreenComponent],
      providers: [
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: Router, useFactory: routerStub },
        {
          provide: DeviceControllerService,
          useFactory: deviceControllerServiceStub
        },
        {
          provide: DeviceTypeControllerService,
          useFactory: deviceTypeControllerServiceStub
        },
        {
          provide: DeviceGroupControllerService,
          useFactory: deviceGroupControllerServiceStub
        },
        { provide: MatDialog, useFactory: matDialogStub }
      ]
    });
    fixture = TestBed.createComponent(EditDeviceGroupScreenComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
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

  // it(`faultSelectionArr has default value`, () => {
  //   expect(component.faultSelectionArr).toEqual([, , ,]);
  // });

  it(`faultSelectionType has default value`, () => {
    expect(component.faultSelectionType).toEqual(`Unfiltered`);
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

  it(`selectedDevicesForFilter has default value`, () => {
    expect(component.selectedDevicesForFilter).toEqual([]);
  });

  it(`showMenu has default value`, () => {
    expect(component.showMenu).toEqual(false);
  });

  it(`selectedBusIds has default value`, () => {
    expect(component.selectedBusIds).toEqual([]);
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

  it(`busPositions has default value`, () => {
    expect(component.busPositions).toEqual([]);
  });

  it(`devicePositions has default value`, () => {
    expect(component.devicePositions).toEqual([]);
  });

  it(`isHierarchyDisabled has default value`, () => {
    expect(component.isHierarchyDisabled).toEqual(true);
  });

  it(`isDevicePosition has default value`, () => {
    expect(component.isDevicePosition).toEqual(true);
  });

  it(`hierarchyOrder has default value`, () => {
    expect(component.hierarchyOrder).toEqual([
      `agency`,
      `operator`,
      `facility`,
      `busId`,
      `devicePosition`
    ]);
  });

  it(`isDisabled has default value`, () => {
    expect(component.isDisabled).toEqual(false);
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

  it(`selectedConnectionStatus has default value`, () => {
    expect(component.selectedConnectionStatus).toEqual(`Any Status`);
  });

  it(`selectedOperationalStatus has default value`, () => {
    expect(component.selectedOperationalStatus).toEqual(`Any Status`);
  });

  it(`tabs has default value`, () => {
    expect(component.tabs).toEqual([`Device Details`, `Select Devices`]);
  });

  it(`activeTab has default value`, () => {
    expect(component.activeTab).toEqual(`Device Details`);
  });

  it(`content has default value`, () => {
    expect(component.content).toEqual([]);
  });

  it(`missedFields has default value`, () => {
    expect(component.missedFields).toEqual([]);
  });

  it(`deviceTypeOptions has default value`, () => {
    expect(component.deviceTypeOptions).toEqual([]);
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

  it(`mapEnabled has default value`, () => {
    expect(component.mapEnabled).toEqual(false);
  });

  it(`showTable has default value`, () => {
    expect(component.showTable).toEqual(false);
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

  it(`isLoading has default value`, () => {
    expect(component.isLoading).toEqual(false);
  });

  it(`rows has default value`, () => {
    expect(component.rows).toEqual([]);
  });

  it(`selectedDevicesId has default value`, () => {
    expect(component.selectedDevicesId).toEqual([]);
  });

  it(`preExitendDevices has default value`, () => {
    expect(component.preExitendDevices).toEqual([]);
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

  it(`selectedDevices has default value`, () => {
    expect(component.selectedDevices).toEqual([]);
  });

  it(`deviceSelectCheck has default value`, () => {
    expect(component.deviceSelectCheck).toEqual(false);
  });

  it(`devices has default value`, () => {
    expect(component.devices).toEqual([]);
  });

  it(`devicesForFilter has default value`, () => {
    expect(component.devicesForFilter).toEqual([]);
  });

  it(`deviceTypes has default value`, () => {
    expect(component.deviceTypes).toEqual([]);
  });

  describe('cancleClicked', () => {
    it('makes expected calls', () => {
      spyOn(component, 'onCancel').and.callThrough();
      component.cancleClicked();
      expect(component.onCancel).toHaveBeenCalled();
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
  //     spyOn(component, 'validate').and.callThrough();
  //     spyOn(component, 'checkPageValidation').and.callThrough();
  //     spyOn(component, 'getformControls').and.callThrough();
  //     spyOn(component, 'onCancel').and.callThrough();
  //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
  //     spyOn(intercomServiceStub, 'publish').and.callThrough();
  //     spyOn(
  //       deviceGroupControllerServiceStub,
  //       'updateDeviceGroupUsingPOST'
  //     ).and.callThrough();
  //     spyOn(matDialogStub, 'open').and.callThrough();
  //     component.saveDevice();
  //     expect(component.validate).toHaveBeenCalled();
  //     expect(component.checkPageValidation).toHaveBeenCalled();
  //     expect(component.getformControls).toHaveBeenCalled();
  //     expect(component.onCancel).toHaveBeenCalled();
  //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
  //     expect(intercomServiceStub.publish).toHaveBeenCalled();
  //     expect(
  //       deviceGroupControllerServiceStub.updateDeviceGroupUsingPOST
  //     ).toHaveBeenCalled();
  //     expect(matDialogStub.open).toHaveBeenCalled();
  //   });
  // });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     const routerStub: Router = fixture.debugElement.injector.get(Router);
  //     const deviceControllerServiceStub: DeviceControllerService = fixture.debugElement.injector.get(
  //       DeviceControllerService
  //     );
  //     const deviceGroupControllerServiceStub: DeviceGroupControllerService = fixture.debugElement.injector.get(
  //       DeviceGroupControllerService
  //     );
  //     spyOn(component, 'getDeviceTypes').and.callThrough();
  //     spyOn(component, 'getActiveFaults').and.callThrough();
  //     spyOn(component, 'valueChange').and.callThrough();
  //     spyOn(component, 'getHierarchyData').and.callThrough();
  //     spyOn(component, 'loadMap').and.callThrough();
  //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
  //     spyOn(intercomServiceStub, 'getISub').and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     spyOn(routerStub, 'navigateByUrl').and.callThrough();
  //     spyOn(
  //       deviceControllerServiceStub,
  //       'getDeviceDetailsBySearchUsingPOST'
  //     ).and.callThrough();
  //     spyOn(
  //       deviceGroupControllerServiceStub,
  //       'getDeviceGroupSummaryUsingGET'
  //     ).and.callThrough();
  //     component.ngOnInit();
  //     expect(component.getDeviceTypes).toHaveBeenCalled();
  //     expect(component.getActiveFaults).toHaveBeenCalled();
  //     expect(component.valueChange).toHaveBeenCalled();
  //     expect(component.getHierarchyData).toHaveBeenCalled();
  //     expect(component.loadMap).toHaveBeenCalled();
  //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
  //     expect(intercomServiceStub.getISub).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //     expect(routerStub.navigateByUrl).toHaveBeenCalled();
  //     expect(
  //       deviceControllerServiceStub.getDeviceDetailsBySearchUsingPOST
  //     ).toHaveBeenCalled();
  //     expect(
  //       deviceGroupControllerServiceStub.getDeviceGroupSummaryUsingGET
  //     ).toHaveBeenCalled();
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

  // describe('resetFilter', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'searchDevices').and.callThrough();
  //     component.resetFilter();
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
});

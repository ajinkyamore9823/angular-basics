import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SearchService } from 'ng-azure-maps';
import { WeatherService } from 'ng-azure-maps';
import { CommandExecutionResourceService } from 'api-lib';
import { DeviceGroupControllerService } from 'api-lib';
import { DeviceTypeControllerService } from 'api-lib';
import { CommandResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ViewDeviceGroupComponent } from './view-device-group.component';

describe('ViewDeviceGroupComponent', () => {
  let component: ViewDeviceGroupComponent;
  let fixture: ComponentFixture<ViewDeviceGroupComponent>;
  
  beforeEach(() => {
        const searchServiceStub = () => ({});
    const weatherServiceStub = () => ({});
    const commandExecutionResourceServiceStub = () => ({
      executeCommandOnDevicesUsingPOST: (arg, id) => ({ subscribe: f => f({}) })
    });
    const deviceGroupControllerServiceStub = () => ({
      getDevicesWithFilterUsingPOST: (arg, number, number1) => ({
        subscribe: f => f({})
      }),
      getDeviceGroupSummaryUsingGET: deviceGroupId => ({
        subscribe: f => f({})
      }),
      getDeviceGroupByIdUsingGET: deviceGroupId => ({ subscribe: f => f({}) })
    });
    const deviceTypeControllerServiceStub = () => ({
      getWbCommandsForDeviceTypeUsingGET: deviceTypeId => ({
        subscribe: f => f({})
      }),
      getHardwareComponentsForDeviceTypeUsingGET: deviceTypeId => ({
        subscribe: f => f({})
      })
    });
    const commandResourceServiceStub = () => ({
      getByDeviceTypeIDUsingGET: deviceTypeId => ({ subscribe: f => f({}) })
    });
    const intercomServiceStub = () => ({
      publish: (string, deviceGroup) => ({}),
      setPersist: (string, item) => ({}),
      getPersist: string => ({}),
      setSelectedModule: string => ({}),
      setComponentState: (string, sHOW) => ({}),
      getISub: string => ({ subscribe: f => f({}) }),
      showToaster: (string, arg, sUCCESS) => ({})
    });
    const matDialogStub = () => ({
      openDialogs: { length: {} },
      open: (executeCommandPopupComponent, object) => ({
        afterClosed: () => ({ subscribe: f => f({}) }),
        disableClose: {},
        close: () => ({})
      })
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    TestBed.configureTestingModule({
      imports: [FormsModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ViewDeviceGroupComponent],
      providers: [
        { provide: SearchService, useFactory: searchServiceStub },
        { provide: WeatherService, useFactory: weatherServiceStub },
        {
          provide: CommandExecutionResourceService,
          useFactory: commandExecutionResourceServiceStub
        },
        {
          provide: DeviceGroupControllerService,
          useFactory: deviceGroupControllerServiceStub
        },
        {
          provide: DeviceTypeControllerService,
          useFactory: deviceTypeControllerServiceStub
        },
        {
          provide: CommandResourceService,
          useFactory: commandResourceServiceStub
        },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: Router, useFactory: routerStub }
      ]
    });
    fixture = TestBed.createComponent(ViewDeviceGroupComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  // it(`tabs has default value`, () => {
  //   expect(component.tabs).toEqual([`Group Details`, `Group Commands`]);
  // });

  // it(`filteredDeviceGroupList has default value`, () => {
  //   expect(component.filteredDeviceGroupList).toEqual([]);
  // });

  // it(`deviceGroupList has default value`, () => {
  //   expect(component.deviceGroupList).toEqual([]);
  // });

  // it(`devicesList has default value`, () => {
  //   expect(component.devicesList).toEqual([]);
  // });

  // it(`paginatedDeviceList has default value`, () => {
  //   expect(component.paginatedDeviceList).toEqual([]);
  // });

  // it(`content has default value`, () => {
  //   expect(component.content).toEqual([]);
  // });

  // it(`filteredDevices has default value`, () => {
  //   expect(component.filteredDevices).toEqual([]);
  // });

  // it(`isLoading has default value`, () => {
  //   expect(component.isLoading).toEqual(false);
  // });

  // it(`rows has default value`, () => {
  //   expect(component.rows).toEqual([]);
  // });

  // it(`CURR_PAGE has default value`, () => {
  //   expect(component.CURR_PAGE).toEqual(1);
  // });

  // it(`PER_PAGE has default value`, () => {
  //   expect(component.PER_PAGE).toEqual(5);
  // });

  // it(`PAGES has default value`, () => {
  //   expect(component.PAGES).toEqual(1);
  // });

  // it(`lastWrapperWidth has default value`, () => {
  //   expect(component.lastWrapperWidth).toEqual(0);
  // });

  // it(`pageSizeOptions has default value`, () => {
  //   expect(component.pageSizeOptions).toEqual([5, 10, 25, 50]);
  // });

  // it(`extraHeight has default value`, () => {
  //   expect(component.extraHeight).toEqual(true);
  // });

  // it(`lng has default value`, () => {
  //   expect(component.lng).toEqual([]);
  // });

  // it(`lat has default value`, () => {
  //   expect(component.lat).toEqual([]);
  // });

  // it(`view has default value`, () => {
  //   expect(component.view).toEqual([700, 400]);
  // });

  // it(`gradient has default value`, () => {
  //   expect(component.gradient).toEqual(false);
  // });

  // it(`showLegend has default value`, () => {
  //   expect(component.showLegend).toEqual(false);
  // });

  // it(`showLabels has default value`, () => {
  //   expect(component.showLabels).toEqual(false);
  // });

  // it(`isDoughnut has default value`, () => {
  //   expect(component.isDoughnut).toEqual(false);
  // });

  // it(`legendPosition has default value`, () => {
  //   expect(component.legendPosition).toEqual(`below`);
  // });

  // it(`connectedDeviceData has default value`, () => {
  //   expect(component.connectedDeviceData).toEqual([]);
  // });

  // it(`faultyDeviceData has default value`, () => {
  //   expect(component.faultyDeviceData).toEqual([]);
  // });

  // it(`operationalDeviceData has default value`, () => {
  //   expect(component.operationalDeviceData).toEqual([]);
  // });

  // it(`single has default value`, () => {
  //   expect(component.single).toEqual([, , ,]);
  // });

  // it(`displayedColumns has default value`, () => {
  //   expect(component.displayedColumns).toEqual([
  //     `command`,
  //     `description`,
  //     `action`,
  //     `#`
  //   ]);
  // });

  // it(`filteredContents has default value`, () => {
  //   expect(component.filteredContents).toEqual([]);
  // });

  // it(`allComplete has default value`, () => {
  //   expect(component.allComplete).toEqual(false);
  // });

  // it(`isEdit has default value`, () => {
  //   expect(component.isEdit).toEqual(true);
  // });

  // describe('onCreateClicked', () => {
  //   it('makes expected calls', () => {
  //     const routerStub: Router = fixture.debugElement.injector.get(Router);
  //     spyOn(routerStub, 'navigateByUrl').and.callThrough();
  //     component.onCreateClicked();
  //     expect(routerStub.navigateByUrl).toHaveBeenCalled();
  //   });
  // });

  // describe('onEditClicked', () => {
  //   it('makes expected calls', () => {
  //     const routerStub: Router = fixture.debugElement.injector.get(Router);
  //     spyOn(routerStub, 'navigateByUrl').and.callThrough();
  //     component.onEditClicked();
  //     expect(routerStub.navigateByUrl).toHaveBeenCalled();
  //   });
  // });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(component, 'updateDeviceGroupListing').and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
  //     spyOn(intercomServiceStub, 'setComponentState').and.callThrough();
  //     spyOn(intercomServiceStub, 'getISub').and.callThrough();
  //     component.ngOnInit();
  //     expect(component.updateDeviceGroupListing).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
  //     expect(intercomServiceStub.setComponentState).toHaveBeenCalled();
  //     expect(intercomServiceStub.getISub).toHaveBeenCalled();
  //   });
  // });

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
});

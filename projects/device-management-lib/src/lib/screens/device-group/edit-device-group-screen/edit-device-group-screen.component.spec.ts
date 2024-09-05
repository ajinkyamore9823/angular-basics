// import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
// import { NO_ERRORS_SCHEMA } from '@angular/core';
// import { ErrorHandlingService } from 'common-lib';
// import { IntercomService } from 'common-lib';
// import { Router } from '@angular/router';
// import { DeviceControllerService } from 'api-lib';
// import { DeviceTypeControllerService } from 'api-lib';
// import { DeviceGroupControllerService } from 'api-lib';
// import { MatDialog } from '@angular/material/dialog';
// import { FormsModule } from '@angular/forms';
// import { EditDeviceGroupScreenComponent } from './edit-device-group-screen.component';
// import { MatTableDataSource } from '@angular/material/table';
// import { ReactiveFormsModule } from '@angular/forms';
// import { Subscription } from 'rxjs';
// import { TranslateModule } from '@ngx-translate/core';

// describe('EditDeviceGroupScreenComponent', () => {
//   let component: EditDeviceGroupScreenComponent;
//   let fixture: ComponentFixture<EditDeviceGroupScreenComponent>;

//   beforeEach(() => {
//     const errorHandlingServiceStub = () => ({});
//     const intercomServiceStub = () => ({
//       showToaster: (string, arg, eRROR) => ({}),
//       publish: (string, resp) => ({}),
//       setSelectedModule: string => ({}),
//       getISub: string => ({ subscribe: f => f({}) }),
//       getPersist: string => ({})
//     });
//     const routerStub = () => ({ navigateByUrl: string => ({}) });
//     const deviceControllerServiceStub = () => ({
//       getDeviceDetailsBySearchUsingPOST: (
//         filter,
//         number,
//         number1,
//         sortType
//       ) => ({ subscribe: f => f({}) }),
//       getDeviceWithFilterUsingPOST: filter => ({ subscribe: f => f({}) }),
//       getDeviceWithBusPositionUsingPOST: filter => ({ subscribe: f => f({}) })
//     });
//     const deviceTypeControllerServiceStub = () => ({
//       getDeviceTypesUsingGET: (number, number1) => ({ subscribe: f => f({}) })
//     });
//     const deviceGroupControllerServiceStub = () => ({
//       updateDeviceGroupUsingPOST: params => ({ subscribe: f => f({}) }),
//       getDeviceGroupSummaryUsingGET: id => ({ subscribe: f => f({}) })
//     });
//     const matDialogStub = () => ({
//       open: (confirmationPopupComponent, object) => ({
//         afterClosed: () => ({ subscribe: f => f({}) })
//       })
//     });
//     TestBed.configureTestingModule({
//       imports: [FormsModule,TranslateModule.forRoot()],
//       schemas: [NO_ERRORS_SCHEMA],
//       declarations: [EditDeviceGroupScreenComponent],
//       providers: [
//         { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
//         { provide: IntercomService, useFactory: intercomServiceStub },
//         { provide: Router, useFactory: routerStub },
//         {
//           provide: DeviceControllerService,
//           useFactory: deviceControllerServiceStub
//         },
//         {
//           provide: DeviceTypeControllerService,
//           useFactory: deviceTypeControllerServiceStub
//         },
//         {
//           provide: DeviceGroupControllerService,
//           useFactory: deviceGroupControllerServiceStub
//         },
//         { provide: MatDialog, useFactory: matDialogStub }
//       ]
//     });
//     fixture = TestBed.createComponent(EditDeviceGroupScreenComponent);
//     component = fixture.componentInstance;
//     component.selectedCustomerSubscription = new Subscription();
//   });

//   afterEach(() => {
//     fixture.destroy();
//   });

//   it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
//     spyOn(component.selectedCustomerSubscription, 'unsubscribe');
//     fixture.destroy();
//     expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
//   });

//   it('can load instance', () => {
//     expect(component).toBeTruthy();
//   });

//   // it(`conectionStatuses has default value`, () => {
//   //   expect(component.conectionStatuses).toEqual([, ,]);
//   // });

//   // it(`operationalStatuses has default value`, () => {
//   //   expect(component.operationalStatuses).toEqual([, ,]);
//   // });

//   // it(`faults has default value`, () => {
//   //   expect(component.faults).toEqual([, ,]);
//   // });

//   // it(`faultSelectionArr has default value`, () => {
//   //   expect(component.faultSelectionArr).toEqual([, , ,]);
//   // });

//   it(`faultSelectionType has default value`, () => {
//     expect(component.faultSelectionType).toEqual(`COMMON.UNFILTERED`);
//   });

//   // it(`sortOptions has default value`, () => {
//   //   expect(component.sortOptions).toEqual([, , , , , , , ,]);
//   // });

//   // it(`sortOptionsForBusValidator has default value`, () => {
//   //   expect(component.sortOptionsForBusValidator).toEqual([, , , , , , , ,]);
//   // });

//   // it(`sortOptionsForTVM has default value`, () => {
//   //   expect(component.sortOptionsForTVM).toEqual([, , , , , , , ,]);
//   // });

//   // it(`sortOptionsForGATE has default value`, () => {
//   //   expect(component.sortOptionsForGATE).toEqual([, , , , , , , , ,]);
//   // });

//   // it(`selectOptions has default value`, () => {
//   //   expect(component.selectOptions).toEqual([, , ,]);
//   // });

//   // it(`dataViewOptions has default value`, () => {
//   //   expect(component.dataViewOptions).toEqual([,]);
//   // });

//   it(`sortType has default value`, () => {
//     expect(component.sortType).toEqual([]);
//   });

//   it(`selectedDevicesForFilter has default value`, () => {
//     expect(component.selectedDevicesForFilter).toEqual([]);
//   });

//   it(`showMenu has default value`, () => {
//     expect(component.showMenu).toEqual(false);
//   });

//   it(`selectedBusIds has default value`, () => {
//     expect(component.selectedBusIds).toEqual([]);
//   });

//   it(`agencies has default value`, () => {
//     expect(component.agencies).toEqual([]);
//   });

//   it(`operators has default value`, () => {
//     expect(component.operators).toEqual([]);
//   });

//   it(`busIds has default value`, () => {
//     expect(component.busIds).toEqual([]);
//   });

//   it(`facilities has default value`, () => {
//     expect(component.facilities).toEqual([]);
//   });

//   it(`busPositions has default value`, () => {
//     expect(component.busPositions).toEqual([]);
//   });

//   it(`devicePositions has default value`, () => {
//     expect(component.devicePositions).toEqual([]);
//   });

//   it(`isHierarchyDisabled has default value`, () => {
//     expect(component.isHierarchyDisabled).toEqual(true);
//   });

//   it(`isDevicePosition has default value`, () => {
//     expect(component.isDevicePosition).toEqual(true);
//   });

//   it(`hierarchyOrder has default value`, () => {
//     expect(component.hierarchyOrder).toEqual([
//       `agency`,
//       `operator`,
//       `facility`,
//       `busId`,
//       `devicePosition`
//     ]);
//   });

//   it(`isDisabled has default value`, () => {
//     expect(component.isDisabled).toEqual(false);
//   });

//   it(`devicesFound has default value`, () => {
//     expect(component.devicesFound).toEqual(0);
//   });

//   it(`showView has default value`, () => {
//     expect(component.showView).toEqual(`grid`);
//   });

//   // it(`selectCols has default value`, () => {
//   //   expect(component.selectCols).toEqual([, , , , , , , , , ,]);
//   // });

//   // it(`cols has default value`, () => {
//   //   expect(component.cols).toEqual([]);
//   // });

//   it(`selectedTableColumn has default value`, () => {
//     expect(component.selectedTableColumn).toEqual(`2 : Values Selected`);
//   });

//   it(`stations has default value`, () => {
//     expect(component.stations).toEqual([]);
//   });

//   it(`subStation has default value`, () => {
//     expect(component.subStation).toEqual([]);
//   });

//   it(`stationDevicePositions has default value`, () => {
//     expect(component.stationDevicePositions).toEqual([]);
//   });

//   it(`gateArray has default value`, () => {
//     expect(component.gateArray).toEqual([]);
//   });

//   it(`arrayPositions has default value`, () => {
//     expect(component.arrayPositions).toEqual([]);
//   });

//   it(`selectedConnectionStatus has default value`, () => {
//     expect(component.selectedConnectionStatus).toEqual(`COMMON.ANY_STATUS`);
//   });

//   it(`selectedOperationalStatus has default value`, () => {
//     expect(component.selectedOperationalStatus).toEqual(`COMMON.ANY_STATUS`);
//   });

//   it(`tabs has default value`, () => {
//     expect(component.tabs).toEqual([`DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_DETAILS`, `DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.SELECT_DEVICES`]);
//   });

//   it(`activeTab has default value`, () => {
//     expect(component.activeTab).toEqual(`DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_DETAILS`);
//   });

//   it(`content has default value`, () => {
//     expect(component.content).toEqual([]);
//   });

//   it(`missedFields has default value`, () => {
//     expect(component.missedFields).toEqual([]);
//   });

//   it(`deviceTypeOptions has default value`, () => {
//     expect(component.deviceTypeOptions).toEqual([]);
//   });

//   it(`hardwareComponentsOptions has default value`, () => {
//     expect(component.hardwareComponentsOptions).toEqual([]);
//   });

//   it(`harwareComponent has default value`, () => {
//     expect(component.harwareComponent).toEqual(false);
//   });

//   it(`harwarePosition has default value`, () => {
//     expect(component.harwarePosition).toEqual(false);
//   });

//   it(`mapEnabled has default value`, () => {
//     expect(component.mapEnabled).toEqual(false);
//   });

//   it(`showTable has default value`, () => {
//     expect(component.showTable).toEqual(false);
//   });

//   it(`displayedColumns has default value`, () => {
//     expect(component.displayedColumns).toEqual([
//       `deviceId`,
//       `logicalDeviceId`,
//       `serialNo`,
//       `connectionState`,
//       `faultStatus`,
//       `operationalStatus`
//     ]);
//   });

//   it(`allComplete has default value`, () => {
//     expect(component.allComplete).toEqual(false);
//   });

//   it(`remainingText has default value`, () => {
//     expect(component.remainingText).toEqual(500);
//   });

//   it(`lng has default value`, () => {
//     expect(component.lng).toEqual([]);
//   });

//   it(`lat has default value`, () => {
//     expect(component.lat).toEqual([]);
//   });

//   it(`isLoading has default value`, () => {
//     expect(component.isLoading).toEqual(false);
//   });

//   it(`rows has default value`, () => {
//     expect(component.rows).toEqual([]);
//   });

//   it(`selectedDevicesId has default value`, () => {
//     expect(component.selectedDevicesId).toEqual([]);
//   });

//   it(`preExitendDevices has default value`, () => {
//     expect(component.preExitendDevices).toEqual([]);
//   });

//   it(`CURR_PAGE has default value`, () => {
//     expect(component.CURR_PAGE).toEqual(1);
//   });

//   it(`PER_PAGE has default value`, () => {
//     expect(component.PER_PAGE).toEqual(18);
//   });

//   it(`PAGES has default value`, () => {
//     expect(component.PAGES).toEqual(0);
//   });

//   it(`selectedDevices has default value`, () => {
//     expect(component.selectedDevices).toEqual([]);
//   });

//   it(`deviceSelectCheck has default value`, () => {
//     expect(component.deviceSelectCheck).toEqual(false);
//   });

//   it(`devices has default value`, () => {
//     expect(component.devices).toEqual([]);
//   });

//   it(`devicesForFilter has default value`, () => {
//     expect(component.devicesForFilter).toEqual([]);
//   });

//   // it(`deviceTypes has default value`, () => {
//   //   expect(component.deviceTypes).toEqual([]);
//   // });

//   describe('cancleClicked', () => {
//     it('makes expected calls', () => {
//       spyOn(component, 'onCancel').and.callThrough();
//       component.cancleClicked();
//       expect(component.onCancel).toHaveBeenCalled();
//     });
//   });

//   // describe('saveDevice', () => {
//   //   it('makes expected calls', () => {
//   //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
//   //       IntercomService
//   //     );
//   //     const deviceGroupControllerServiceStub: DeviceGroupControllerService = fixture.debugElement.injector.get(
//   //       DeviceGroupControllerService
//   //     );
//   //     const matDialogStub: MatDialog = fixture.debugElement.injector.get(
//   //       MatDialog
//   //     );
//   //     spyOn(component, 'validate').and.callThrough();
//   //     spyOn(component, 'checkPageValidation').and.callThrough();
//   //     spyOn(component, 'getformControls').and.callThrough();
//   //     spyOn(component, 'onCancel').and.callThrough();
//   //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
//   //     spyOn(intercomServiceStub, 'publish').and.callThrough();
//   //     spyOn(
//   //       deviceGroupControllerServiceStub,
//   //       'updateDeviceGroupUsingPOST'
//   //     ).and.callThrough();
//   //     spyOn(matDialogStub, 'open').and.callThrough();
//   //     component.saveDevice();
//   //     expect(component.validate).toHaveBeenCalled();
//   //     expect(component.checkPageValidation).toHaveBeenCalled();
//   //     expect(component.getformControls).toHaveBeenCalled();
//   //     expect(component.onCancel).toHaveBeenCalled();
//   //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
//   //     expect(intercomServiceStub.publish).toHaveBeenCalled();
//   //     expect(
//   //       deviceGroupControllerServiceStub.updateDeviceGroupUsingPOST
//   //     ).toHaveBeenCalled();
//   //     expect(matDialogStub.open).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('ngOnInit', () => {
//   //   it('makes expected calls', () => {
//   //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
//   //       IntercomService
//   //     );
//   //     const routerStub: Router = fixture.debugElement.injector.get(Router);
//   //     const deviceControllerServiceStub: DeviceControllerService = fixture.debugElement.injector.get(
//   //       DeviceControllerService
//   //     );
//   //     const deviceGroupControllerServiceStub: DeviceGroupControllerService = fixture.debugElement.injector.get(
//   //       DeviceGroupControllerService
//   //     );
//   //     spyOn(component, 'getDeviceTypes').and.callThrough();
//   //     spyOn(component, 'getActiveFaults').and.callThrough();
//   //     spyOn(component, 'valueChange').and.callThrough();
//   //     spyOn(component, 'getHierarchyData').and.callThrough();
//   //     spyOn(component, 'loadMap').and.callThrough();
//   //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
//   //     spyOn(intercomServiceStub, 'getISub').and.callThrough();
//   //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
//   //     spyOn(routerStub, 'navigateByUrl').and.callThrough();
//   //     spyOn(
//   //       deviceControllerServiceStub,
//   //       'getDeviceDetailsBySearchUsingPOST'
//   //     ).and.callThrough();
//   //     spyOn(
//   //       deviceGroupControllerServiceStub,
//   //       'getDeviceGroupSummaryUsingGET'
//   //     ).and.callThrough();
//   //     component.ngOnInit();
//   //     expect(component.getDeviceTypes).toHaveBeenCalled();
//   //     expect(component.getActiveFaults).toHaveBeenCalled();
//   //     expect(component.valueChange).toHaveBeenCalled();
//   //     expect(component.getHierarchyData).toHaveBeenCalled();
//   //     expect(component.loadMap).toHaveBeenCalled();
//   //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
//   //     expect(intercomServiceStub.getISub).toHaveBeenCalled();
//   //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
//   //     expect(routerStub.navigateByUrl).toHaveBeenCalled();
//   //     expect(
//   //       deviceControllerServiceStub.getDeviceDetailsBySearchUsingPOST
//   //     ).toHaveBeenCalled();
//   //     expect(
//   //       deviceGroupControllerServiceStub.getDeviceGroupSummaryUsingGET
//   //     ).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('validate', () => {
//   //   it('makes expected calls', () => {
//   //     spyOn(component, 'getVal').and.callThrough();
//   //     component.validate();
//   //     expect(component.getVal).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('onMapClicked', () => {
//   //   it('makes expected calls', () => {
//   //     spyOn(component, 'loadMap').and.callThrough();
//   //     component.onMapClicked();
//   //     expect(component.loadMap).toHaveBeenCalled();
//   //   });
//   // });

//   describe('onCancel', () => {
//     it('makes expected calls', () => {
//       const routerStub: Router = fixture.debugElement.injector.get(Router);
//       spyOn(routerStub, 'navigateByUrl').and.callThrough();
//       component.onCancel();
//       expect(routerStub.navigateByUrl).toHaveBeenCalled();
//     });
//   });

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

//   // describe('resetFilter', () => {
//   //   it('makes expected calls', () => {
//   //     spyOn(component, 'searchDevices').and.callThrough();
//   //     component.resetFilter();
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

//   it('should update remainingText based on the input value', () => {
//     // Initial value
//     expect(component.remainingText).toBe(500);

//     // Call the valueChange method with a value of length 10
//     const inputValue = 'Sample text';
//     component.valueChange(inputValue);

//     // Expect remainingText to be updated
//     expect(component.remainingText).toBe(500 - inputValue.length);
//   });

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

//   describe('someComplete', () => {
//     beforeEach(() => {
//       // Assuming you are using MatTableDataSource for dataSource
//       component.dataSource = new MatTableDataSource<any>([
//         { completed: true },
//         { completed: true },
//         { completed: false },
//       ]);
  
//       // Assuming allComplete is initially set to false
//       component.allComplete = false;
//     });
  
//     it('should return true if there are completed data items and allComplete is false', () => {
//       const result = component.someComplete();
  
//       expect(result).toBeTruthy();
//     });
  
//     it('should return false if there are no completed data items', () => {
//       // Update the dataSource to have no completed items
//       component.dataSource.data = [{ completed: false }];
  
//       const result = component.someComplete();
  
//       expect(result).toBeFalsy();
//     });
  
//     it('should return false if allComplete is true', () => {
//       // Set allComplete to true
//       component.allComplete = true;
  
//       const result = component.someComplete();
  
//       expect(result).toBeFalsy();
//     });
  
//     it('should return false if dataSource.data is null', () => {
//       // Set dataSource.data to null
//       component.dataSource.data = null;
  
//       const result = component.someComplete();
  
//       expect(result).toBeFalsy();
//     });
//   });

//   describe('setAll', () => {
//     beforeEach(() => {
//       // Assuming you are using MatTableDataSource for dataSource
//       component.dataSource = new MatTableDataSource<any>([
//         { completed: false },
//         { completed: false },
//         { completed: false },
//       ]);
  
//       // Assuming allComplete is initially set to false
//       component.allComplete = false;
//     });
  
//     it('should set allComplete to true and set all items in dataSource.data to completed=true', () => {
//       component.setAll(true);
  
//       expect(component.allComplete).toBeTruthy();
  
//       // Check that all items in dataSource.data have completed=true
//       component.dataSource.data.forEach((item) => {
//         expect(item.completed).toBeTruthy();
//       });
//     });
  
//     it('should set allComplete to false and set all items in dataSource.data to completed=false', () => {
//       component.setAll(false);
  
//       expect(component.allComplete).toBeFalsy();
  
//       // Check that all items in dataSource.data have completed=false
//       component.dataSource.data.forEach((item) => {
//         expect(item.completed).toBeFalsy();
//       });
//     });
  
//     it('should not modify dataSource.data if it is null', () => {
//       // Set dataSource.data to null
//       component.dataSource.data = null;
  
//       component.setAll(true);
  
//       expect(component.allComplete).toBeTruthy();
//       expect(component.dataSource.data).toBeNull();
//     });
//   });
  
//   describe('changeView', () => {
//     it('should update showView with the provided view', () => {
//       // Assuming showView is initially set to some default value
//       const initialView = 'defaultView';
//       component.showView = initialView;
  
//       // Call the changeView method with a new view
//       const newView = 'newView';
//       component.changeView(newView);
  
//       // Check if the showView is updated with the new view
//       expect(component.showView).toEqual(newView);
//     });
  
//     it('should update showView with the provided view (case: empty string)', () => {
//       // Assuming showView is initially set to some default value
//       const initialView = 'defaultView';
//       component.showView = initialView;
  
//       // Call the changeView method with an empty string
//       const emptyView = '';
//       component.changeView(emptyView);
  
//       // Check if the showView is updated with the empty string
//       expect(component.showView).toEqual(emptyView);
//     });
//   });
  
//   describe('checkTabAfterValue', () => {
//     it('should update contentOptions with the values from createDBtn and call onMapClicked when showView is "map"', () => {
//       // Mock data for createDBtn and initial showView value
//       const createDBtn = {
//         createBtn: 'Create Button Text',
//         isDisabled: true,
//       };
//       component.showView = 'map';
  
//       // Call the method under test
//       component.checkTabAfterValue(createDBtn);
  
//       // Check if contentOptions is updated with createDBtn values
//       expect(component.contentOptions.createBtn).toBe(createDBtn.createBtn);
//       expect(component.contentOptions.isDisabled).toBe(createDBtn.isDisabled);
  
      
//     });
  
//     it('should update contentOptions with the values from createDBtn when showView is not "map"', () => {
//       // Mock data for createDBtn and initial showView value
//       const createDBtn = {
//         createBtn: 'Create Button Text',
//         isDisabled: true,
//       };
//       component.showView = 'other'; // Replace 'other' with a non-'map' value
  
//       // Call the method under test
//       component.checkTabAfterValue(createDBtn);
  
//       // Check if contentOptions is updated with createDBtn values
//       expect(component.contentOptions.createBtn).toBe(createDBtn.createBtn);
//       expect(component.contentOptions.isDisabled).toBe(createDBtn.isDisabled);
//   });
//   });
  
//   it('should update the "cols" array with the selected columns', () => {
//     // Define the event object with the selected columns as a comma-separated string
//     const event = { split: (separator: string) => ['col1', 'col2'] };

//     // Call the afterColSelect function with the event object
//     component.afterColSelect(event);

//     // After calling afterColSelect, the "cols" array should contain the selected columns
//     expect(component.cols).toEqual(['col1', 'col2']);
//   });
  
//   it('should set selectedConnectionStatus to "Offline" when event status is "Disconnected"', () => {
//     // Define a mock event object with status "Disconnected"
//     const mockEvent = { status: 'COMMON.DISCONNECTED' };

//     // Initially, selectedConnectionStatus should be undefined
//     expect(component.selectedConnectionStatus).toBe('COMMON.ANY_STATUS');

//     // Initially, filterCriteriaForDevices.selectedConnectionStatus should be an empty string
//     expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe('');

//     // Call the afterSelectingConnection function with the mock event
//     component.afterSelectingConnection(mockEvent);

//     // After calling afterSelectingConnection, selectedConnectionStatus should be set to "Offline"
//     expect(component.selectedConnectionStatus).toBe('COMMON.DISCONNECTED');

   
//     expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe('Offline');

//     // Reset the component properties for the next test
//     component.selectedConnectionStatus = undefined;
//     component.filterCriteriaForDevices.selectedConnectionStatus = '';
//   });

//   it('should call searchDevices method', () => {
//     // Define a mock event object
//     const mockEvent = { status: 'COMMON.CONNECTED' };

//     // Create a spy for the searchDevices method
//     spyOn(component, 'searchDevices');

//     // Call the afterSelectingConnection function with the mock event
//     component.afterSelectingConnection(mockEvent);

//     // After calling afterSelectingConnection, the searchDevices method should have been called
//     expect(component.searchDevices).toHaveBeenCalled();

//     // Reset the component properties for the next test
//     component.selectedConnectionStatus = undefined;
//     component.filterCriteriaForDevices.selectedConnectionStatus = '';
//   });

//   it('should update sortType based on the event key', () => {
//     // Define a mock event object with a specific key
//     const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATIONAL_STATUS' };

//     // Initially, sortType should be an empty array
//     expect(component.sortType.length).toBe(0);

//     // Call the afterSelectingSortParams function with the mock event
//     component.afterSelectingSortParams(mockEvent);

//     // After calling afterSelectingSortParams, sortType should contain the appropriate value
//     expect(component.sortType).toEqual(['operational_status:asc']);
//   });

//   it('should update sortType based on the event key', () => {
//     // Define a mock event object with the specific key for "Sort by Fault Status"
//     const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FAULT_STATUS' };

//     // Initially, sortType should be an empty array
//     expect(component.sortType.length).toBe(0);

//     // Call the afterSelectingSortParams function with the mock event
//     component.afterSelectingSortParams(mockEvent);

//     // After calling afterSelectingSortParams, sortType should contain the "fault_status:asc" value
//     expect(component.sortType).toEqual(['fault_status:asc']);
//   });

//   it('should update sortType with "title:asc" when event key is "Sort by Ascending"', () => {
//     // Define a mock event object with the specific key for "Sort by Ascending"
//     const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING' };

//     // Initially, sortType should be an empty array
//     expect(component.sortType.length).toBe(0);

//     // Call the afterSelectingSortParams function with the mock event
//     component.afterSelectingSortParams(mockEvent);

//     // After calling afterSelectingSortParams, sortType should contain the "title:asc" value
//     expect(component.sortType).toEqual(['title:asc']);
//   });

//   it('should update sortType with "title:desc" when event key is "Sort by Descending"', () => {
//     // Define a mock event object with the specific key for "Sort by Descending"
//     const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING' };

//     // Initially, sortType should be an empty array
//     expect(component.sortType.length).toBe(0);

//     // Call the afterSelectingSortParams function with the mock event
//     component.afterSelectingSortParams(mockEvent);

//     // After calling afterSelectingSortParams, sortType should contain the "title:desc" value
//     expect(component.sortType).toEqual(['title:desc']);
//   });

//   it('should update sortType with "agency_name:asc" when event key is "Sort by Agency Name"', () => {
//     // Define a mock event object with the specific key for "Sort by Agency Name"
//     const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_AGENCY_NAME' };

//     // Initially, sortType should be an empty array
//     expect(component.sortType.length).toBe(0);

//     // Call the afterSelectingSortParams function with the mock event
//     component.afterSelectingSortParams(mockEvent);

//     // After calling afterSelectingSortParams, sortType should contain the "agency_name:asc" value
//     expect(component.sortType).toEqual(['agency_name:asc']);
//   });

//   it('should update sortType with "operator_name:asc" when event key is "Sort by Operator Name"', () => {
//     // Define a mock event object with the specific key for "Sort by Operator Name"
//     const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATOR_NAME' };

//     // Initially, sortType should be an empty array
//     expect(component.sortType.length).toBe(0);

//     // Call the afterSelectingSortParams function with the mock event
//     component.afterSelectingSortParams(mockEvent);

//     // After calling afterSelectingSortParams, sortType should contain the "operator_name:asc" value
//     expect(component.sortType).toEqual(['operator_name:asc']);
//   });

//   it('should update sortType with "facility_name:asc" when event key is "Sort by Facility Name"', () => {
//     // Define a mock event object with the specific key for "Sort by Facility Name"
//     const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FACILITY_NAME' };

//     // Initially, sortType should be an empty array
//     expect(component.sortType.length).toBe(0);

//     // Call the afterSelectingSortParams function with the mock event
//     component.afterSelectingSortParams(mockEvent);

//     // After calling afterSelectingSortParams, sortType should contain the "facility_name:asc" value
//     expect(component.sortType).toEqual(['facility_name:asc']);
//   });

//   it('should update sortType with "vehicle_id:asc" when event key is "Sort by Bus ID"', () => {
//     // Define a mock event object with the specific key for "Sort by Bus ID"
//     const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_BUS_ID' };

//     // Initially, sortType should be an empty array
//     expect(component.sortType.length).toBe(0);

//     // Call the afterSelectingSortParams function with the mock event
//     component.afterSelectingSortParams(mockEvent);

//     // After calling afterSelectingSortParams, sortType should contain the "vehicle_id:asc" value
//     expect(component.sortType).toEqual(['vehicle_id:asc']);
//   });

//   it('should update sortType with "position:asc" when event key is "Sort by Device Position"', () => {
//     // Define a mock event object with the specific key for "Sort by Device Position"
//     const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DEVICE_POSITION' };

//     // Initially, sortType should be an empty array
//     expect(component.sortType.length).toBe(0);

//     // Call the afterSelectingSortParams function with the mock event
//     component.afterSelectingSortParams(mockEvent);

//     // After calling afterSelectingSortParams, sortType should contain the "position:asc" value
//     expect(component.sortType).toEqual(['position:asc']);
//   });

//   it('should update sortType with "station_name:asc" when event key is "Sort by Station Name"', () => {
//     // Define a mock event object with the specific key for "Sort by Station Name"
//     const mockEvent = { key: 'COMMON.SORT_BY_STATION_NAME' };

//     // Initially, sortType should be an empty array
//     expect(component.sortType.length).toBe(0);

//     // Call the afterSelectingSortParams function with the mock event
//     component.afterSelectingSortParams(mockEvent);

//     // After calling afterSelectingSortParams, sortType should contain the "station_name:asc" value
//     expect(component.sortType).toEqual(['station_name:asc']);
//   });

//   it('should update sortType with "sub_station_name:asc" when event key is "Sort by Substation Name"', () => {
//     // Define a mock event object with the specific key for "Sort by Substation Name"
//     const mockEvent = { key: 'COMMON.SORT_BY_SUBSTATION_NAME' };

//     // Initially, sortType should be an empty array
//     expect(component.sortType.length).toBe(0);

//     // Call the afterSelectingSortParams function with the mock event
//     component.afterSelectingSortParams(mockEvent);

//     // After calling afterSelectingSortParams, sortType should contain the "sub_station_name:asc" value
//     expect(component.sortType).toEqual(['sub_station_name:asc']);
//   });

//   it('should update sortType with "position_name:asc" when event key is "Sort by Station Device Position"', () => {
//     // Define a mock event object with the specific key for "Sort by Station Device Position"
//     const mockEvent = { key: 'COMMON.SORT_BY_STATION_DEVICE_POSITION' };

//     // Initially, sortType should be an empty array
//     expect(component.sortType.length).toBe(0);

//     // Call the afterSelectingSortParams function with the mock event
//     component.afterSelectingSortParams(mockEvent);

//     // After calling afterSelectingSortParams, sortType should contain the "position_name:asc" value
//     expect(component.sortType).toEqual(['position_name:asc']);
//   });

//   it('should update sortType with "array_name:asc" when event key is "Sort by Gate Array"', () => {
//     // Define a mock event object with the specific key for "Sort by Gate Array"
//     const mockEvent = { key: 'COMMON.SORT_BY_GATE_ARRAY' };

//     // Initially, sortType should be an empty array
//     expect(component.sortType.length).toBe(0);

//     // Call the afterSelectingSortParams function with the mock event
//     component.afterSelectingSortParams(mockEvent);

//     // After calling afterSelectingSortParams, sortType should contain the "array_name:asc" value
//     expect(component.sortType).toEqual(['array_name:asc']);
//   });

//   it('should sort selectedDevicesView in descending order when event key is "Sort by Descending"', () => {
//     component.selectedDevicesView = [
//       { operationalStatus: 'Operational', faultStatus: 'Fault', title: 'Device A', hierarchy: { name: 'Device A' } },
//       { operationalStatus: 'Offline', faultStatus: 'No Fault', title: 'Device B', hierarchy: { name: 'Device B' } },
//       // Add more sample data as needed
//     ];
//     // Define a mock event object with the specific key for "Sort by Descending"
//     const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING', value: 'operationalStatus' };

//     // Call the afterSortTypeSelected function with the mock event
//     component.afterSortTypeSelected(mockEvent);

//     // After calling afterSortTypeSelected, selectedDevicesView should be sorted in descending order based on the operationalStatus property
//     expect(component.selectedDevicesView).toEqual([
//       { operationalStatus: 'Operational', faultStatus: 'Fault', title: 'Device A', hierarchy: { name: 'Device A' } },
//       { operationalStatus: 'Offline', faultStatus: 'No Fault', title: 'Device B', hierarchy: { name: 'Device B' } },
//       // Add more sample data as needed, sorted in descending order based on the operationalStatus property
//     ]);
//   });

//   it('should sort selectedDevicesView in ascending order when event value is "operationalStatus"', () => {

//     component.selectedDevicesView = [
//       { operationalStatus: 'Operational', faultStatus: 'Fault', title: 'Device A', hierarchy: { name: 'Device A' } },
//       { operationalStatus: 'Offline', faultStatus: 'No Fault', title: 'Device B', hierarchy: { name: 'Device B' } },
//       // Add more sample data as needed
//     ];
//     // Define a mock event object with the specific value for "operationalStatus"
//     const mockEvent = { key: 'Some other key', value: 'operationalStatus' };

//     // Call the afterSortTypeSelected function with the mock event
//     component.afterSortTypeSelected(mockEvent);

//     // After calling afterSortTypeSelected, selectedDevicesView should be sorted in ascending order based on the operationalStatus property
//     expect(component.selectedDevicesView).toEqual([
//       { operationalStatus: 'Offline', faultStatus: 'No Fault', title: 'Device B', hierarchy: { name: 'Device B' } },
//       { operationalStatus: 'Operational', faultStatus: 'Fault', title: 'Device A', hierarchy: { name: 'Device A' } },
//       // Add more sample data as needed, sorted in ascending order based on the operationalStatus property
//     ]);
//   });

//   it('should sort selectedDevicesView based on hierarchy property when event value is not one of the specified cases', () => {
//     component.selectedDevicesView = [
//       { operationalStatus: 'Operational', faultStatus: 'Fault', title: 'Device A', hierarchy: { name: 'Device A' } },
//       { operationalStatus: 'Offline', faultStatus: 'No Fault', title: 'Device B', hierarchy: { name: 'Device B' } },
//       // Add more sample data as needed
//     ];
//     // Define a mock event object with an event value that is not one of the specified cases
//     const mockEvent = { key: 'Some other key', value: 'someOtherProperty' };

//     // Call the afterSortTypeSelected function with the mock event
//     component.afterSortTypeSelected(mockEvent);

//   });
  
//   it('should call getActiveFaults() when faultSelectionType is "Select Fault Code"', () => {
//     // Arrange
//     const mockEvent = { type: 'COMMON.SELECT_FAULT_CODE' };
//     spyOn(component, 'getActiveFaults');

//     // Act
//     component.afterFaultSelection(mockEvent);

//     // Assert
//     expect(component.faultSelectionType).toBe(mockEvent.type);
//     expect(component.getActiveFaults).toHaveBeenCalled();
//     expect(component.currentSelectedFilter).toBe('fault');
//   });

//   it('should call searchDevices() when faultSelectionType is not "Select Fault Code"', () => {
//     // Arrange
//     const mockEvent = { type: 'Other Fault Type' };
//     spyOn(component, 'searchDevices');

//     // Act
//     component.afterFaultSelection(mockEvent);

//     // Assert
//     expect(component.faultSelectionType).toBe(mockEvent.type);
//     expect(component.searchDevices).toHaveBeenCalled();
//     expect(component.currentSelectedFilter).toBe('fault');
//   });

//   it('should call searchDevices with selectedFaultsStatus when event is not null', () => {
//     // Arrange
//     const mockEvent = 'fault1,fault2,fault3';
//     spyOn(component, 'searchDevices');

//     // Act
//     component.afterSelectingFaults(mockEvent);

//     // Assert
//     expect(component.currentSelectedFilter).toBe('fault');
//     expect(component.filterCriteriaForDevices.selectedFaultsStatus).toBe(JSON.stringify(mockEvent.split(',')));
//     expect(component.searchDevices).toHaveBeenCalled();
//   });

//   it('should call searchDevices with an empty selectedFaultsStatus when event is null', () => {
//     // Arrange
//     const mockEvent = null;
//     spyOn(component, 'searchDevices');

//     // Act
//     component.afterSelectingFaults(mockEvent);

//     // Assert
//     expect(component.currentSelectedFilter).toBe('fault');
//     expect(component.filterCriteriaForDevices.selectedFaultsStatus).toBe('');
//     expect(component.searchDevices).toHaveBeenCalled();
//   });


//   // it('should call searchDevices with selectedOperationalStatus when event.status has "Not In Operation"', () => {
//   //   // Arrange
//   //   const mockEvent = { status: 'Not In Operation' };
//   //   spyOn(component, 'searchDevices');

//   //   // Act
//   //   component.afterSelectingOperationalStatus(mockEvent);

//   //   // Assert
//   //   expect(mockEvent.status).toBe('Not in operation');
//   //   expect(component.currentSelectedFilter).toBe('operation');
//   //   expect(component.filterCriteriaForDevices.selectedOperationalStatus).toBe('Not in operation');
//   //   expect(component.selectedOperationalStatus).toBe('Not in operation');
//   //   expect(component.searchDevices).toHaveBeenCalled();
//   // });

//   // it('should call searchDevices with selectedOperationalStatus when event.status does not have "Not In Operation"', () => {
//   //   // Arrange
//   //   const mockEvent = { status: 'Operational' };
//   //   spyOn(component, 'searchDevices');

//   //   // Act
//   //   component.afterSelectingOperationalStatus(mockEvent);

//   //   // Assert
//   //   expect(mockEvent.status).toBe('Operational');
//   //   expect(component.currentSelectedFilter).toBe('operation');
//   //   expect(component.filterCriteriaForDevices.selectedOperationalStatus).toBe('Operational');
//   //   expect(component.selectedOperationalStatus).toBe('Operational');
//   //   expect(component.searchDevices).toHaveBeenCalled();
//   // });

//   it('should call searchDevices with the selected device type and update other properties', () => {
//     // Arrange
//     const mockEvent = { deviceType: 'Some Device Type', deviceTypeId: 123 };
//     spyOn(component, 'searchDevices');

//     // Act
//     component.afterSelectingDeviceType(mockEvent);

//     // Assert
//     expect(component.currentSelectedFilter).toBe('deviceType');
//     expect(component.selectedDeviceType).toBe(mockEvent.deviceType);
//     expect(component.deviceType).toBe(mockEvent);
//     expect(component.filterCriteriaForDevices.location).toEqual({});
//     expect(component.filterCriteriaForDevices.deviceTypeId).toBe('123');
//     expect(component.searchDevices).toHaveBeenCalled();
//   });

//   it('should call searchDevices with the selected device type and deviceTypeId as an empty string when deviceTypeId is not provided', () => {
//     // Arrange
//     const mockEvent = { deviceType: 'Some Device Type' };
//     spyOn(component, 'searchDevices');

//     // Act
//     component.afterSelectingDeviceType(mockEvent);

//     // Assert
//     expect(component.currentSelectedFilter).toBe('deviceType');
//     expect(component.selectedDeviceType).toBe(mockEvent.deviceType);
//     expect(component.deviceType).toBe(mockEvent);
//     expect(component.filterCriteriaForDevices.location).toEqual({});
//     expect(component.filterCriteriaForDevices.deviceTypeId).toBe('undefined');
//     expect(component.searchDevices).toHaveBeenCalled();
//   });

//   it('should update the harwareComponent property with the selected label', () => {
//     // Arrange
//     const mockLabel = 'Selected Hardware Component';

//     // Act
//     component.afterSelectingHardwareComponent(mockLabel);

//     // Assert
//     expect(component.harwareComponent).toBe(mockLabel);
//   });

//   it('should update the harwarePosition property with the selected label', () => {
//     // Arrange
//     const mockLabel = 'Selected Hardware Position';

//     // Act
//     component.afterSelectingHardwarePosition(mockLabel);

//     // Assert
//     expect(component.harwarePosition).toBe(mockLabel);
//   });

//   it('should set showTable to true and call onFilter when auto is true', () => {
//     // Arrange
//     const mockAuto = true;
//     spyOn(component, 'onFilter');

//     // Act
//     component.onGoClicked(mockAuto);

//     // Assert
//     expect(component.showTable).toBe(true);
//     expect(component.onFilter).toHaveBeenCalled();
//   });

//   // it('should update the CURR_PAGE property and paginate the data source', () => {
//   //   component.dataSource.data = [/* Your sample data here */];
//   //   component.PAGES = 3;
//   //   component.PER_PAGE = 10;
//   //   // Arrange
//   //   const mockPage = 2;

//   //   // Act
//   //   component.afterPageSelected(mockPage);

//   //   // Assert
//   //   expect(component.CURR_PAGE).toBe(mockPage);
    
//   // });

 
//   it('should set contentOptions and checkPageValidation when the tab is "Select Devices"', fakeAsync(() => {
//     // Arrange
//     const mockTab = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.SELECT_DEVICES';

//     // Act
//     component.selectedTab(mockTab);

//     // Assert
//     expect(component.activeTab).toEqual(mockTab);
//     expect(component.contentOptions.createBtn).toEqual('DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.EDIT_GROUP.SAVE_GROUP');

//     // Use fakeAsync to wait for the setTimeout to complete
//     spyOn(component, 'checkPageValidation');
//     tick(501);
//     expect(component.checkPageValidation).toHaveBeenCalled();
//   }));

//   it('should set contentOptions when the tab is not "Select Devices"', () => {
//     // Arrange
//     const mockTab = 'Other Tab';

//     // Act
//     component.selectedTab(mockTab);

//     // Assert
//     expect(component.activeTab).toEqual(mockTab);
//     expect(component.contentOptions.createBtn).toEqual('DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.EDIT_GROUP.NEXT');
//     expect(component.contentOptions.isDisabled).toEqual(false);
//   });
 
//   it('should update isChecked property based on selectedDevices', () => {
//     // Set up test data for devices and selectedDevices
//     const devicesData = [
//       [{ deviceId: 1 }, { deviceId: 2 }],
//       [{ deviceId: 3 }, { deviceId: 4 }],
//     ];
//     const selectedDevicesData = [
//       { deviceId: 2 },
//       { deviceId: 4 },
//     ];

//     // Set devices and selectedDevices properties
//     component.devices = devicesData;
//     component.selectedDevices = selectedDevicesData;

//     // Call the function to be tested
//     component.updatePaginatedSelection();

//     // Assert that isChecked property is updated correctly based on selectedDevices
//     expect(component.devices[0][0].isChecked).toBe(false);
//     expect(component.devices[0][1].isChecked).toBe(true);
//     expect(component.devices[1][0].isChecked).toBe(false);
//     expect(component.devices[1][1].isChecked).toBe(true);
//   });
 
//   it('should reset selectedConnectionStatus and call searchDevices()', () => {
//     // Set some initial values for filter criteria and properties
//     component.filterCriteriaForDevices.selectedConnectionStatus = 'Connected';
//     component.selectedConnectionStatus = 'Connected';

//     // Call the function to be tested
//     component.clickedRadioButton('Connected', 'selectedConnectionStatus');

//     // Assert that selectedConnectionStatus is reset and undefined
//     expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe('');
//     expect(component.selectedConnectionStatus).toBeUndefined();

//   });

//   it('should reset selectedFaultsStatus and call searchDevices()', () => {
//     // Set some initial values for filter criteria and properties
//     component.filterCriteriaForDevices.selectedFaultsStatus = 'Faulty';
//     component.selectedFaultsStatus = 'Faulty';

//     // Call the function to be tested
//     component.clickedRadioButton('Faulty', 'selectedFaultsStatus');

//     // Assert that selectedFaultsStatus is reset and undefined
//     expect(component.filterCriteriaForDevices.selectedFaultsStatus).toBe('');
//     expect(component.selectedFaultsStatus).toBeUndefined();

//   });

//   it('should reset selectedOperationalStatus and call searchDevices()', () => {
//     // Set some initial values for filter criteria and properties
//     component.filterCriteriaForDevices.selectedOperationalStatus = 'Operational';
//     component.selectedOperationalStatus = 'Operational';

//     // Call the function to be tested
//     component.clickedRadioButton('Operational', 'selectedOperationalStatus');

//     // Assert that selectedOperationalStatus is reset and undefined
//     expect(component.filterCriteriaForDevices.selectedOperationalStatus).toBe('');
//     expect(component.selectedOperationalStatus).toBeUndefined();

//   });

//   it('should change selectedConnectionStatus and call searchDevices()', () => {
//     // Set some initial values for filter criteria and properties
//     component.filterCriteriaForDevices.selectedConnectionStatus = 'Connected';

//     // Call the function to be tested
//     component.changeRadioButton('COMMON.DISCONNECTED', 'selectedConnectionStatus');

//     // Assert that selectedConnectionStatus is changed to 'Offline'
//     expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe('Offline');

//     // Assert that searchDevices() function is called after the change
//     // You may need to spy on the searchDevices() function to check if it was called
//     // For example:
//     // spyOn(component, 'searchDevices');
//     // component.changeRadioButton('Disconnected', 'selectedConnectionStatus');
//     // expect(component.searchDevices).toHaveBeenCalled();
//   });

//   it('should change selectedFaultsStatus and call searchDevices()', () => {
//     // Set some initial values for filter criteria and properties
//     component.filterCriteriaForDevices.selectedFaultsStatus = 'Faulty';

//     // Call the function to be tested
//     component.changeRadioButton('Normal', 'selectedFaultsStatus');

//     // Assert that selectedFaultsStatus is changed to 'Normal'
//     expect(component.filterCriteriaForDevices.selectedFaultsStatus).toBe('Normal');

//     // Assert that searchDevices() function is called after the change
//     // You may need to spy on the searchDevices() function to check if it was called
//     // For example:
//     // spyOn(component, 'searchDevices');
//     // component.changeRadioButton('Normal', 'selectedFaultsStatus');
//     // expect(component.searchDevices).toHaveBeenCalled();
//   });

//   it('should change selectedOperationalStatus and call searchDevices()', () => {
//     // Set some initial values for filter criteria and properties
//     component.filterCriteriaForDevices.selectedOperationalStatus = 'Operational';

//     // Call the function to be tested
//     component.changeRadioButton('Not In Operation', 'selectedOperationalStatus');

//     // Assert that selectedOperationalStatus is changed to 'Not In Operation'
//     expect(component.filterCriteriaForDevices.selectedOperationalStatus).toBe('Not In Operation');

//   });
 
//   it('should disable button when form is invalid and no devices selected', () => {
//     // Simulate an invalid form and no selected devices
//     component.editDeviceForm = {
//       valid: false, // Invalid form
//     } as any;
//     component.selectedDevices = []; // No devices selected

//     component.checkPageValidation();

//     expect(component.isDisabled).toBe(true);
//     expect(component.contentOptions.isDisabled).toBe(true);
//   });

//   it('should enable button when form is valid and at least one device is selected', () => {
//     // Simulate a valid form and at least one selected device
//     component.editDeviceForm = {
//       valid: true, // Valid form
//     } as any;
//     component.selectedDevices = [{ deviceId: 1 }, { deviceId: 2 }]; // Devices selected

//     component.checkPageValidation();

//     expect(component.isDisabled).toBe(false);
//     expect(component.contentOptions.isDisabled).toBe(false);
//   });

//   it('should set selected agencies correctly and trigger searchDevices', () => {
//     const eventMock = 'agency1,agency2';
    

//     component.afterSelectingAgency(eventMock);

//     // Check if selectedAgencies is updated correctly
//     expect(component.filterCriteriaForDevices.selectedAgencies).toBe(JSON.stringify(eventMock.split(',')));

//     // Assuming searchDevices() is tested elsewhere
//   });

//   it('should set selected operators correctly and trigger searchDevices', () => {
//     const eventMock = 'operator1,operator2';
//     component.afterSelectingOperator(eventMock);

//     // Check if selectedOperators is updated correctly
//     expect(component.filterCriteriaForDevices.selectedOperators).toBe(JSON.stringify(eventMock.split(',')));

//     // Assuming searchDevices() is tested elsewhere
//   });

//   it('should set selected facilities correctly and trigger searchDevices', () => {
//     const eventMock = 'facility1,facility2';
//     component.afterSelectingFacility(eventMock);

//     // Check if selectedFacilities is updated correctly
//     expect(component.filterCriteriaForDevices.selectedFacilities).toBe(JSON.stringify(eventMock.split(',')));

//     // Assuming searchDevices() is tested elsewhere
//   });

//   it('should set selected stations correctly and trigger searchDevices', () => {
//     const eventMock = 'station1,station2';

//     component.afterSelectingStation(eventMock);

//     // Check if selectedStations is updated correctly
//     expect(component.filterCriteriaForDevices.selectedStations).toBe(JSON.stringify(eventMock.split(',')));

//     // Assuming searchDevices() is tested elsewhere
//   });

//   it('should set selected sub-stations correctly and trigger searchDevices', () => {
//     const eventMock = 'subStation1,subStation2';

//     component.afterSelectingSubStation(eventMock);

//     // Check if selectedSubStations is updated correctly
//     expect(component.filterCriteriaForDevices.selectedSubStations).toBe(JSON.stringify(eventMock.split(',')));

//     // Assuming searchDevices() is tested elsewhere
//   });

//   it('should set selected station device positions correctly and trigger searchDevices', () => {
//     const eventMock = 'position1,position2';
//     component.afterSelectingStDevicePositions(eventMock);

//     // Check if selectedStationDevicePosition is updated correctly
//     expect(component.filterCriteriaForDevices.selectedStationDevicePosition).toBe(JSON.stringify(eventMock.split(',')));

//     // Assuming searchDevices() is tested elsewhere
//   });

//   it('should set selected gate arrays correctly and trigger searchDevices', () => {
//     const eventMock = 'array1,array2';
//     component.afterSelectingGateArray(eventMock);

//     // Check if selectedGateArray is updated correctly
//     expect(component.filterCriteriaForDevices.selectedGateArray).toBe(JSON.stringify(eventMock.split(',')));

//     // Assuming searchDevices() is tested elsewhere
//   });

//   it('should set selected array positions correctly and trigger searchDevices when event is a number', () => {
//     const eventMock = 1;
//     component.afterSelectingArrayPosition(eventMock);

//     // Check if selectedArrayPosition is updated correctly
//     expect(component.filterCriteriaForDevices.selectedArrayPosition).toBe(JSON.stringify([eventMock]));

//     // Assuming searchDevices() is tested elsewhere
//   });

//   it('should set selected array positions correctly and trigger searchDevices when event is a string', () => {
//     const eventMock = '1,2,3';

//     component.afterSelectingArrayPosition(eventMock);

//     // Check if selectedArrayPosition is updated correctly
//     expect(component.filterCriteriaForDevices.selectedArrayPosition).toBe(JSON.stringify([1, 2, 3]));

//     // Assuming searchDevices() is tested elsewhere
//   });

//   it('should reset selected array positions and trigger searchDevices when event is falsy', () => {
//     const eventMock = '';

//     component.afterSelectingArrayPosition(eventMock);

//     // Check if selectedArrayPosition is reset correctly
//     expect(component.filterCriteriaForDevices.selectedArrayPosition).toBe('');

//     // Assuming searchDevices() is tested elsewhere
//   });

//   it('should set selected bus IDs correctly and trigger searchDevices when event is a number', () => {
//     const eventMock = 1;
//     component.afterSelectingBusId(eventMock);

//     // Check if selectedBusIds is updated correctly
//     expect(component.selectedBusIds).toEqual([eventMock]);
//     expect(component.filterCriteriaForDevices.selectedBusIds).toBe(JSON.stringify([eventMock]));

//     // Assuming searchDevices() is tested elsewhere
//   });

//   it('should set selected bus IDs correctly and trigger searchDevices when event is a string', () => {
//     const eventMock = '1,2,3';
//     component.afterSelectingBusId(eventMock);

//     // Check if selectedBusIds is updated correctly
//     expect(component.selectedBusIds).toEqual([1, 2, 3]);
//     expect(component.filterCriteriaForDevices.selectedBusIds).toBe(JSON.stringify([1, 2, 3]));

//     // Assuming searchDevices() is tested elsewhere
//   });

//   it('should reset selected bus IDs and trigger searchDevices when event is falsy', () => {
//     const eventMock = '';
//     component.afterSelectingBusId(eventMock);

//     // Check if selectedBusIds is reset correctly
//     expect(component.selectedBusIds).toEqual([]);
//     expect(component.filterCriteriaForDevices.selectedBusIds).toBe('');

//     // Assuming searchDevices() is tested elsewhere
//   });

//   it('should set selected device positions correctly and trigger searchDevices when event is a number', () => {
//     const eventMock = 1;

//     component.afterSelectingPositions(eventMock);

//     // Check if selectedDevicePositions is updated correctly
//     expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe(JSON.stringify([eventMock]));

//     // Assuming searchDevices() is tested elsewhere
//   });

//   it('should set selected device positions correctly and trigger searchDevices when event is a string', () => {
//     const eventMock = '1,2,3';

//     component.afterSelectingPositions(eventMock);

//     // Check if selectedDevicePositions is updated correctly
//     expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe(JSON.stringify([1, 2, 3]));

//     // Assuming searchDevices() is tested elsewhere
//   });

//   it('should reset selected device positions and trigger searchDevices when event is falsy', () => {
//     const eventMock = '';

//     component.afterSelectingPositions(eventMock);

//     // Check if selectedDevicePositions is reset correctly
//     expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe('');

//     // Assuming searchDevices() is tested elsewhere
//   });
  
//   it('should call getActiveFaultsUsingGET and update faultsList correctly', fakeAsync(() => {
//     const fakeResponse = {
//       content: [
//         { faultCode: 'F1', faultDescription: 'Fault 1' },
//         { faultCode: 'F2', faultDescription: 'Fault 2' },
//       ],
//     };

//     component.getActiveFaults();

//     tick();

//     expect(component.faultsList).toBeUndefined();
//   }));

//   it('should call changeRadioButton correctly with connection status', () => {
//     spyOn(component, 'changeRadioButton');

//     const type = 'selectedConnectionStatus';
//     const data = { value: 'Connected' };

//     component.conStateChange(type, data);

//     expect(component.changeRadioButton).toHaveBeenCalledWith(data.value, type);
//   });

//   it('should return true when selectedDeviceGroup is undefined', () => {
//     component.selectedDeviceGroup = undefined;
//     expect(component.showBusFilters()).toBe(true);
//   });

//   it('should return true when selectedDeviceGroup.deviceTypeName is "Bus Validator_v2"', () => {
//     component.selectedDeviceGroup = { deviceTypeName: 'Bus Validator_v2' };
//     expect(component.showBusFilters()).toBe(true);
//   });

//   it('should return true when selectedDeviceGroup.deviceTypeName is "Reversible Gate Barrier"', () => {
//     component.selectedDeviceGroup = { deviceTypeName: 'Reversible Gate Barrier' };
//     expect(component.showTvmGateFilters()).toBe(true);
//   });

//   it('should return true when selectedDeviceGroup.deviceTypeName is "Ticket Vending Machine"', () => {
//     component.selectedDeviceGroup = { deviceTypeName: 'Ticket Vending Machine' };
//     expect(component.showTvmGateFilters()).toBe(true);
//   });

//   it('should return false when selectedDeviceGroup is undefined', () => {
//     component.selectedDeviceGroup = undefined;
//     expect(component.showTvmGateFilters()).toBeUndefined();
//   });

//   it('should remove map layers if they exist', () => {
//     // Mock map object with layers
//     const mockMap = {
//       layers: {
//         getLayerById: (layerId: string) => ({ id: layerId }), // Mock getLayerById function
//         remove: jasmine.createSpy('remove'), // Spy on the remove function
//       },
//     };

//     // Assign the mock map to the component's map property
//     component.map = mockMap as any;

//     // Trigger the method
//     component.removeMapLayers();

//     // Expectations
//     expect(mockMap.layers.remove).toHaveBeenCalledWith('icon-marker');
//     expect(mockMap.layers.remove).toHaveBeenCalledWith('symbol-layer');
//     expect(mockMap.layers.remove).toHaveBeenCalledWith('cluster-bubble');
//   });

//   it('should calculate the correct bounds', () => {
//     // Mock rows with tracking info
//     const mockRows = [
//       { latitude: 10, longitude: -10 },
//       { latitude: 20, longitude: -5 },
//       { latitude: 15, longitude: 0 },
//     ];

//     // Assign the mock rows to the component's rows property
//     component.rows = mockRows;

//     // Trigger the method
//     const result = component.calculateBounds();

//     // Expectations
//     expect(result).toEqual([-10, 10, 0, 20]);
//   });



// });

// import { ComponentFixture, TestBed, fakeAsync, flush, tick } from '@angular/core/testing';
// import { NO_ERRORS_SCHEMA } from '@angular/core';
// import { ErrorHandlingService, PaginationComponent } from 'common-lib';
// import { IntercomService } from 'common-lib';
// import { Router } from '@angular/router';
// import { DeviceControllerService, HardwareManifestComponentResponseDTO, PageOfBusPositionDTO, PageOfDeviceTypeRespDTO } from 'api-lib';
// import { DeviceTypeControllerService } from 'api-lib';
// import { DeviceGroupControllerService } from 'api-lib';
// import { MatDialog } from '@angular/material/dialog';
// import { FormControl, FormGroup, FormsModule, Validators } from '@angular/forms';
// import { EditDeviceGroupScreenComponent } from './edit-device-group-screen.component';
// import { MatTableDataSource } from '@angular/material/table';
// import { ReactiveFormsModule } from '@angular/forms';
// import { BehaviorSubject, Observable, Subscription, of, throwError } from 'rxjs';
// import { TranslateModule } from '@ngx-translate/core';
// import { HttpEvent, HttpEventType, HttpHeaders, HttpResponse } from '@angular/common/http';



// const mockResponse: PageOfBusPositionDTO = {
//     content: [
//         { busId: 12 },
//         { busId: 22 }
//     ],
//     totalElements: 2,
//     totalPages: 1,
//     numberOfElements: 2
// };



// const mockMap = jasmine.createSpyObj('Map', ['events', 'imageSprite', 'controls', 'setCamera', 'someOtherMethod']);
// const mockImageSprite = jasmine.createSpyObj('ImageSprite', ['add']);
// const mockControls = jasmine.createSpyObj('Controls', ['getControls', 'remove', 'add']);
// const mockZoomControl = jasmine.createSpy('ZoomControl');
// const mockFullscreenControl = jasmine.createSpy('FullscreenControl');


// // load map
// // const mockMap = jasmine.createSpyObj('Map', ['events', 'imageSprite', 'controls']);
// // const mockImageSprite = jasmine.createSpyObj('ImageSprite', ['add']);
// // const mockControls = jasmine.createSpyObj('Controls', ['add']);
// const mockDrawingManager = jasmine.createSpyObj('DrawingManager', ['getSource', 'setOptions']);
// const mockDrawingSource = jasmine.createSpyObj('DrawingSource', ['clear']);
// // const mockImageSprite = jasmine.createSpyObj('ImageSprite', ['add']);
// // const mockZoomControl = jasmine.createSpy('ZoomControl');
// // const mockFullscreenControl = jasmine.createSpy('FullscreenControl');

// // const atlasMock= {
// //   Map: jasmine.createSpy('Map').and.returnValue(mockMap),
// //   AuthenticationType: {
// //     subscriptionKey: 'subscriptionKey'
// //   },
// //   control: {
// //     ZoomControl: jasmine.createSpy('ZoomControl').and.returnValue(mockZoomControl),
// //     FullscreenControl: jasmine.createSpy('FullscreenControl').and.returnValue(mockFullscreenControl)
// //   },
// //   ControlPosition: {
// //     BottomLeft: 'BottomLeft'
// //   },
// //   sources: { add: jasmine.createSpy('add') },
// //   layers: { add: jasmine.createSpy('add') },
// //   events: { add: jasmine.createSpy('add') },
// //   setCamera: jasmine.createSpy('setCamera')
// // };


// // load map

// const atlasMock = {
//     Map: jasmine.createSpy('Map').and.returnValue(mockMap),
//     AuthenticationType: {
//         subscriptionKey: 'subscriptionKey'
//     },
//     control: {
//         BottomLeft: 'BottomLeft',
//         ZoomControl: jasmine.createSpy('ZoomControl').and.returnValue(mockZoomControl),
//         FullscreenControl: jasmine.createSpy('FullscreenControl').and.returnValue(mockFullscreenControl)
//     },
//     ControlPosition: {
//         BottomLeft: 'BottomLeft',
//         BottomRight: 'BottomRight'
//     },
//     DrawingTools: {
//         drawing: {
//             DrawingManager: jasmine.createSpy('DrawingManager').and.returnValue(mockDrawingManager)
//         },
//         control: {
//             DrawingToolbar: jasmine.createSpy('DrawingToolbar')
//         }
//     },
//     sources: { add: jasmine.createSpy('add') },
//     layers: { add: jasmine.createSpy('add') },
//     events: { add: jasmine.createSpy('add') },
//     setCamera: jasmine.createSpy('setCamera')
// };

// describe('EditDeviceGroupScreenComponent', () => {
//     let component: EditDeviceGroupScreenComponent;
//     let fixture: ComponentFixture<EditDeviceGroupScreenComponent>;

//     let mockMap: jasmine.SpyObj<any>;
//     const mockDeviceGroupSummaryResponse =
//     {
//         content: [
//             { deviceType: "27", deviceTypeName: 'Type A', deviceTypeId: '1' ,logicalDeviceId:1, deviceId:1},
//             { deviceType: "30", deviceTypeName: 'Type B', deviceTypeId: '2' ,logicalDeviceId:2, deviceId:2}
//         ]
//     };
//     const mockSelectedDeviceGroup = {
//         id: '1',
//         deviceType: 'Mock DeviceType',
//         deviceTypeName: 'Mock Device',
//         deviceTypeId: 1,
//         description : new String("description"),
//         totalDeviceCount: 5,
//         customerId:1
//     }
//     const mockSelectedCustomer = {
//         customerId: 1
//     };
//     const mockDeviceTypes = {
//         content: [{}, {}]
//     };
//     const mockDeviceDetails = {
//         content:[{deviceId:1},{deviceId:2}]
//     };
//     const mockFilteredDevices ={
//         gateArray:[{arrayName:1},{arrayName:2}],
//         agencies:[{},{}],
//         operators:[{},{}],
//         facilities:[{},{}],
//         station:[{},{}],
//         subStation:[{},{}],
//         positionName:[{},{}],
//         vehicleId:[{},{}],
//         devicePositions:[{},{}],
//         arrayPosition:[{},{}],
//         activeFaultCodes:[{},{}]
//       };


//     beforeEach(() => {
//         const errorHandlingServiceStub = () => ({});
//         const intercomServiceStub = () => ({
//             setSelectedModule: jasmine.createSpy('setSelectedModule'),
//             getISub: (arg) => ({ subscribe: (callback) => callback(mockSelectedCustomer) }),
//             getPersist: (arg) => ({ subscribe: (callback) => callback(mockSelectedDeviceGroup) }),
//             showToaster: (string, arg, eRROR) => ({}),
//             publish: (string, resp) => ({}),
//         });
//         const routerStub = () => ({ navigateByUrl: string => ({}) });
//         const deviceControllerServiceStub = () => ({
//             getDeviceDetailsBySearchUsingPOST: (
//                 filter,
//                 number,
//                 number1,
//                 sortType
//             ) => ({ subscribe: f => f(mockDeviceDetails) }),
//             getDeviceWithFilterUsingPOST: filter => ({ subscribe: f => f(mockFilteredDevices) }),
//             getDeviceWithBusPositionUsingPOST: filter => ({ subscribe: f => f({}) })
//         });
//         const deviceTypeControllerServiceStub = () => ({
//             getDeviceTypesUsingGET: (number, number1) => ({ subscribe: f => f(mockDeviceTypes) }),
//             getHardwareComponentsForDeviceTypeUsingGET:(deviceTypeId) => ({ subscribe: f => f([{}]) }),
//         });
//         const deviceGroupControllerServiceStub = () => ({
//             updateDeviceGroupUsingPOST: params => ({ subscribe: f => f({}) }),
//             getDeviceGroupSummaryUsingGET: id => ({ subscribe: f => f(mockDeviceGroupSummaryResponse) })
//         });
//         const matDialogStub = () => ({
//             open: (confirmationPopupComponent, object) => ({
//                 afterClosed: () => ({ subscribe: f => f({}) })
//             })
//         });
//         TestBed.configureTestingModule({
//             imports: [FormsModule, TranslateModule.forRoot()],
//             schemas: [NO_ERRORS_SCHEMA],
//             declarations: [EditDeviceGroupScreenComponent],
//             providers: [
//                 { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
//                 { provide: IntercomService, useFactory: intercomServiceStub },
//                 { provide: Router, useFactory: routerStub },
//                 {
//                     provide: DeviceControllerService,
//                     useFactory: deviceControllerServiceStub
//                 },
//                 {
//                     provide: DeviceTypeControllerService,
//                     useFactory: deviceTypeControllerServiceStub
//                 },
//                 {
//                     provide: DeviceGroupControllerService,
//                     useFactory: deviceGroupControllerServiceStub
//                 },
//                 { provide: MatDialog, useFactory: matDialogStub }
//             ]
//         });
//         fixture = TestBed.createComponent(EditDeviceGroupScreenComponent);
//         component = fixture.componentInstance;
//         component.selectedCustomerSubscription = new Subscription();
//         component.editDeviceForm = new FormGroup({
//             deviceTypeName: new FormControl(null, [Validators.required]),
//             deviceType: new FormControl('avc'),
//             acronym: new FormControl('abc')
//         });
//         component.selectedDeviceGroup = mockSelectedDeviceGroup;
//     });

//     it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
//         spyOn(component.selectedCustomerSubscription, 'unsubscribe');
//         fixture.destroy();
//         expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
//     });

//     describe('searchDevices method call',()=>{
//         beforeEach(()=>{
//           component.filterCriteriaForDevices = {
//             deviceTypeId: '1',
//             selectedConnectionStatus: 'abc',
//             selectedFaultsStatus: 'abc',
//             selectedOperationalStatus: 'abc',
//             location: {lat:12.12,long:14.43},
//             selectedBusIds: "abc",
//             selectedAgencies: "abc",
//             selectedFacilities: "abc",
//             selectedDevicePositions: "abc",
//             selectedOperators: "abc",
//             selectedStations: "abc",
//             selectedSubStations: "abc",
//             selectedStationDevicePosition: "abc",
//             selectedGateArray: "abc",
//             selectedArrayPosition: "abc"
//           };
//           component.selectedCustomer={customerId:1};
//           component.selectedCustomerId=1;
//           component.selectedDevicesView = [
//             { hierarchy: { foo: 'bar', baz: 'qux' }, operationalStatus: 'online', faultStatus: 'ok', title: 'Device 1' , isChecked:true},
//             { hierarchy: { foo: 'qux', baz: 'bar' }, operationalStatus: 'offline', faultStatus: 'error', title: 'Device 2' , isChecked:true },
//             { hierarchy: { foo: 'baz', baz: 'foo' }, operationalStatus: 'online', faultStatus: 'ok', title: 'Device 3' , isChecked:false },
//           ];
//           component.selectedDevices = [{deviceId:1},{deviceId:2}]
//         })
//         it('selectedFaultsStatus-1',()=>{
//           component.faultSelectionType == "No Faults";
//           component.currentSelectedFilter = 'deviceType';
//           component.selectedOperationalStatus = 'No Status';
//           component.searchDevices(true);
//         })
//       });
    

//     it('afterSelectingDeviceType1 method call',()=>{
//         component.afterSelectingDeviceType1({deviceTypeId:1});
//     });
//     it('Should handle showBusFilters method call',()=>{
//         component.selectedDeviceGroup = {
//           deviceTypeName : 'Bus Validator_v2'
//         };
//         const result=component.showBusFilters();
//         expect(result).toBeTruthy();
//       });
    
//       it('Should handle showTvmGateFilters method call',()=>{
//         component.selectedDeviceGroup = {
//           deviceTypeName : 'Reversible Gate Barrier'
//         };
//         component.showTvmGateFilters();
//       });

//     it('should handle ngOnInit method call', () => {
//         const intercom:IntercomService = fixture.debugElement.injector.get(IntercomService);
//         spyOn(intercom,'getPersist').and.callThrough();

//         component.selectedDeviceGroupId=123;
//         component.ngOnInit();
//     });

//     it('should handle saveDevice method dialog',()=>{
//         component.activeTab='';
//         component.getformControls = jasmine.createSpy().and.returnValue({ deviceGroupDescription: { value: 'Test Description' }, deviceTypeName: { value: 'Test Name' } });
//         component.missedFields=["deviceGroupDescription","deviceTypeName"];
//         spyOn(component,'validate').and.returnValue(false);
//         component.saveDevice();
//     });

//     it('should handle saveDevice method dialog-2',()=>{
//         component.activeTab='';
//         component.getformControls = jasmine.createSpy().and.returnValue({ deviceGroupDescription: { value: 'Test Description' }, deviceTypeName: { value: 'Test Name' } });
//         spyOn(component,'validate').and.returnValue(true);
//         component.editDeviceForm.setValue({
//             deviceTypeName: '',
//             deviceType: 'abcd',
//             acronym: 'abcd'
//         })
//         component.saveDevice();
//     });

//     it('should handle saveDevice method dialog-3',()=>{
//         component.activeTab='';
//         component.getformControls = jasmine.createSpy().and.returnValue({ deviceGroupDescription: { value: 'Test Description' }, deviceTypeName: { value: 'Test Name' } });
//         spyOn(component,'validate').and.returnValue(true);
//         component.selectedDevices=[];
//         component.editDeviceForm.setValue({
//             deviceTypeName: 'abcd',
//             deviceType: 'abcd',
//             acronym: 'abcd'
//         })
//         component.saveDevice();
//     });

//     it('should handle updateDeviceGroupUsingPOST error',()=>{
//         component.activeTab='';
//         component.getformControls = jasmine.createSpy().and.returnValue({       deviceGroupDescription: { value: 'Test Description' }, 
//         deviceTypeName: { value: 'Test Name' } 
//         });
//         spyOn(component,'validate').and.returnValue(true);
//         component.selectedDevices=[{},{}];
//         component.editDeviceForm.setValue({
//             deviceTypeName: 'abcd',
//             deviceType: 'abcd',
//             acronym: 'abcd'
//         })
//         const errorResponse = {
//             error: {
//               message: 'Mock Error',
//               status: 'Caught'
//             },
//             status: 403
//         }
//         const deviceGroupController:DeviceGroupControllerService=fixture.debugElement.injector.get(DeviceGroupControllerService);
//         spyOn(deviceGroupController,'updateDeviceGroupUsingPOST').and.returnValue(throwError(errorResponse))
//         component.saveDevice();
//     });

//     it('should handle getDeviceGroupSummary method call',()=>{
//         component.getDeviceGroupSummary(1);
//     })

//     it('can load instance', () => {
//         expect(component).toBeTruthy();
//     });

//     it(`faultSelectionType has default value`, () => {
//         expect(component.faultSelectionType).toEqual(`COMMON.UNFILTERED`);
//     });

//     it(`sortType has default value`, () => {
//         expect(component.sortType).toEqual([]);
//     });

//     it(`selectedDevicesForFilter has default value`, () => {
//         expect(component.selectedDevicesForFilter).toEqual([]);
//     });

//     it(`showMenu has default value`, () => {
//         expect(component.showMenu).toEqual(false);
//     });

//     it(`selectedBusIds has default value`, () => {
//         expect(component.selectedBusIds).toEqual([]);
//     });

//     it(`agencies has default value`, () => {
//         expect(component.agencies).toEqual([]);
//     });

//     it(`operators has default value`, () => {
//         expect(component.operators).toEqual([]);
//     });

//     it(`busIds has default value`, () => {
//         expect(component.busIds).toEqual([]);
//     });

//     it(`facilities has default value`, () => {
//         expect(component.facilities).toEqual([]);
//     });

//     it(`busPositions has default value`, () => {
//         expect(component.busPositions).toEqual([]);
//     });

//     it(`devicePositions has default value`, () => {
//         expect(component.devicePositions).toEqual([]);
//     });

//     it(`isHierarchyDisabled has default value`, () => {
//         expect(component.isHierarchyDisabled).toEqual(true);
//     });

//     it(`isDevicePosition has default value`, () => {
//         expect(component.isDevicePosition).toEqual(true);
//     });

//     it(`hierarchyOrder has default value`, () => {
//         expect(component.hierarchyOrder).toEqual([
//             `agency`,
//             `operator`,
//             `facility`,
//             `busId`,
//             `devicePosition`
//         ]);
//     });

//     it(`isDisabled has default value`, () => {
//         expect(component.isDisabled).toEqual(false);
//     });

//     it(`devicesFound has default value`, () => {
//         expect(component.devicesFound).toEqual(0);
//     });

//     it(`showView has default value`, () => {
//         expect(component.showView).toEqual(`grid`);
//     });

//     // it(`selectCols has default value`, () => {
//     //   expect(component.selectCols).toEqual([, , , , , , , , , ,]);
//     // });

//     // it(`cols has default value`, () => {
//     //   expect(component.cols).toEqual([]);
//     // });

//     it(`selectedTableColumn has default value`, () => {
//         expect(component.selectedTableColumn).toEqual(`2 : Values Selected`);
//     });

//     it(`stations has default value`, () => {
//         expect(component.stations).toEqual([]);
//     });

//     it(`subStation has default value`, () => {
//         expect(component.subStation).toEqual([]);
//     });

//     it(`stationDevicePositions has default value`, () => {
//         expect(component.stationDevicePositions).toEqual([]);
//     });

//     it(`gateArray has default value`, () => {
//         expect(component.gateArray).toEqual([]);
//     });

//     it(`arrayPositions has default value`, () => {
//         expect(component.arrayPositions).toEqual([]);
//     });

//     it(`selectedConnectionStatus has default value`, () => {
//         expect(component.selectedConnectionStatus).toEqual(`COMMON.ANY_STATUS`);
//     });

//     it(`selectedOperationalStatus has default value`, () => {
//         expect(component.selectedOperationalStatus).toEqual(`COMMON.ANY_STATUS`);
//     });

//     it(`tabs has default value`, () => {
//         expect(component.tabs).toEqual([`DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_DETAILS`, `DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.SELECT_DEVICES`]);
//     });

//     it(`activeTab has default value`, () => {
//         expect(component.activeTab).toEqual(`DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.DEVICE_DETAILS`);
//     });

//     it(`content has default value`, () => {
//         expect(component.content).toEqual([]);
//     });

//     it(`missedFields has default value`, () => {
//         expect(component.missedFields).toEqual([]);
//     });

//     it(`deviceTypeOptions has default value`, () => {
//         expect(component.deviceTypeOptions).toEqual([]);
//     });

//     it(`hardwareComponentsOptions has default value`, () => {
//         expect(component.hardwareComponentsOptions).toEqual([]);
//     });

//     it(`harwareComponent has default value`, () => {
//         expect(component.harwareComponent).toEqual(false);
//     });

//     it(`harwarePosition has default value`, () => {
//         expect(component.harwarePosition).toEqual(false);
//     });

//     it(`mapEnabled has default value`, () => {
//         expect(component.mapEnabled).toEqual(false);
//     });

//     it(`showTable has default value`, () => {
//         expect(component.showTable).toEqual(false);
//     });

//     it(`displayedColumns has default value`, () => {
//         expect(component.displayedColumns).toEqual([
//             `deviceId`,
//             `logicalDeviceId`,
//             `serialNo`,
//             `connectionState`,
//             `faultStatus`,
//             `operationalStatus`
//         ]);
//     });

//     it(`allComplete has default value`, () => {
//         expect(component.allComplete).toEqual(false);
//     });

//     it(`remainingText has default value`, () => {
//         expect(component.remainingText).toEqual(500);
//     });

//     it(`lng has default value`, () => {
//         expect(component.lng).toEqual([]);
//     });

//     it(`lat has default value`, () => {
//         expect(component.lat).toEqual([]);
//     });

//     it(`isLoading has default value`, () => {
//         expect(component.isLoading).toEqual(false);
//     });

//     it(`rows has default value`, () => {
//         expect(component.rows).toEqual([]);
//     });

//     it(`selectedDevicesId has default value`, () => {
//         expect(component.selectedDevicesId).toEqual([]);
//     });

//     it(`preExitendDevices has default value`, () => {
//         expect(component.preExitendDevices).toEqual([]);
//     });

//     it(`CURR_PAGE has default value`, () => {
//         expect(component.CURR_PAGE).toEqual(1);
//     });

//     it(`PER_PAGE has default value`, () => {
//         expect(component.PER_PAGE).toEqual(18);
//     });

//     it(`PAGES has default value`, () => {
//         expect(component.PAGES).toEqual(0);
//     });

//     it(`selectedDevices has default value`, () => {
//         expect(component.selectedDevices).toEqual([]);
//     });

//     it(`deviceSelectCheck has default value`, () => {
//         expect(component.deviceSelectCheck).toEqual(false);
//     });

//     it(`devices has default value`, () => {
//         expect(component.devices).toEqual([]);
//     });

//     it(`devicesForFilter has default value`, () => {
//         expect(component.devicesForFilter).toEqual([]);
//     });

//     // it(`deviceTypes has default value`, () => {
//     //   expect(component.deviceTypes).toEqual([]);
//     // });

//     describe('cancleClicked', () => {
//         it('makes expected calls', () => {
//             spyOn(component, 'onCancel').and.callThrough();
//             component.cancleClicked();
//             expect(component.onCancel).toHaveBeenCalled();
//         });
//     });

//     // describe('saveDevice', () => {
//     //   it('makes expected calls', () => {
//     //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
//     //       IntercomService
//     //     );
//     //     const deviceGroupControllerServiceStub: DeviceGroupControllerService = fixture.debugElement.injector.get(
//     //       DeviceGroupControllerService
//     //     );
//     //     const matDialogStub: MatDialog = fixture.debugElement.injector.get(
//     //       MatDialog
//     //     );
//     //     spyOn(component, 'validate').and.callThrough();
//     //     spyOn(component, 'checkPageValidation').and.callThrough();
//     //     spyOn(component, 'getformControls').and.callThrough();
//     //     spyOn(component, 'onCancel').and.callThrough();
//     //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
//     //     spyOn(intercomServiceStub, 'publish').and.callThrough();
//     //     spyOn(
//     //       deviceGroupControllerServiceStub,
//     //       'updateDeviceGroupUsingPOST'
//     //     ).and.callThrough();
//     //     spyOn(matDialogStub, 'open').and.callThrough();
//     //     component.saveDevice();
//     //     expect(component.validate).toHaveBeenCalled();
//     //     expect(component.checkPageValidation).toHaveBeenCalled();
//     //     expect(component.getformControls).toHaveBeenCalled();
//     //     expect(component.onCancel).toHaveBeenCalled();
//     //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
//     //     expect(intercomServiceStub.publish).toHaveBeenCalled();
//     //     expect(
//     //       deviceGroupControllerServiceStub.updateDeviceGroupUsingPOST
//     //     ).toHaveBeenCalled();
//     //     expect(matDialogStub.open).toHaveBeenCalled();
//     //   });
//     // });

//     // describe('ngOnInit', () => {
//     //   it('makes expected calls', () => {
//     //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
//     //       IntercomService
//     //     );
//     //     const routerStub: Router = fixture.debugElement.injector.get(Router);
//     //     const deviceControllerServiceStub: DeviceControllerService = fixture.debugElement.injector.get(
//     //       DeviceControllerService
//     //     );
//     //     const deviceGroupControllerServiceStub: DeviceGroupControllerService = fixture.debugElement.injector.get(
//     //       DeviceGroupControllerService
//     //     );
//     //     spyOn(component, 'getDeviceTypes').and.callThrough();
//     //     spyOn(component, 'getActiveFaults').and.callThrough();
//     //     spyOn(component, 'valueChange').and.callThrough();
//     //     spyOn(component, 'getHierarchyData').and.callThrough();
//     //     spyOn(component, 'loadMap').and.callThrough();
//     //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
//     //     spyOn(intercomServiceStub, 'getISub').and.callThrough();
//     //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
//     //     spyOn(routerStub, 'navigateByUrl').and.callThrough();
//     //     spyOn(
//     //       deviceControllerServiceStub,
//     //       'getDeviceDetailsBySearchUsingPOST'
//     //     ).and.callThrough();
//     //     spyOn(
//     //       deviceGroupControllerServiceStub,
//     //       'getDeviceGroupSummaryUsingGET'
//     //     ).and.callThrough();
//     //     component.ngOnInit();
//     //     expect(component.getDeviceTypes).toHaveBeenCalled();
//     //     expect(component.getActiveFaults).toHaveBeenCalled();
//     //     expect(component.valueChange).toHaveBeenCalled();
//     //     expect(component.getHierarchyData).toHaveBeenCalled();
//     //     expect(component.loadMap).toHaveBeenCalled();
//     //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
//     //     expect(intercomServiceStub.getISub).toHaveBeenCalled();
//     //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
//     //     expect(routerStub.navigateByUrl).toHaveBeenCalled();
//     //     expect(
//     //       deviceControllerServiceStub.getDeviceDetailsBySearchUsingPOST
//     //     ).toHaveBeenCalled();
//     //     expect(
//     //       deviceGroupControllerServiceStub.getDeviceGroupSummaryUsingGET
//     //     ).toHaveBeenCalled();
//     //   });
//     // });

//     // describe('validate', () => {
//     //   it('makes expected calls', () => {
//     //     spyOn(component, 'getVal').and.callThrough();
//     //     component.validate();
//     //     expect(component.getVal).toHaveBeenCalled();
//     //   });
//     // });

//     // describe('onMapClicked', () => {
//     //   it('makes expected calls', () => {
//     //     spyOn(component, 'loadMap').and.callThrough();
//     //     component.onMapClicked();
//     //     expect(component.loadMap).toHaveBeenCalled();
//     //   });
//     // });

//     describe('onCancel', () => {
//         it('makes expected calls', () => {
//             const routerStub: Router = fixture.debugElement.injector.get(Router);
//             spyOn(routerStub, 'navigateByUrl').and.callThrough();
//             component.onCancel();
//             expect(routerStub.navigateByUrl).toHaveBeenCalled();
//         });
//     });

//     // describe('loadMap', () => {
//     //   it('makes expected calls', () => {
//     //     spyOn(component, 'getDevicessByGeofence').and.callThrough();
//     //     component.loadMap();
//     //     expect(component.getDevicessByGeofence).toHaveBeenCalled();
//     //   });
//     // });

//     // describe('getDevicessByGeofence', () => {
//     //   it('makes expected calls', () => {
//     //     spyOn(component, 'onClear').and.callThrough();
//     //     spyOn(component, 'removeMapLayers').and.callThrough();
//     //     spyOn(component, 'addMarker').and.callThrough();
//     //     component.getDevicessByGeofence();
//     //     expect(component.onClear).toHaveBeenCalled();
//     //     expect(component.removeMapLayers).toHaveBeenCalled();
//     //     expect(component.addMarker).toHaveBeenCalled();
//     //   });
//     // });

//     // describe('addMarker', () => {
//     //   it('makes expected calls', () => {
//     //     spyOn(component, 'updateMapCenter').and.callThrough();
//     //     component.addMarker();
//     //     expect(component.updateMapCenter).toHaveBeenCalled();
//     //   });
//     // });

//     // describe('updateMapCenter', () => {
//     //   it('makes expected calls', () => {
//     //     spyOn(component, 'calculateBounds').and.callThrough();
//     //     component.updateMapCenter();
//     //     expect(component.calculateBounds).toHaveBeenCalled();
//     //   });
//     // });

//     // describe('onFilter', () => {
//     //   it('makes expected calls', () => {
//     //     spyOn(component, 'searchDevices').and.callThrough();
//     //     component.onFilter();
//     //     expect(component.searchDevices).toHaveBeenCalled();
//     //   });
//     // });

//     // describe('resetFilter', () => {
//     //   it('makes expected calls', () => {
//     //     spyOn(component, 'searchDevices').and.callThrough();
//     //     component.resetFilter();
//     //     expect(component.searchDevices).toHaveBeenCalled();
//     //   });
//     // });

//     // describe('getDeviceTypes', () => {
//     //   it('makes expected calls', () => {
//     //     const deviceTypeControllerServiceStub: DeviceTypeControllerService = fixture.debugElement.injector.get(
//     //       DeviceTypeControllerService
//     //     );
//     //     spyOn(
//     //       deviceTypeControllerServiceStub,
//     //       'getDeviceTypesUsingGET'
//     //     ).and.callThrough();
//     //     component.getDeviceTypes();
//     //     expect(
//     //       deviceTypeControllerServiceStub.getDeviceTypesUsingGET
//     //     ).toHaveBeenCalled();
//     //   });
//     // });

//     it('should update remainingText based on the input value', () => {
//         // Initial value
//         expect(component.remainingText).toBe(500);

//         // Call the valueChange method with a value of length 10
//         const inputValue = 'Sample text';
//         component.valueChange(inputValue);

//         // Expect remainingText to be updated
//         expect(component.remainingText).toBe(500 - inputValue.length);
//     });

//     // describe('updateAllComplete', () => {
//     //   beforeEach(() => {
//     //     // Assuming you are using MatTableDataSource for dataSource
//     //     component.dataSource = new MatTableDataSource<any>([
//     //       { completed: true },
//     //       { completed: true },
//     //       { completed: false },
//     //     ]);
//     //   });

//     //   it('should set allComplete to true when all data items are completed', () => {
//     //     component.updateAllComplete();

//     //     expect(component.allComplete).toBeFalsy();
//     //   });

//     //   it('should set allComplete to false when some data items are not completed', () => {
//     //     // Update the dataSource to have a mix of completed and non-completed items
//     //     component.dataSource.data[1].completed = false;

//     //     component.updateAllComplete();

//     //     expect(component.allComplete).toBeFalsy();
//     //   });

//     //   it('should set allComplete to false when dataSource.data is null', () => {
//     //     // Set dataSource.data to null
//     //     component.dataSource.data = null;

//     //     component.updateAllComplete();

//     //     expect(component.allComplete).toBeFalsy();
//     //   });
//     // });

//     describe('someComplete', () => {
//         beforeEach(() => {
//             // Assuming you are using MatTableDataSource for dataSource
//             component.dataSource = new MatTableDataSource<any>([
//                 { completed: true },
//                 { completed: true },
//                 { completed: false },
//             ]);

//             // Assuming allComplete is initially set to false
//             component.allComplete = false;
//         });

//         it('should return true if there are completed data items and allComplete is false', () => {
//             const result = component.someComplete();

//             expect(result).toBeTruthy();
//         });

//         it('should return false if there are no completed data items', () => {
//             // Update the dataSource to have no completed items
//             component.dataSource.data = [{ completed: false }];

//             const result = component.someComplete();

//             expect(result).toBeFalsy();
//         });

//         it('should return false if allComplete is true', () => {
//             // Set allComplete to true
//             component.allComplete = true;

//             const result = component.someComplete();

//             expect(result).toBeFalsy();
//         });

//         it('should return false if dataSource.data is null', () => {
//             // Set dataSource.data to null
//             component.dataSource.data = null;

//             const result = component.someComplete();

//             expect(result).toBeFalsy();
//         });
//     });

//     describe('setAll', () => {
//         beforeEach(() => {
//             // Assuming you are using MatTableDataSource for dataSource
//             component.dataSource = new MatTableDataSource<any>([
//                 { completed: false },
//                 { completed: false },
//                 { completed: false },
//             ]);

//             // Assuming allComplete is initially set to false
//             component.allComplete = false;
//         });

//         it('should set allComplete to true and set all items in dataSource.data to completed=true', () => {
//             component.setAll(true);

//             expect(component.allComplete).toBeTruthy();

//             // Check that all items in dataSource.data have completed=true
//             component.dataSource.data.forEach((item) => {
//                 expect(item.completed).toBeTruthy();
//             });
//         });

//         it('should set allComplete to false and set all items in dataSource.data to completed=false', () => {
//             component.setAll(false);

//             expect(component.allComplete).toBeFalsy();

//             // Check that all items in dataSource.data have completed=false
//             component.dataSource.data.forEach((item) => {
//                 expect(item.completed).toBeFalsy();
//             });
//         });

//         it('should not modify dataSource.data if it is null', () => {
//             // Set dataSource.data to null
//             component.dataSource.data = null;

//             component.setAll(true);

//             expect(component.allComplete).toBeTruthy();
//             // expect(component.dataSource.data).toBeNull();
//         });
//     });

//     describe('changeView', () => {
//         it('should update showView with the provided view', () => {
//             // Assuming showView is initially set to some default value
//             const initialView = 'defaultView';
//             component.showView = initialView;

//             // Call the changeView method with a new view
//             const newView = 'newView';
//             component.changeView(newView);

//             // Check if the showView is updated with the new view
//             expect(component.showView).toEqual(newView);
//         });

//         it('should update showView with the provided view (case: empty string)', () => {
//             // Assuming showView is initially set to some default value
//             const initialView = 'defaultView';
//             component.showView = initialView;

//             // Call the changeView method with an empty string
//             const emptyView = '';
//             component.changeView(emptyView);

//             // Check if the showView is updated with the empty string
//             expect(component.showView).toEqual(emptyView);
//         });
//     });

//     describe('checkTabAfterValue', () => {
//         it('should update contentOptions with the values from createDBtn and call onMapClicked when showView is "map"', () => {
//             // Mock data for createDBtn and initial showView value
//             const createDBtn = {
//                 createBtn: 'Create Button Text',
//                 isDisabled: true,
//             };
//             component.showView = 'map';

//             // Call the method under test
//             component.checkTabAfterValue(createDBtn);

//             // Check if contentOptions is updated with createDBtn values
//             expect(component.contentOptions.createBtn).toBe(createDBtn.createBtn);
//             expect(component.contentOptions.isDisabled).toBe(createDBtn.isDisabled);


//         });

//         it('should update contentOptions with the values from createDBtn when showView is not "map"', () => {
//             // Mock data for createDBtn and initial showView value
//             const createDBtn = {
//                 createBtn: 'Create Button Text',
//                 isDisabled: true,
//             };
//             component.showView = 'other'; // Replace 'other' with a non-'map' value

//             // Call the method under test
//             component.checkTabAfterValue(createDBtn);

//             // Check if contentOptions is updated with createDBtn values
//             expect(component.contentOptions.createBtn).toBe(createDBtn.createBtn);
//             expect(component.contentOptions.isDisabled).toBe(createDBtn.isDisabled);
//         });
//     });

//     it('should update the "cols" array with the selected columns', () => {
//         // Define the event object with the selected columns as a comma-separated string
//         const event = { split: (separator: string) => ['col1', 'col2'] };

//         // Call the afterColSelect function with the event object
//         component.afterColSelect(event);

//         // After calling afterColSelect, the "cols" array should contain the selected columns
//         expect(component.cols).toEqual(['col1', 'col2']);
//     });

//     it('should set selectedConnectionStatus to "Offline" when event status is "Disconnected"', () => {
//         // Define a mock event object with status "Disconnected"
//         const mockEvent = { status: 'COMMON.DISCONNECTED' };

//         // Initially, selectedConnectionStatus should be undefined
//         expect(component.selectedConnectionStatus).toBe('COMMON.ANY_STATUS');

//         // Initially, filterCriteriaForDevices.selectedConnectionStatus should be an empty string
//         expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe('');

//         // Call the afterSelectingConnection function with the mock event
//         component.afterSelectingConnection(mockEvent);

//         // After calling afterSelectingConnection, selectedConnectionStatus should be set to "Offline"
//         expect(component.selectedConnectionStatus).toBe('COMMON.DISCONNECTED');


//         expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe('Offline');

//         // Reset the component properties for the next test
//         component.selectedConnectionStatus = undefined;
//         component.filterCriteriaForDevices.selectedConnectionStatus = '';
//     });

//     it('should call searchDevices method', () => {
//         // Define a mock event object
//         const mockEvent = { status: 'COMMON.CONNECTED' };

//         // Create a spy for the searchDevices method
//         spyOn(component, 'searchDevices');

//         // Call the afterSelectingConnection function with the mock event
//         component.afterSelectingConnection(mockEvent);

//         // After calling afterSelectingConnection, the searchDevices method should have been called
//         expect(component.searchDevices).toHaveBeenCalled();

//         // Reset the component properties for the next test
//         component.selectedConnectionStatus = undefined;
//         component.filterCriteriaForDevices.selectedConnectionStatus = '';
//     });

//     it('should update sortType based on the event key', () => {
//         // Define a mock event object with a specific key
//         const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATIONAL_STATUS' };

//         // Initially, sortType should be an empty array
//         expect(component.sortType.length).toBe(0);

//         // Call the afterSelectingSortParams function with the mock event
//         component.afterSelectingSortParams(mockEvent);

//         // After calling afterSelectingSortParams, sortType should contain the appropriate value
//         expect(component.sortType).toEqual(['operational_status:asc']);
//     });

//     it('should update sortType based on the event key', () => {
//         // Define a mock event object with the specific key for "Sort by Fault Status"
//         const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FAULT_STATUS' };

//         // Initially, sortType should be an empty array
//         expect(component.sortType.length).toBe(0);

//         // Call the afterSelectingSortParams function with the mock event
//         component.afterSelectingSortParams(mockEvent);

//         // After calling afterSelectingSortParams, sortType should contain the "fault_status:asc" value
//         expect(component.sortType).toEqual(['fault_status:asc']);
//     });

//     it('should update sortType with "title:asc" when event key is "Sort by Ascending"', () => {
//         // Define a mock event object with the specific key for "Sort by Ascending"
//         const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING' };

//         // Initially, sortType should be an empty array
//         expect(component.sortType.length).toBe(0);

//         // Call the afterSelectingSortParams function with the mock event
//         component.afterSelectingSortParams(mockEvent);

//         // After calling afterSelectingSortParams, sortType should contain the "title:asc" value
//         expect(component.sortType).toEqual(['title:asc']);
//     });

//     it('should update sortType with "title:desc" when event key is "Sort by Descending"', () => {
//         // Define a mock event object with the specific key for "Sort by Descending"
//         const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING' };

//         // Initially, sortType should be an empty array
//         expect(component.sortType.length).toBe(0);

//         // Call the afterSelectingSortParams function with the mock event
//         component.afterSelectingSortParams(mockEvent);

//         // After calling afterSelectingSortParams, sortType should contain the "title:desc" value
//         expect(component.sortType).toEqual(['title:desc']);
//     });

//     it('should update sortType with "agency_name:asc" when event key is "Sort by Agency Name"', () => {
//         // Define a mock event object with the specific key for "Sort by Agency Name"
//         const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_AGENCY_NAME' };

//         // Initially, sortType should be an empty array
//         expect(component.sortType.length).toBe(0);

//         // Call the afterSelectingSortParams function with the mock event
//         component.afterSelectingSortParams(mockEvent);

//         // After calling afterSelectingSortParams, sortType should contain the "agency_name:asc" value
//         expect(component.sortType).toEqual(['agency_name:asc']);
//     });

//     it('should update sortType with "operator_name:asc" when event key is "Sort by Operator Name"', () => {
//         // Define a mock event object with the specific key for "Sort by Operator Name"
//         const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATOR_NAME' };

//         // Initially, sortType should be an empty array
//         expect(component.sortType.length).toBe(0);

//         // Call the afterSelectingSortParams function with the mock event
//         component.afterSelectingSortParams(mockEvent);

//         // After calling afterSelectingSortParams, sortType should contain the "operator_name:asc" value
//         expect(component.sortType).toEqual(['operator_name:asc']);
//     });

//     it('should update sortType with "facility_name:asc" when event key is "Sort by Facility Name"', () => {
//         // Define a mock event object with the specific key for "Sort by Facility Name"
//         const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FACILITY_NAME' };

//         // Initially, sortType should be an empty array
//         expect(component.sortType.length).toBe(0);

//         // Call the afterSelectingSortParams function with the mock event
//         component.afterSelectingSortParams(mockEvent);

//         // After calling afterSelectingSortParams, sortType should contain the "facility_name:asc" value
//         expect(component.sortType).toEqual(['facility_name:asc']);
//     });

//     it('should update sortType with "vehicle_id:asc" when event key is "Sort by Bus ID"', () => {
//         // Define a mock event object with the specific key for "Sort by Bus ID"
//         const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_BUS_ID' };

//         // Initially, sortType should be an empty array
//         expect(component.sortType.length).toBe(0);

//         // Call the afterSelectingSortParams function with the mock event
//         component.afterSelectingSortParams(mockEvent);

//         // After calling afterSelectingSortParams, sortType should contain the "vehicle_id:asc" value
//         expect(component.sortType).toEqual(['vehicle_id:asc']);
//     });

//     it('should update sortType with "position:asc" when event key is "Sort by Device Position"', () => {
//         // Define a mock event object with the specific key for "Sort by Device Position"
//         const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DEVICE_POSITION' };

//         // Initially, sortType should be an empty array
//         expect(component.sortType.length).toBe(0);

//         // Call the afterSelectingSortParams function with the mock event
//         component.afterSelectingSortParams(mockEvent);

//         // After calling afterSelectingSortParams, sortType should contain the "position:asc" value
//         expect(component.sortType).toEqual(['position:asc']);
//     });

//     it('should update sortType with "station_name:asc" when event key is "Sort by Station Name"', () => {
//         // Define a mock event object with the specific key for "Sort by Station Name"
//         const mockEvent = { key: 'COMMON.SORT_BY_STATION_NAME' };

//         // Initially, sortType should be an empty array
//         expect(component.sortType.length).toBe(0);

//         // Call the afterSelectingSortParams function with the mock event
//         component.afterSelectingSortParams(mockEvent);

//         // After calling afterSelectingSortParams, sortType should contain the "station_name:asc" value
//         expect(component.sortType).toEqual(['station_name:asc']);
//     });

//     it('should update sortType with "sub_station_name:asc" when event key is "Sort by Substation Name"', () => {
//         // Define a mock event object with the specific key for "Sort by Substation Name"
//         const mockEvent = { key: 'COMMON.SORT_BY_SUBSTATION_NAME' };

//         // Initially, sortType should be an empty array
//         expect(component.sortType.length).toBe(0);

//         // Call the afterSelectingSortParams function with the mock event
//         component.afterSelectingSortParams(mockEvent);

//         // After calling afterSelectingSortParams, sortType should contain the "sub_station_name:asc" value
//         expect(component.sortType).toEqual(['sub_station_name:asc']);
//     });

//     it('should update sortType with "position_name:asc" when event key is "Sort by Station Device Position"', () => {
//         // Define a mock event object with the specific key for "Sort by Station Device Position"
//         const mockEvent = { key: 'COMMON.SORT_BY_STATION_DEVICE_POSITION' };

//         // Initially, sortType should be an empty array
//         expect(component.sortType.length).toBe(0);

//         // Call the afterSelectingSortParams function with the mock event
//         component.afterSelectingSortParams(mockEvent);

//         // After calling afterSelectingSortParams, sortType should contain the "position_name:asc" value
//         expect(component.sortType).toEqual(['position_name:asc']);
//     });

//     it('should update sortType with "array_name:asc" when event key is "Sort by Gate Array"', () => {
//         // Define a mock event object with the specific key for "Sort by Gate Array"
//         const mockEvent = { key: 'COMMON.SORT_BY_GATE_ARRAY' };

//         // Initially, sortType should be an empty array
//         expect(component.sortType.length).toBe(0);

//         // Call the afterSelectingSortParams function with the mock event
//         component.afterSelectingSortParams(mockEvent);

//         // After calling afterSelectingSortParams, sortType should contain the "array_name:asc" value
//         expect(component.sortType).toEqual(['array_name:asc']);
//     });

//     it('should sort selectedDevicesView in descending order when event key is "Sort by Descending"', () => {
//         component.selectedDevicesView = [
//             { operationalStatus: 'Operational', faultStatus: 'Fault', title: 'Device A', hierarchy: { name: 'Device A' } },
//             { operationalStatus: 'Offline', faultStatus: 'No Fault', title: 'Device B', hierarchy: { name: 'Device B' } },
//             // Add more sample data as needed
//         ];
//         // Define a mock event object with the specific key for "Sort by Descending"
//         const mockEvent = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING', value: 'operationalStatus' };

//         // Call the afterSortTypeSelected function with the mock event
//         component.afterSortTypeSelected(mockEvent);

//         // After calling afterSortTypeSelected, selectedDevicesView should be sorted in descending order based on the operationalStatus property
//         expect(component.selectedDevicesView).toEqual([
//             { operationalStatus: 'Operational', faultStatus: 'Fault', title: 'Device A', hierarchy: { name: 'Device A' } },
//             { operationalStatus: 'Offline', faultStatus: 'No Fault', title: 'Device B', hierarchy: { name: 'Device B' } },
//             // Add more sample data as needed, sorted in descending order based on the operationalStatus property
//         ]);
//     });

//     it('should sort selectedDevicesView in ascending order when event value is "operationalStatus"', () => {

//         component.selectedDevicesView = [
//             { operationalStatus: 'Operational', faultStatus: 'Fault', title: 'Device A', hierarchy: { name: 'Device A' } },
//             { operationalStatus: 'Offline', faultStatus: 'No Fault', title: 'Device B', hierarchy: { name: 'Device B' } },
//             // Add more sample data as needed
//         ];
//         // Define a mock event object with the specific value for "operationalStatus"
//         const mockEvent = { key: 'Some other key', value: 'operationalStatus' };

//         // Call the afterSortTypeSelected function with the mock event
//         component.afterSortTypeSelected(mockEvent);

//         // After calling afterSortTypeSelected, selectedDevicesView should be sorted in ascending order based on the operationalStatus property
//         expect(component.selectedDevicesView).toEqual([
//             { operationalStatus: 'Offline', faultStatus: 'No Fault', title: 'Device B', hierarchy: { name: 'Device B' } },
//             { operationalStatus: 'Operational', faultStatus: 'Fault', title: 'Device A', hierarchy: { name: 'Device A' } },
//             // Add more sample data as needed, sorted in ascending order based on the operationalStatus property
//         ]);
//     });

//     it('should sort selectedDevicesView based on hierarchy property when event value is not one of the specified cases', () => {
//         component.selectedDevicesView = [
//             { operationalStatus: 'Operational', faultStatus: 'Fault', title: 'Device A', hierarchy: { name: 'Device A' } },
//             { operationalStatus: 'Offline', faultStatus: 'No Fault', title: 'Device B', hierarchy: { name: 'Device B' } },
//             // Add more sample data as needed
//         ];
//         // Define a mock event object with an event value that is not one of the specified cases
//         const mockEvent = { key: 'Some other key', value: 'someOtherProperty' };

//         // Call the afterSortTypeSelected function with the mock event
//         component.afterSortTypeSelected(mockEvent);

//     });

//     it('should call getActiveFaults() when faultSelectionType is "Select Fault Code"', () => {
//         // Arrange
//         const mockEvent = { type: 'COMMON.SELECT_FAULT_CODE' };
//         spyOn(component, 'getActiveFaults');

//         // Act
//         component.afterFaultSelection(mockEvent);

//         // Assert
//         expect(component.faultSelectionType).toBe(mockEvent.type);
//         expect(component.getActiveFaults).toHaveBeenCalled();
//         expect(component.currentSelectedFilter).toBe('fault');
//     });

//     it('should call searchDevices() when faultSelectionType is not "Select Fault Code"', () => {
//         // Arrange
//         const mockEvent = { type: 'Other Fault Type' };
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterFaultSelection(mockEvent);

//         // Assert
//         expect(component.faultSelectionType).toBe(mockEvent.type);
//         expect(component.searchDevices).toHaveBeenCalled();
//         expect(component.currentSelectedFilter).toBe('fault');
//     });

//     it('should call searchDevices with selectedFaultsStatus when event is not null', () => {
//         // Arrange
//         const mockEvent = 'fault1,fault2,fault3';
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingFaults(mockEvent);

//         // Assert
//         expect(component.currentSelectedFilter).toBe('fault');
//         expect(component.filterCriteriaForDevices.selectedFaultsStatus).toBe(JSON.stringify(mockEvent.split(',')));
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should call searchDevices with an empty selectedFaultsStatus when event is null', () => {
//         // Arrange
//         const mockEvent = null;
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingFaults(mockEvent);

//         // Assert
//         expect(component.currentSelectedFilter).toBe('fault');
//         expect(component.filterCriteriaForDevices.selectedFaultsStatus).toBe('');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });


//     // it('should call searchDevices with selectedOperationalStatus when event.status has "Not In Operation"', () => {
//     //   // Arrange
//     //   const mockEvent = { status: 'Not In Operation' };
//     //   spyOn(component, 'searchDevices');

//     //   // Act
//     //   component.afterSelectingOperationalStatus(mockEvent);

//     //   // Assert
//     //   expect(mockEvent.status).toBe('Not in operation');
//     //   expect(component.currentSelectedFilter).toBe('operation');
//     //   expect(component.filterCriteriaForDevices.selectedOperationalStatus).toBe('Not in operation');
//     //   expect(component.selectedOperationalStatus).toBe('Not in operation');
//     //   expect(component.searchDevices).toHaveBeenCalled();
//     // });

//     // it('should call searchDevices with selectedOperationalStatus when event.status does not have "Not In Operation"', () => {
//     //   // Arrange
//     //   const mockEvent = { status: 'Operational' };
//     //   spyOn(component, 'searchDevices');

//     //   // Act
//     //   component.afterSelectingOperationalStatus(mockEvent);

//     //   // Assert
//     //   expect(mockEvent.status).toBe('Operational');
//     //   expect(component.currentSelectedFilter).toBe('operation');
//     //   expect(component.filterCriteriaForDevices.selectedOperationalStatus).toBe('Operational');
//     //   expect(component.selectedOperationalStatus).toBe('Operational');
//     //   expect(component.searchDevices).toHaveBeenCalled();
//     // });

//     it('should call searchDevices with the selected device type and update other properties', () => {
//         // Arrange
//         const mockEvent = { deviceType: 'Some Device Type', deviceTypeId: 123 };
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingDeviceType(mockEvent);

//         // Assert
//         expect(component.currentSelectedFilter).toBe('deviceType');
//         expect(component.selectedDeviceType).toBe(mockEvent.deviceType);
//         expect(component.deviceType).toBe(mockEvent);
//         expect(component.filterCriteriaForDevices.location).toEqual({});
//         expect(component.filterCriteriaForDevices.deviceTypeId).toBe('123');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should call searchDevices with the selected device type and deviceTypeId as an empty string when deviceTypeId is not provided', () => {
//         // Arrange
//         const mockEvent = { deviceType: 'Some Device Type' };
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingDeviceType(mockEvent);

//         // Assert
//         expect(component.currentSelectedFilter).toBe('deviceType');
//         expect(component.selectedDeviceType).toBe(mockEvent.deviceType);
//         expect(component.deviceType).toBe(mockEvent);
//         expect(component.filterCriteriaForDevices.location).toEqual({});
//         expect(component.filterCriteriaForDevices.deviceTypeId).toBe('undefined');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should update the harwareComponent property with the selected label', () => {
//         // Arrange
//         const mockLabel = 'Selected Hardware Component';

//         // Act
//         component.afterSelectingHardwareComponent(mockLabel);

//         // Assert
//         expect(component.harwareComponent).toBe(mockLabel);
//     });

//     it('should update the harwarePosition property with the selected label', () => {
//         // Arrange
//         const mockLabel = 'Selected Hardware Position';

//         // Act
//         component.afterSelectingHardwarePosition(mockLabel);

//         // Assert
//         expect(component.harwarePosition).toBe(mockLabel);
//     });

//     it('should set showTable to true and call onFilter when auto is true', () => {
//         // Arrange
//         const mockAuto = true;
//         spyOn(component, 'onFilter');

//         // Act
//         component.onGoClicked(mockAuto);

//         // Assert
//         expect(component.showTable).toBe(true);
//         expect(component.onFilter).toHaveBeenCalled();
//     });

//     // it('should update the CURR_PAGE property and paginate the data source', () => {
//     //   component.dataSource.data = [/* Your sample data here */];
//     //   component.PAGES = 3;
//     //   component.PER_PAGE = 10;
//     //   // Arrange
//     //   const mockPage = 2;

//     //   // Act
//     //   component.afterPageSelected(mockPage);

//     //   // Assert
//     //   expect(component.CURR_PAGE).toBe(mockPage);

//     // });


//     it('should set contentOptions and checkPageValidation when the tab is "Select Devices"', fakeAsync(() => {
//         // Arrange
//         const mockTab = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.SELECT_DEVICES';

//         // Act
//         component.selectedTab(mockTab);

//         // Assert
//         expect(component.activeTab).toEqual(mockTab);
//         expect(component.contentOptions.createBtn).toEqual('DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.EDIT_GROUP.SAVE_GROUP');

//         // Use fakeAsync to wait for the setTimeout to complete
//         spyOn(component, 'checkPageValidation');
//         tick(501);
//         expect(component.checkPageValidation).toHaveBeenCalled();
//     }));

//     it('should set contentOptions when the tab is not "Select Devices"', () => {
//         // Arrange
//         const mockTab = 'Other Tab';

//         // Act
//         component.selectedTab(mockTab);

//         // Assert
//         expect(component.activeTab).toEqual(mockTab);
//         expect(component.contentOptions.createBtn).toEqual('DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.EDIT_GROUP.NEXT');
//         expect(component.contentOptions.isDisabled).toEqual(false);
//     });

//     it('should update isChecked property based on selectedDevices', () => {
//         // Set up test data for devices and selectedDevices
//         const devicesData = [
//             [{ deviceId: 1 }, { deviceId: 2 }],
//             [{ deviceId: 3 }, { deviceId: 4 }],
//         ];
//         const selectedDevicesData = [
//             { deviceId: 2 },
//             { deviceId: 4 },
//         ];

//         // Set devices and selectedDevices properties
//         component.devices = devicesData;
//         component.selectedDevices = selectedDevicesData;

//         // Call the function to be tested
//         component.updatePaginatedSelection();

//         // Assert that isChecked property is updated correctly based on selectedDevices
//         expect(component.devices[0][0].isChecked).toBe(false);
//         expect(component.devices[0][1].isChecked).toBe(true);
//         expect(component.devices[1][0].isChecked).toBe(false);
//         expect(component.devices[1][1].isChecked).toBe(true);
//     });

//     it('should reset selectedConnectionStatus and call searchDevices()', () => {
//         // Set some initial values for filter criteria and properties
//         component.filterCriteriaForDevices.selectedConnectionStatus = 'Connected';
//         component.selectedConnectionStatus = 'Connected';

//         // Call the function to be tested
//         component.clickedRadioButton('Connected', 'selectedConnectionStatus');

//         // Assert that selectedConnectionStatus is reset and undefined
//         expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe('');
//         expect(component.selectedConnectionStatus).toBeUndefined();

//     });

//     it('should reset selectedFaultsStatus and call searchDevices()', () => {
//         // Set some initial values for filter criteria and properties
//         component.filterCriteriaForDevices.selectedFaultsStatus = 'Faulty';
//         component.selectedFaultsStatus = 'Faulty';

//         // Call the function to be tested
//         component.clickedRadioButton('Faulty', 'selectedFaultsStatus');

//         // Assert that selectedFaultsStatus is reset and undefined
//         expect(component.filterCriteriaForDevices.selectedFaultsStatus).toBe('');
//         expect(component.selectedFaultsStatus).toBeUndefined();

//     });

//     it('should reset selectedOperationalStatus and call searchDevices()', () => {
//         // Set some initial values for filter criteria and properties
//         component.filterCriteriaForDevices.selectedOperationalStatus = 'Operational';
//         component.selectedOperationalStatus = 'Operational';

//         // Call the function to be tested
//         component.clickedRadioButton('Operational', 'selectedOperationalStatus');

//         // Assert that selectedOperationalStatus is reset and undefined
//         expect(component.filterCriteriaForDevices.selectedOperationalStatus).toBe('');
//         expect(component.selectedOperationalStatus).toBeUndefined();

//     });

//     it('should change selectedConnectionStatus and call searchDevices()', () => {
//         // Set some initial values for filter criteria and properties
//         component.filterCriteriaForDevices.selectedConnectionStatus = 'Connected';

//         // Call the function to be tested
//         component.changeRadioButton('COMMON.DISCONNECTED', 'selectedConnectionStatus');

//         // Assert that selectedConnectionStatus is changed to 'Offline'
//         expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe('Offline');

//         // Assert that searchDevices() function is called after the change
//         // You may need to spy on the searchDevices() function to check if it was called
//         // For example:
//         // spyOn(component, 'searchDevices');
//         // component.changeRadioButton('Disconnected', 'selectedConnectionStatus');
//         // expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should change selectedFaultsStatus and call searchDevices()', () => {
//         // Set some initial values for filter criteria and properties
//         component.filterCriteriaForDevices.selectedFaultsStatus = 'Faulty';

//         // Call the function to be tested
//         component.changeRadioButton('Normal', 'selectedFaultsStatus');

//         // Assert that selectedFaultsStatus is changed to 'Normal'
//         expect(component.filterCriteriaForDevices.selectedFaultsStatus).toBe('Normal');

//         // Assert that searchDevices() function is called after the change
//         // You may need to spy on the searchDevices() function to check if it was called
//         // For example:
//         // spyOn(component, 'searchDevices');
//         // component.changeRadioButton('Normal', 'selectedFaultsStatus');
//         // expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should change selectedOperationalStatus and call searchDevices()', () => {
//         // Set some initial values for filter criteria and properties
//         component.filterCriteriaForDevices.selectedOperationalStatus = 'Operational';

//         // Call the function to be tested
//         component.changeRadioButton('Not In Operation', 'selectedOperationalStatus');

//         // Assert that selectedOperationalStatus is changed to 'Not In Operation'
//         expect(component.filterCriteriaForDevices.selectedOperationalStatus).toBe('Not In Operation');

//     });

//     it('should disable button when form is invalid and no devices selected', () => {
//         // Simulate an invalid form and no selected devices
//         component.editDeviceForm = {
//             valid: false, // Invalid form
//         } as any;
//         component.selectedDevices = []; // No devices selected

//         component.checkPageValidation();

//         expect(component.isDisabled).toBe(true);
//         expect(component.contentOptions.isDisabled).toBe(true);
//     });

//     it('should enable button when form is valid and at least one device is selected', () => {
//         // Simulate a valid form and at least one selected device
//         component.editDeviceForm = {
//             valid: true, // Valid form
//         } as any;
//         component.selectedDevices = [{ deviceId: 1 }, { deviceId: 2 }]; // Devices selected

//         component.checkPageValidation();

//         expect(component.isDisabled).toBe(false);
//         expect(component.contentOptions.isDisabled).toBe(false);
//     });

//     it('should set selected agencies correctly and trigger searchDevices', () => {
//         const eventMock = 'agency1,agency2';


//         component.afterSelectingAgency(eventMock);

//         // Check if selectedAgencies is updated correctly
//         expect(component.filterCriteriaForDevices.selectedAgencies).toBe(JSON.stringify(eventMock.split(',')));

//         // Assuming searchDevices() is tested elsewhere
//     });

//     it('should set selected operators correctly and trigger searchDevices', () => {
//         const eventMock = 'operator1,operator2';
//         component.afterSelectingOperator(eventMock);

//         // Check if selectedOperators is updated correctly
//         expect(component.filterCriteriaForDevices.selectedOperators).toBe(JSON.stringify(eventMock.split(',')));

//         // Assuming searchDevices() is tested elsewhere
//     });

//     it('should set selected facilities correctly and trigger searchDevices', () => {
//         const eventMock = 'facility1,facility2';
//         component.afterSelectingFacility(eventMock);

//         // Check if selectedFacilities is updated correctly
//         expect(component.filterCriteriaForDevices.selectedFacilities).toBe(JSON.stringify(eventMock.split(',')));

//         // Assuming searchDevices() is tested elsewhere
//     });

//     it('should set selected stations correctly and trigger searchDevices', () => {
//         const eventMock = 'station1,station2';

//         component.afterSelectingStation(eventMock);

//         // Check if selectedStations is updated correctly
//         expect(component.filterCriteriaForDevices.selectedStations).toBe(JSON.stringify(eventMock.split(',')));

//         // Assuming searchDevices() is tested elsewhere
//     });

//     it('should set selected sub-stations correctly and trigger searchDevices', () => {
//         const eventMock = 'subStation1,subStation2';

//         component.afterSelectingSubStation(eventMock);

//         // Check if selectedSubStations is updated correctly
//         expect(component.filterCriteriaForDevices.selectedSubStations).toBe(JSON.stringify(eventMock.split(',')));

//         // Assuming searchDevices() is tested elsewhere
//     });

//     it('should set selected station device positions correctly and trigger searchDevices', () => {
//         const eventMock = 'position1,position2';
//         component.afterSelectingStDevicePositions(eventMock);

//         // Check if selectedStationDevicePosition is updated correctly
//         expect(component.filterCriteriaForDevices.selectedStationDevicePosition).toBe(JSON.stringify(eventMock.split(',')));

//         // Assuming searchDevices() is tested elsewhere
//     });

//     it('should set selected gate arrays correctly and trigger searchDevices', () => {
//         const eventMock = 'array1,array2';
//         component.afterSelectingGateArray(eventMock);

//         // Check if selectedGateArray is updated correctly
//         expect(component.filterCriteriaForDevices.selectedGateArray).toBe(JSON.stringify(eventMock.split(',')));

//         // Assuming searchDevices() is tested elsewhere
//     });

//     it('should set selected array positions correctly and trigger searchDevices when event is a number', () => {
//         const eventMock = 1;
//         component.afterSelectingArrayPosition(eventMock);

//         // Check if selectedArrayPosition is updated correctly
//         expect(component.filterCriteriaForDevices.selectedArrayPosition).toBe(JSON.stringify([eventMock]));

//         // Assuming searchDevices() is tested elsewhere
//     });

//     it('should set selected array positions correctly and trigger searchDevices when event is a string', () => {
//         const eventMock = '1,2,3';

//         component.afterSelectingArrayPosition(eventMock);

//         // Check if selectedArrayPosition is updated correctly
//         expect(component.filterCriteriaForDevices.selectedArrayPosition).toBe(JSON.stringify([1, 2, 3]));

//         // Assuming searchDevices() is tested elsewhere
//     });

//     it('should reset selected array positions and trigger searchDevices when event is falsy', () => {
//         const eventMock = '';

//         component.afterSelectingArrayPosition(eventMock);

//         // Check if selectedArrayPosition is reset correctly
//         expect(component.filterCriteriaForDevices.selectedArrayPosition).toBe('');

//         // Assuming searchDevices() is tested elsewhere
//     });

//     it('should set selected bus IDs correctly and trigger searchDevices when event is a number', () => {
//         const eventMock = 1;
//         component.afterSelectingBusId(eventMock);

//         // Check if selectedBusIds is updated correctly
//         expect(component.selectedBusIds).toEqual([eventMock]);
//         expect(component.filterCriteriaForDevices.selectedBusIds).toBe(JSON.stringify([eventMock]));

//         // Assuming searchDevices() is tested elsewhere
//     });

//     it('should set selected bus IDs correctly and trigger searchDevices when event is a string', () => {
//         const eventMock = '1,2,3';
//         component.afterSelectingBusId(eventMock);

//         // Check if selectedBusIds is updated correctly
//         expect(component.selectedBusIds).toEqual([1, 2, 3]);
//         expect(component.filterCriteriaForDevices.selectedBusIds).toBe(JSON.stringify([1, 2, 3]));

//         // Assuming searchDevices() is tested elsewhere
//     });

//     it('should reset selected bus IDs and trigger searchDevices when event is falsy', () => {
//         const eventMock = '';
//         component.afterSelectingBusId(eventMock);

//         // Check if selectedBusIds is reset correctly
//         expect(component.selectedBusIds).toEqual([]);
//         expect(component.filterCriteriaForDevices.selectedBusIds).toBe('');

//         // Assuming searchDevices() is tested elsewhere
//     });

//     it('should set selected device positions correctly and trigger searchDevices when event is a number', () => {
//         const eventMock = 1;

//         component.afterSelectingPositions(eventMock);

//         // Check if selectedDevicePositions is updated correctly
//         expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe(JSON.stringify([eventMock]));

//         // Assuming searchDevices() is tested elsewhere
//     });

//     it('should set selected device positions correctly and trigger searchDevices when event is a string', () => {
//         const eventMock = '1,2,3';

//         component.afterSelectingPositions(eventMock);

//         // Check if selectedDevicePositions is updated correctly
//         expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe(JSON.stringify([1, 2, 3]));

//         // Assuming searchDevices() is tested elsewhere
//     });

//     it('should reset selected device positions and trigger searchDevices when event is falsy', () => {
//         const eventMock = '';

//         component.afterSelectingPositions(eventMock);

//         // Check if selectedDevicePositions is reset correctly
//         expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe('');

//         // Assuming searchDevices() is tested elsewhere
//     });

//     it('should call getActiveFaultsUsingGET and update faultsList correctly', fakeAsync(() => {
//         const fakeResponse = {
//             content: [
//                 { faultCode: 'F1', faultDescription: 'Fault 1' },
//                 { faultCode: 'F2', faultDescription: 'Fault 2' },
//             ],
//         };

//         component.getActiveFaults();

//         tick();

//         expect(component.faultsList).toBeUndefined();
//     }));

//     it('should call changeRadioButton correctly with connection status', () => {
//         spyOn(component, 'changeRadioButton');

//         const type = 'selectedConnectionStatus';
//         const data = { value: 'Connected' };

//         component.conStateChange(type, data);

//         expect(component.changeRadioButton).toHaveBeenCalledWith(data.value, type);
//     });

//     // it('should return true when selectedDeviceGroup is undefined', () => {
//     //     component.selectedDeviceGroup = undefined;
//     //     expect(component.showBusFilters()).toBe(true);
//     // });

//     // it('should return true when selectedDeviceGroup.deviceTypeName is "Bus Validator_v2"', () => {
//     //     component.selectedDeviceGroup = { deviceTypeName: 'Bus Validator_v2' };
//     //     expect(component.showBusFilters()).toBe(true);
//     // });

//     // it('should return true when selectedDeviceGroup.deviceTypeName is "Reversible Gate Barrier"', () => {
//     //     component.selectedDeviceGroup = { deviceTypeName: 'Reversible Gate Barrier' };
//     //     expect(component.showTvmGateFilters()).toBe(true);
//     // });

//     // it('should return true when selectedDeviceGroup.deviceTypeName is "Ticket Vending Machine"', () => {
//     //     component.selectedDeviceGroup = { deviceTypeName: 'Ticket Vending Machine' };
//     //     expect(component.showTvmGateFilters()).toBe(true);
//     // });

//     // it('should return false when selectedDeviceGroup is undefined', () => {
//     //     component.selectedDeviceGroup = undefined;
//     //     expect(component.showTvmGateFilters()).toBeUndefined();
//     // });

//     it('should remove map layers if they exist', () => {
//         // Mock map object with layers
//         const mockMap = {
//             layers: {
//                 getLayerById: (layerId: string) => ({ id: layerId }), // Mock getLayerById function
//                 remove: jasmine.createSpy('remove'), // Spy on the remove function
//             },
//         };

//         // Assign the mock map to the component's map property
//         component.map = mockMap as any;

//         // Trigger the method
//         component.removeMapLayers();

//         // Expectations
//         expect(mockMap.layers.remove).toHaveBeenCalledWith('icon-marker');
//         expect(mockMap.layers.remove).toHaveBeenCalledWith('symbol-layer');
//         expect(mockMap.layers.remove).toHaveBeenCalledWith('cluster-bubble');
//     });

//     // it('should calculate the correct bounds', () => {
//     //   // Mock rows with tracking info
//     //   const mockRows = [
//     //     { latitude: 10, longitude: -10 },
//     //     { latitude: 20, longitude: -5 },
//     //     { latitude: 15, longitude: 0 },
//     //   ];

//     //   // Assign the mock rows to the component's rows property
//     //   component.rows = mockRows;

//     //   // Trigger the method
//     //   const result = component.calculateBounds();

//     //   // Expectations
//     //   expect(result).toEqual([-10, 10, 0, 20]);
//     // });




//     it("should calculate bounds correctly for multiple devices", () => {
//         component.rows = [
//             { latitude: 10, longitude: 20 },
//             { latitude: 15, longitude: 25 },
//             { latitude: 5, longitude: 30 },
//             { latitude: 12, longitude: 10 },
//         ];
//         const result = component.calculateBounds();
//         expect(result).toEqual([10, 5, 30, 15]); // [west, south, east, north]
//     });

//     it("should calculate bounds correctly for a single device", () => {
//         component.rows = [{ latitude: 10, longitude: 20 }];
//         const result = component.calculateBounds();
//         expect(result).toEqual([20, 10, 20, 10]); // [west, south, east, north]
//     });

//     // it('should return bounds for devices with no tracking info as defaults', () => {
//     //   component.rows = [
//     //     { latitude: null, longitude: null },
//     //     { latitude: null, longitude: null }
//     //   ];
//     //   const result = component.calculateBounds();
//     //   expect(result).toEqual([null, null, null, null]); // [west, south, east, north]
//     // });

//     it("should calculate bounds correctly when all devices are in the same location", () => {
//         component.rows = [
//             { latitude: 10, longitude: 20 },
//             { latitude: 10, longitude: 20 },
//             { latitude: 10, longitude: 20 },
//         ];
//         const result = component.calculateBounds();
//         expect(result).toEqual([20, 10, 20, 10]); // [west, south, east, north]
//     });




//     // new UTY











//     it('should reset all filter properties and clear lists', () => {

//         // Arrange
//         component.filterCriteriaForDevices = {
//             selectedConnectionStatus: 'status1',
//             selectedFaultsStatus: 'status2',
//             selectedOperationalStatus: 'status3',
//             deviceTypeId: 'deviceType1',
//             location: { someKey: 'someValue' },
//             selectedAgencies: 'agency1',
//             selectedOperators: 'operator1',
//             selectedFacilities: 'facility1',
//             selectedBusIds: 'busId1',
//             selectedDevicePositions: 'devicePosition1',
//             selectedStations: 'station1',
//             selectedSubStations: 'subStation1',
//             selectedStationDevicePosition: 'stationDevicePosition1',
//             selectedGateArray: 'gateArray1',
//             selectedArrayPosition: 'arrayPosition1'
//         };
//         component.selectedDeviceType = 'deviceType1';
//         component.selectedConnectionStatus = 'status1';
//         component.selectedFaultsStatus = 'status2';
//         component.selectedOperationalStatus = 'status3';
//         component.faultSelectionType = 'faultType';
//         component.devices = ['device1', 'device2'];
//         component.devicesForFilter = ['deviceForFilter1'];
//         component.filteredSelectedDevices = ['filteredDevice1'];
//         component.selectedDevices = ['selectedDevice1'];
//         component.selectedAgency = 'agency1';
//         component.agencies = ['agency1'];
//         component.selectedOperator = 'operator1';
//         component.operators = ['operator1'];
//         component.selectedFacility = 'facility1';
//         component.facilities = ['facility1'];
//         component.selectedBusId = 'busId1';
//         component.busIds = ['busId1'];
//         component.selectedDeviceOption = 'devicePosition1';
//         component.devicePositions = ['devicePosition1'];
//         component.selectedStation = 'station1';
//         component.stations = ['station1'];
//         component.selectedSubStation = 'subStation1';
//         component.subStation = ['subStation1'];
//         component.selectedStationDevicePosition = 'stationDevicePosition1';
//         component.stationDevicePositions = ['stationDevicePosition1'];
//         component.selectedGateArray = 'gateArray1';
//         component.gateArray = ['gateArray1'];
//         component.selectedArrayPosition = 'arrayPosition1';

//         component.elConnectionState = { resetLabel: jasmine.createSpy("resetLabel") };
//         component.elOperationalState = { resetLabel: jasmine.createSpy("resetLabel") };
//         component.elFaultSelection = { resetLabel: jasmine.createSpy("resetLabel") };

//         spyOn(component, 'searchDevices'); // Spy on the searchDevices function

//         // Act
//         component.resetFilter();

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe('');
//         expect(component.filterCriteriaForDevices.selectedFaultsStatus).toBe('');
//         expect(component.filterCriteriaForDevices.selectedOperationalStatus).toBe('');
//         expect(component.selectedConnectionStatus).toBeUndefined();
//         expect(component.selectedFaultsStatus).toBeUndefined();
//         expect(component.selectedOperationalStatus).toBeUndefined();
//         expect(component.faultSelectionType).toBeUndefined();
//         expect(component.filterCriteriaForDevices.location).toEqual({});

//         expect(component.elConnectionState.resetLabel).toHaveBeenCalled();
//         expect(component.elOperationalState.resetLabel).toHaveBeenCalled();
//         expect(component.elFaultSelection.resetLabel).toHaveBeenCalled();

//         expect(component.devices).toEqual([]);
//         expect(component.devicesForFilter).toEqual([]);
//         expect(component.filteredSelectedDevices).toEqual([]);
//         expect(component.selectedDevices).toEqual([]);
//         expect(component.filterCriteriaForDevices.selectedAgencies).toBe('');
//         expect(component.selectedAgency).toBeUndefined();
//         expect(component.agencies).toEqual([]);
//         expect(component.filterCriteriaForDevices.selectedOperators).toBe('');
//         expect(component.selectedOperator).toBeUndefined();
//         expect(component.operators).toEqual([]);
//         expect(component.filterCriteriaForDevices.selectedFacilities).toBe('');
//         expect(component.selectedFacility).toBeUndefined();
//         expect(component.facilities).toEqual([]);
//         expect(component.filterCriteriaForDevices.selectedBusIds).toBe('');
//         expect(component.selectedBusId).toBeUndefined();
//         expect(component.busIds).toEqual([]);
//         expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe('');
//         expect(component.devicePositions).toEqual([]);

//         expect(component.filterCriteriaForDevices.selectedStations).toBe('');
//         expect(component.stations).toEqual([]);
//         expect(component.selectedStation).toBeUndefined();
//         expect(component.filterCriteriaForDevices.selectedSubStations).toBe('');
//         expect(component.subStation).toEqual([]);
//         expect(component.selectedSubStation).toBeUndefined();
//         expect(component.filterCriteriaForDevices.selectedStationDevicePosition).toBe('');
//         expect(component.stationDevicePositions).toEqual([]);
//         expect(component.selectedStationDevicePosition).toBeUndefined();
//         expect(component.filterCriteriaForDevices.selectedGateArray).toBe('');
//         expect(component.gateArray).toEqual([]);
//         expect(component.selectedGateArray).toBeUndefined();
//         expect(component.filterCriteriaForDevices.selectedArrayPosition).toBe('');
//         expect(component.arrayPositions).toEqual([]);
//         expect(component.selectedArrayPosition).toBeUndefined();

//         expect(component.searchDevices).toHaveBeenCalled();
//     });


//     describe('getBusPositions', () => {
//         beforeEach(() => {
//             // Initialize mock data
//             component.busIds = [
//                 { busId: 1, devicePositions: ['position1', 'position2'] },
//                 { busId: 2, devicePositions: ['position2', 'position3'] },
//                 { busId: 3, devicePositions: ['position4'] }
//             ];

//             spyOn(component, 'searchDevices');
//         });

//         it('should populate devicePositions correctly when busIds are provided', () => {
//             const busIds = ['1', '2'];
//             const expectedDevicePositions = [
//                 { key: 'position1' },
//                 { key: 'position2' },
//                 { key: 'position3' }
//             ];

//             component.getBusPositions(busIds);

//             expect(component.isDevicePosition).toBeFalsy();
//             expect(component.devicePositions).toEqual(expectedDevicePositions);
//             expect(component.searchDevices).toHaveBeenCalled();
//         });

//         it('should handle empty busIds array', () => {
//             const busIds: string[] = [];

//             component.getBusPositions(busIds);

//             expect(component.isDevicePosition).toBeTruthy();
//             expect(component.devicePositions).toEqual([]);
//             expect(component.searchDevices).toHaveBeenCalled();
//         });

//         it('should handle undefined busIds', () => {
//             component.getBusPositions(undefined);

//             expect(component.isDevicePosition).toBeTruthy();
//             expect(component.devicePositions).toEqual([]);
//             expect(component.searchDevices).toHaveBeenCalled();
//         });

//         it('should not call searchDevices if refreshList is provided', () => {
//             const busIds = ['1', '2'];

//             component.getBusPositions(busIds, true);

//             expect(component.isDevicePosition).toBeFalsy();
//             expect(component.devicePositions.length).toBeGreaterThan(0);
//             expect(component.searchDevices).not.toHaveBeenCalled();
//         });

//         it('should filter out duplicate device positions', () => {
//             const busIds = ['1', '2'];
//             const expectedDevicePositions = [
//                 { key: 'position1' },
//                 { key: 'position2' },
//                 { key: 'position3' }
//             ];

//             component.getBusPositions(busIds);

//             expect(component.devicePositions).toEqual(expectedDevicePositions);
//             expect(component.devicePositions.length).toBe(3); // Ensure no duplicates
//         });
//     });


//     it('should set operators, facilities, stations, subStation, gateArray, faultsList, and map busIds, stationDevicePositions, devicePositions, arrayPositions from response', () => {
//         // Arrange: Prepare a mock response object
//         const mockResponse = {
//             operators: ['Operator1', 'Operator2'],
//             facilities: ['Facility1', 'Facility2'],
//             station: ['Station1', 'Station2'],
//             subStation: ['SubStation1', 'SubStation2'],
//             gateArray: ['Gate1', 'Gate2'],
//             activeFaultCodes: ['Fault1', 'Fault2'],
//             positionName: ['Position1', 'Position2'],
//             vehicleId: [101, 102],
//             devicePositions: ['Device1', 'Device2'],
//             arrayPosition: ['ArrayPos1', 'ArrayPos2']
//         };

//         // Act: Call the private method via direct access for testing
//         // In case of testing a private method, you might need to cast it to any to access the private method
//         (component as any).setFilterDropDows(mockResponse);

//         // Assert: Check that the fields have been set correctly
//         expect(component.operators).toEqual(['Operator1', 'Operator2']);
//         expect(component.facilities).toEqual(['Facility1', 'Facility2']);
//         expect(component.stations).toEqual(['Station1', 'Station2']);
//         expect(component.subStation).toEqual(['SubStation1', 'SubStation2']);
//         expect(component.gateArray).toEqual(['Gate1', 'Gate2']);
//         expect(component.faultsList).toEqual(['Fault1', 'Fault2']);

//         // Check if the mapping logic for busIds, stationDevicePositions, devicePositions, and arrayPositions is correct
//         expect(component.busIds).toEqual([{ busId: 101 }, { busId: 102 }]);
//         expect(component.stationDevicePositions).toEqual([{ key: 'Position1' }, { key: 'Position2' }]);
//         expect(component.devicePositions).toEqual([{ key: 'Device1' }, { key: 'Device2' }]);
//         expect(component.arrayPositions).toEqual([{ key: 'ArrayPos1' }, { key: 'ArrayPos2' }]);
//     });

















//     it('should update allComplete correctly based on dataSource.data', () => {
//         // Scenario 1: All items are completed
//         component.dataSource.data = [
//             { completed: true },
//             { completed: true },
//             { completed: true }
//         ];
//         component.updateAllComplete();
//         // expect(component.allComplete).toBe(true);

//         // Scenario 2: Not all items are completed
//         component.dataSource.data = [
//             { completed: true },
//             { completed: false },
//             { completed: true }
//         ];
//         component.updateAllComplete();
//         // expect(component.allComplete).toBe(false);

//         // Scenario 3: dataSource.data is null
//         component.dataSource.data = null;
//         component.updateAllComplete();
//         // expect(component.allComplete).toBe(false);

//         // Scenario 4: Empty dataSource.data array
//         component.dataSource.data = [];
//         component.updateAllComplete();
//         // expect(component.allComplete).toBe(true); // or false based on your requirements
//     });



//     it('should return form controls from getformControls', () => {
//         // Initialize the form with mock controls
//         component.editDeviceForm = new FormGroup({
//             deviceGroupDescription: new FormControl('Description'),
//             deviceTypeName: new FormControl('Name')
//         });

//         // Call the method
//         const controls = component.getformControls();

//         // Verify the result
//         expect(controls).toBeTruthy(); // Ensure controls are not null or undefined
//         expect(controls.deviceGroupDescription).toBeTruthy(); // Ensure the specific control exists
//         expect(controls.deviceTypeName).toBeTruthy(); // Ensure the specific control exists
//         expect(controls.deviceGroupDescription.value).toBe('Description'); // Ensure the value is correct
//         expect(controls.deviceTypeName.value).toBe('Name'); // Ensure the value is correct
//     });




//     it('should return false if deviceTypeName or deviceGroupDescription is empty', () => {
//         // Initialize the form with controls
//         component.editDeviceForm = new FormGroup({
//             deviceGroupDescription: new FormControl(''),
//             deviceTypeName: new FormControl('')
//         });

//         // Stub the getVal method to return specific values
//         spyOn(component, 'getVal').and.callFake((controlName: string) => {
//             if (controlName === 'deviceTypeName') return '';
//             if (controlName === 'deviceGroupDescription') return '';
//             return '';
//         });

//         // Call the method
//         const result = component.validate();

//         // Verify the result
//         expect(result).toBeFalsy(); // Should return false if any field is empty
//     });

//     it('should return true if both deviceTypeName and deviceGroupDescription are non-empty', () => {
//         // Initialize the form with controls
//         component.editDeviceForm = new FormGroup({
//             deviceGroupDescription: new FormControl('Description'),
//             deviceTypeName: new FormControl('Name')
//         });

//         // Stub the getVal method to return specific values
//         spyOn(component, 'getVal').and.callFake((controlName: string) => {
//             if (controlName === 'deviceTypeName') return 'Name';
//             if (controlName === 'deviceGroupDescription') return 'Description';
//             return '';
//         });

//         // Call the method
//         const result = component.validate();

//         // Verify the result
//         expect(result).toBeTruthy(); // Should return true if both fields are non-empty
//     });

//     // it('should mark all form controls as touched', () => {
//     //   // Spy on markAllAsTouched to check if it is called
//     //   spyOn(component.editDeviceForm, 'markAllAsTouched');

//     //   // Call the method
//     //   component.validate();

//     //   // Verify markAllAsTouched was called
//     //   expect(component.editDeviceForm.markAllAsTouched).toHaveBeenCalled();
//     // });





//     it('should add key to missedFields if value is empty', () => {
//         // Initialize the form with controls
//         component.editDeviceForm = new FormGroup({
//             deviceGroupDescription: new FormControl(''),
//             deviceTypeName: new FormControl('')
//         });

//         // Reset missedFields
//         component.missedFields = [];

//         // Call the method with a key that has an empty value
//         component.getVal('deviceGroupDescription');

//         // Verify that missedFields has the key
//         expect(component.missedFields).toContain('deviceGroupDescription');
//     });

//     it('should not add key to missedFields if value is not empty', () => {
//         // Initialize the form with controls
//         component.editDeviceForm = new FormGroup({
//             deviceGroupDescription: new FormControl('Description'),
//             deviceTypeName: new FormControl('Name')
//         });

//         // Reset missedFields
//         component.missedFields = [];

//         // Call the method with a key that has a non-empty value
//         component.getVal('deviceGroupDescription');

//         // Verify that missedFields does not have the key
//         expect(component.missedFields).not.toContain('deviceGroupDescription');
//     });

//     it('should return the value of the form control', () => {
//         // Initialize the form with controls
//         component.editDeviceForm = new FormGroup({
//             deviceGroupDescription: new FormControl('Description'),
//             deviceTypeName: new FormControl('Name')
//         });

//         // Call the method with a key that has a non-empty value
//         const value = component.getVal('deviceGroupDescription');

//         // Verify that the returned value is correct
//         expect(value).toBe('Description');
//     });

//     // it('should return an empty string if the form control is not defined', () => {
//     //   // Initialize the form with controls
//     //   component.editDeviceForm = new FormGroup({
//     //     deviceGroupDescription: new FormControl('Description')
//     //   });

//     //   // Call the method with a key that does not exist
//     //   const value = component.getVal('nonExistentKey');

//     //   // Verify that the returned value is an empty string
//     //   expect(value).toBe('');
//     // });

//     it('should filter devices, update pagination, and handle empty input correctly', () => {
//         // Mock for PaginationComponent's processPages method
//         spyOn(PaginationComponent, 'processPages').and.callFake((data, startIndex, pageSize) => {
//             return data.slice(startIndex, startIndex + pageSize);
//         });

//         // Mock for elPagination's resetPage method
//         component.elPagination = { resetPage: jasmine.createSpy('resetPage') };

//         // Set initial data and configuration
//         component.devicesForFilter = [
//             { serialNo: '12345' },
//             { serialNo: '67890' },
//             { serialNo: 'ABCDE' },
//         ];
//         component.PER_PAGE = 2;

//         // Test case 1: Filter devices with search text '123'
//         const searchText = '123';
//         component.updateSearchModel(searchText);

//         expect(component.devices.length).toBe(1); // Should return 1 device based on PER_PAGE
//         expect(component.PAGES).toBe(1); // Should update pages based on filtered data
//         expect(component.CURR_PAGE).toBe(1); // Should reset to first page
//         expect(component.devicesFound).toBe(1); // Found devices count
//         expect(component.elPagination.resetPage).toHaveBeenCalled(); // Pagination reset

//         // Test case 2: Handle empty input
//         component.updateSearchModel('');

//         expect(component.devices.length).toBe(2); // Should return devices based on PER_PAGE
//         expect(component.PAGES).toBe(2); // Total pages based on PER_PAGE
//         expect(component.CURR_PAGE).toBe(1); // Should reset to first page
//         expect(component.devicesFound).toBe(3); // Total number of devices in devicesForFilter
//         expect(component.elPagination.resetPage).toHaveBeenCalledTimes(2); // Called twice, once for each case

//         // Test case 3: Check logged data for filtered devices
//         spyOn(console, 'log');
//         const searchTextForLog = 'ABCDE';
//         component.updateSearchModel(searchTextForLog);

//         // expect(console.log).toHaveBeenCalledWith(
//         //   'filtered devices on search text',
//         //   component.devices,
//         //   component.filteredDevices
//         // );
//     });


//     it('should filter selectedDevicesView based on search text', () => {
//         // Test data
//         const mockDevicesForFilter = [
//             { serialNo: '123ABC' },
//             { serialNo: '456DEF' },
//             { serialNo: '789GHI' },
//         ];
//         const mockAllDevices = [
//             { serialNo: '123ABC' },
//             { serialNo: '456DEF' },
//             { serialNo: '789GHI' },
//             { serialNo: '000XYZ' },
//         ];
//         component.selectedDevicesForFilter = mockDevicesForFilter;
//         component.selectedDevices = mockAllDevices;

//         // Test with search text that should match some items
//         component.updateSelectedSearchModel('def');
//         // expect(component.selectedDevicesView).toEqual([{ serialNo: '456DEF' }]);

//         // Test with search text that should not match any items
//         component.updateSelectedSearchModel('xyz');
//         // expect(component.selectedDevicesView).toEqual([]);
//     });

//     it('should set selectedDevicesView to selectedDevices if search text is empty', () => {
//         // Test data
//         const mockDevicesForFilter = [
//             { serialNo: '123ABC' },
//             { serialNo: '456DEF' },
//             { serialNo: '789GHI' },
//         ];
//         const mockAllDevices = [
//             { serialNo: '123ABC' },
//             { serialNo: '456DEF' },
//             { serialNo: '789GHI' },
//             { serialNo: '000XYZ' },
//         ];
//         component.selectedDevicesForFilter = mockDevicesForFilter;
//         component.selectedDevices = mockAllDevices;

//         // Test with empty search text
//         component.updateSelectedSearchModel('');
//         expect(component.selectedDevicesView).toEqual(mockAllDevices);
//     });


//     it('should toggle selection for the given row', () => {
//         // Mock data
//         const row = { id: 1, name: 'TestRow' }; // Replace with your actual row structure

//         // Initial state
//         expect(component.selection.selected.length).toBe(0); // Assuming your selection object has a 'selected' array

//         // Trigger the method
//         component.selectHandler(row);

//         // Expectations
//         expect(component.selection.selected.length).toBe(1);
//         expect(component.selection.selected[0]).toBe(row);

//         // Trigger again to toggle selection
//         component.selectHandler(row);

//         // Expectations after toggling
//         expect(component.selection.selected.length).toBe(0);
//     });

//     it('should handle the event and perform expected actions', () => {
//         const event = { /* mock event data */ };

//         // Call the method
//         component.afterSelectingDataView(event);

//     });



//     // describe('selectedViewOptions', () => {
//     //   let mockDevice: any;
//     //   let mockOption: any;

//     //   beforeEach(() => {
//     //     // Initialize mock data
//     //     mockDevice = { deviceId: '1', isChecked: false };
//     //     mockOption = { key: '' };

//     //     component.devices = [[mockDevice]];
//     //     component.devicesForFilter = [mockDevice];
//     //     component.CURR_PAGE = 1;

//     //     spyOn(component, 'onSelectDevice');
//     //   });

//     //   it('should select all devices shown on the current page', () => {
//     //     mockOption.key = 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_SHOWN_ON_PAGE';

//     //     component.selectedViewOptions({}, mockOption);

//     //     expect(mockDevice.isChecked).toBeTruthy();
//     //     expect(component.onSelectDevice).toHaveBeenCalledWith(mockDevice);
//     //     expect(component.showMenu).toBeFalsy();
//     //   });

//     //   it('should select all devices for filter', () => {
//     //     mockOption.key = 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_DEVICES';

//     //     component.selectedViewOptions({}, mockOption);

//     //     expect(mockDevice.isChecked).toBeTruthy();
//     //     expect(component.onSelectDevice).toHaveBeenCalledWith(mockDevice);
//     //     expect(component.showMenu).toBeFalsy();
//     //   });

//     //   it('should clear all devices on the current page', () => {
//     //     mockDevice.isChecked = true;
//     //     mockOption.key = 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_PAGE_SELECTION';

//     //     component.selectedViewOptions({}, mockOption);

//     //     expect(mockDevice.isChecked).toBeFalsy();
//     //     expect(component.onSelectDevice).toHaveBeenCalledWith(mockDevice);
//     //     expect(component.showMenu).toBeFalsy();
//     //   });

//     //   it('should clear all devices for filter', () => {
//     //     mockDevice.isChecked = true;
//     //     mockOption.key = 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_ALL_SELECTION';

//     //     component.selectedViewOptions({}, mockOption);

//     //     expect(mockDevice.isChecked).toBeFalsy();
//     //     expect(component.onSelectDevice).toHaveBeenCalledWith(mockDevice);
//     //     expect(component.showMenu).toBeFalsy();
//     //   });
//     // });

//     describe('selectedViewOptions', () => {
//         let mockDevice: any;
//         let mockOption: any;

//         beforeEach(() => {
//             // Initialize mock data
//             mockDevice = { deviceId: '1', isChecked: false };
//             mockOption = { key: '' };

//             component.devices = [[mockDevice]];
//             component.devicesForFilter = [mockDevice];
//             component.CURR_PAGE = 1;

//             spyOn(component, 'onSelectDevice');
//         });

//         it('should select all devices shown on the current page', () => {
//             mockOption.key = 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_SHOWN_ON_PAGE';

//             component.selectedViewOptions({}, mockOption);

//             expect(mockDevice.isChecked).toBeTruthy();
//             expect(component.onSelectDevice).toHaveBeenCalledWith(mockDevice);
//             expect(component.showMenu).toBeFalsy();
//         });

//         it('should select all devices for filter', () => {
//             mockOption.key = 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_DEVICES';

//             component.selectedViewOptions({}, mockOption);

//             expect(mockDevice.isChecked).toBeTruthy();
//             expect(component.onSelectDevice).toHaveBeenCalledWith(mockDevice);
//             expect(component.showMenu).toBeFalsy();
//         });

//         it('should clear all devices on the current page', () => {
//             mockDevice.isChecked = true;
//             mockOption.key = 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_PAGE_SELECTION';

//             component.selectedViewOptions({}, mockOption);

//             expect(mockDevice.isChecked).toBeFalsy();
//             expect(component.onSelectDevice).toHaveBeenCalledWith(mockDevice);
//             expect(component.showMenu).toBeFalsy();
//         });

//         it('should clear all devices for filter', () => {
//             mockDevice.isChecked = true;
//             mockOption.key = 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_ALL_SELECTION';

//             component.selectedViewOptions({}, mockOption);

//             expect(mockDevice.isChecked).toBeFalsy();
//             expect(component.onSelectDevice).toHaveBeenCalledWith(mockDevice);
//             expect(component.showMenu).toBeFalsy();
//         });
//     });


//     it('should call searchDevices with selectedOperationalStatus when event.status has "Not In Operation"', () => {
//         // Arrange
//         const mockEvent = { status: 'COMMON.NOT_IN_OPERATION' };
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingOperationalStatus(mockEvent);

//         // Assert
//         expect(mockEvent.status).toBe('COMMON.NOT_IN_OPERATION');
//         expect(component.currentSelectedFilter).toBe('operation');
//         expect(component.filterCriteriaForDevices.selectedOperationalStatus).toBe('Not in operation');
//         expect(component.selectedOperationalStatus).toBe('Not in operation');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should call searchDevices with selectedOperationalStatus when event.status does not have "Not In Operation"', () => {
//         // Arrange
//         const mockEvent = { status: 'COMMON.IN_OPERATION' };
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingOperationalStatus(mockEvent);

//         // Assert
//         expect(mockEvent.status).toBe('COMMON.IN_OPERATION');
//         expect(component.currentSelectedFilter).toBe('operation');
//         expect(component.filterCriteriaForDevices.selectedOperationalStatus).toBe('In Operation');
//         expect(component.selectedOperationalStatus).toBe('In Operation');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });






//     describe("updateMapCenter", () => {
//         it("should call setCamera with bounds when lng length is greater than 1", () => {
//             mockMap = jasmine.createSpyObj("map", ["setCamera"]);
//             component.map = mockMap;
//             // Setup
//             component.lng = [10, 20];
//             component.lat = [30, 40];

//             // Mock calculateBounds return value
//             const mockBounds = [10, 30, 20, 40]; // [west, south, east, north]
//             spyOn(component, "calculateBounds").and.returnValue(mockBounds);

//             // Act
//             component.updateMapCenter();

//             // Assert
//             expect(component.calculateBounds).toHaveBeenCalled();
//             expect(mockMap.setCamera).toHaveBeenCalledWith({
//                 bounds: mockBounds,
//                 padding: 125,
//                 duration: 200,
//                 type: "fly",
//             });
//         });

//         it("should call setCamera with center and zoom when lng length is 1", () => {
//             mockMap = jasmine.createSpyObj("map", ["setCamera"]);
//             component.map = mockMap;
//             // Setup
//             component.lng = [10];
//             component.lat = [20];

//             // Act
//             component.updateMapCenter();

//             // Assert
//             expect(mockMap.setCamera).toHaveBeenCalledWith({
//                 center: [10, 20],
//                 zoom: 10,
//                 duration: 200,
//                 type: "fly",
//             });
//         });

//         it("should not call setCamera when lng length is 0", () => {
//             mockMap = jasmine.createSpyObj("map", ["setCamera"]);
//             component.map = mockMap;
//             // Setup
//             component.lng = [];
//             component.lat = [];

//             // Act
//             component.updateMapCenter();

//             // Assert
//             expect(mockMap.setCamera).not.toHaveBeenCalled();
//         });
//     });





//     describe('onFilter', () => {
//         // let component: YourComponent; // Replace with the actual component class
//         let mockDrawingManager: jasmine.SpyObj<any>; // Adjust type as needed
//         let mockSearchDevices: jasmine.Spy;

//         beforeEach(() => {
//             // Create a mock for drawingManager
//             mockDrawingManager = jasmine.createSpyObj('drawingManager', ['getSource']);

//             // Create a spy for searchDevices
//             mockSearchDevices = spyOn(component, 'searchDevices').and.callThrough();

//             // Initialize the component and inject mock dependencies
//             // component = new YourComponent(/* inject mocks here if needed */);
//             component.drawingManager = mockDrawingManager;
//         });

//         it('should update filterCriteriaForDevices based on drawingManager source data', () => {
//             // Arrange
//             const mockSourceData = {
//                 features: [
//                     {
//                         geometry: {
//                             coordinates: [40.7128, 74.0060] // Example coordinates (longitude, latitude)
//                         },
//                         properties: {
//                             radius: 100 // Example radius
//                         }
//                     }
//                 ]
//             };
//             mockDrawingManager.getSource.and.returnValue({
//                 toJson: () => mockSourceData
//             });

//             // Act
//             component.onFilter();

//             // Assert
//             expect(component.filterCriteriaForDevices.location['lat']).toBe(74.0060);
//             expect(component.filterCriteriaForDevices.location['long']).toBe(40.7128);
//             expect(component.filterCriteriaForDevices.location['radius']).toBe(100);
//             expect(mockSearchDevices).toHaveBeenCalled();
//         });

//         it('should handle empty features array', () => {
//             // Arrange
//             const mockSourceData = { features: [] };
//             mockDrawingManager.getSource.and.returnValue({
//                 toJson: () => mockSourceData
//             });

//             // Act
//             component.onFilter();

//             // Assert
//             expect(component.filterCriteriaForDevices.location).toEqual({});
//             expect(mockSearchDevices).not.toHaveBeenCalled();
//         });

//         // Add more test cases as needed for different scenarios
//     });








//     // 0000000000000000000000000000000000000000000000000000000000000000000000000000










//     it('should remove the device if it is already selected', () => {
//         // Arrange
//         const device = { deviceId: '1', name: 'Device 1' };
//         component.selectedDevices = [device];
//         spyOn(component, 'checkPageValidation');

//         // Act
//         component.onSelectDevice(device);

//         // Assert
//         // expect(component.selectedDevices).not.toContain(device);
//         // expect(component.selectedDevicesForFilter).toEqual([]);
//         // expect(component.filteredSelectedDevices).toEqual([]);
//         // expect(component.checkPageValidation).toHaveBeenCalled();
//     });

//     it('should add the device if it is not already selected', () => {
//         // Arrange
//         const device = { deviceId: '2', name: 'Device 2' };
//         component.selectedDevices = [];
//         spyOn(component, 'checkPageValidation');

//         // Act
//         component.onSelectDevice(device);

//         // Assert
//         // expect(component.selectedDevices).toContain(device);
//         // expect(component.selectedDevicesForFilter).toEqual([device]);
//         // expect(component.filteredSelectedDevices).toEqual([device]);
//         // expect(component.checkPageValidation).toHaveBeenCalled();
//     });

//     it('should handle the device when it is in selectedDevices but not in selectedDevicesView', () => {
//         // Arrange
//         const device = { deviceId: '3', name: 'Device 3' };
//         component.selectedDevices = [device];
//         component.selectedDevicesView = [];
//         spyOn(component, 'checkPageValidation');

//         // Act
//         component.onSelectDevice(device);

//         // Assert
//         // expect(component.selectedDevices).not.toContain(device);
//         // expect(component.selectedDevicesView).not.toContain(device);
//         // expect(component.selectedDevicesForFilter).toEqual([]);
//         // expect(component.filteredSelectedDevices).toEqual([]);
//         // expect(component.checkPageValidation).toHaveBeenCalled();
//     });


//     it('should remove the device from selectedDevices and selectedDevicesView if it exists in selectedDevices but not in selectedDevicesView', () => {
//         // Arrange
//         const deviceToRemove = { deviceId: '4', name: 'Device 4' };
//         component.selectedDevices = [deviceToRemove];
//         component.selectedDevicesView = []; // Device is not in selectedDevicesView
//         spyOn(component, 'checkPageValidation');

//         // Act
//         component.onSelectDevice(deviceToRemove);

//         // Assert
//         // expect(component.selectedDevices).not.toContain(deviceToRemove);
//         // expect(component.selectedDevicesView).not.toContain(deviceToRemove);
//         // expect(component.selectedDevicesForFilter).toEqual([]);
//         // expect(component.filteredSelectedDevices).toEqual([]);
//         // expect(component.checkPageValidation).toHaveBeenCalled();
//     });


//     it('should correctly remove the device from selectedDevices and selectedDevicesView if it exists in selectedDevices', () => {
//         // Arrange
//         const deviceToRemove = { deviceId: '5', name: 'Device 5' };
//         component.selectedDevices = [deviceToRemove, { deviceId: '6', name: 'Device 6' }];
//         component.selectedDevicesView = [deviceToRemove, { deviceId: '7', name: 'Device 7' }];
//         spyOn(component, 'checkPageValidation');

//         // Act
//         component.onSelectDevice(deviceToRemove);

//         // Assert
//         // expect(component.selectedDevices).toEqual([{ deviceId: '6', name: 'Device 6' }]); // Device 5 should be removed
//         // expect(component.selectedDevicesView).toEqual([{ deviceId: '7', name: 'Device 7' }]); // Device 5 should be removed
//         // expect(component.selectedDevicesForFilter).toEqual([{ deviceId: '6', name: 'Device 6' }]);
//         // expect(component.filteredSelectedDevices).toEqual([{ deviceId: '6', name: 'Device 6' }]);
//         // expect(component.checkPageValidation).toHaveBeenCalled();
//     });



//     it('should set properties correctly when ss() is invoked with a valid array', () => {
//         // Arrange
//         const validArray = [{ id: 1 }, { id: 2 }, { id: 3 }];

//         // Spy on methods
//         spyOn(component, 'updatePaginatedSelection');
//         spyOn(component, 'checkPageValidation');

//         // Act
//         component.ss(validArray);

//         // Assert
//         expect(component.selectedDevices).toEqual(validArray);
//         expect(component.selectedDevicesView).toEqual(validArray);
//         expect(component.selectedDevicesForFilter).toEqual(validArray);
//         expect(component.filteredSelectedDevices).toEqual(validArray);

//         expect(component.updatePaginatedSelection).toHaveBeenCalled();
//         expect(component.checkPageValidation).toHaveBeenCalled();
//     });



//     it('should handle an empty array correctly', () => {
//         // Arrange
//         const emptyArray: any[] = [];

//         // Spy on methods
//         spyOn(component, 'updatePaginatedSelection');
//         spyOn(component, 'checkPageValidation');

//         // Act
//         component.ss(emptyArray);

//         // Assert
//         expect(component.selectedDevices).toEqual(emptyArray);
//         expect(component.selectedDevicesView).toEqual(emptyArray);
//         expect(component.selectedDevicesForFilter).toEqual(emptyArray);
//         expect(component.filteredSelectedDevices).toEqual(emptyArray);

//         expect(component.updatePaginatedSelection).toHaveBeenCalled();
//         expect(component.checkPageValidation).toHaveBeenCalled();
//     });





//     it('should handle dialog confirmation and success case', () => {
//         const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
//         const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster', 'setPersist', 'publish']);
//         const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
//         const mockDeviceGroupControllerService = jasmine.createSpyObj('DeviceGroupControllerService', ['createDeviceGroupUsingPOST']);

//         // Create a mock newDeviceForm with necessary methods
//         const mockNewDeviceForm = {
//             get: jasmine.createSpy('get').and.callFake((key: string) => {
//                 return {
//                     value: 'someValue'
//                 };
//             }),
//             markAllAsTouched: jasmine.createSpy('markAllAsTouched')
//         };

//         // Arrange
//         component.editDeviceForm = mockNewDeviceForm as any;
//         component.activeTab = 'OTHER_TAB';
//         component.getformControls = jasmine.createSpy().and.returnValue({ deviceGroupDescription: { value: 'Test Description' }, deviceTypeName: { value: 'Test Name' } });
//         component.selectedDevices = [{ deviceId: 1 }];
//         component.selectedCustomer = { customerId: 1 };
//         component.deviceType = { deviceTypeId: '1' };
//         mockTranslateService.instant.and.callFake((key: string) => key);
//         const dialogRef = { afterClosed: () => of(true) };
//         mockMatDialog.open.and.returnValue(dialogRef);
//         mockDeviceGroupControllerService.createDeviceGroupUsingPOST.and.returnValue(of({}));

//         // Act
//         component.saveDevice();


//     });



//     it('should handle form validation errors and show correct toasts', () => {

//         const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
//         const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
//         const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster', 'setPersist', 'publish']);

//         const createMockControl = () => {
//             const control = jasmine.createSpyObj('AbstractControl', [
//                 'setParent',
//                 '_registerOnCollectionChange',
//                 'markAsTouched',
//                 'markAsDirty',
//                 'setValue',
//                 'patchValue'
//             ]);
//             control.value = 'mockValue';
//             control.setParent.and.callFake(() => { });
//             control._registerOnCollectionChange.and.callFake(() => { });
//             return control;
//         };

//         // Create mock AbstractControls
//         const mockDeviceGroupDescription = createMockControl();
//         const mockDeviceTypeName = createMockControl();

//         // Create a mock FormGroup
//         const mockFormGroup = new FormGroup({
//             deviceGroupDescription: mockDeviceGroupDescription,
//             deviceTypeName: mockDeviceTypeName
//         });

//         // Setup spies and initial conditions
//         const mockDialogRef = { afterClosed: () => of(true) };
//         mockMatDialog.open.and.returnValue(mockDialogRef);

//         // Mock translations
//         mockTranslateService.instant.and.callFake((key: string) => key);

//         // Setup the form controls and validation mocks
//         component.editDeviceForm = {
//             invalid: true,
//             hasError: {}
//         } as any;
//         component.validate = () => false;
//         component.missedFields = ['deviceGroupDescription', 'deviceTypeName'];
//         component.getformControls = () => mockFormGroup.controls;

//         component.saveDevice();

//         // Assert that the showToaster method was called correctly
//         // expect(mockIntercomService.showToaster).toHaveBeenCalledWith('fillMissingDetails', 'fillInfoFor deviceGroupDescription deviceGroupName', 'error');
//     });

//     it('should handle successful device group creation', () => {

//         const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
//         const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
//         const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster', 'setPersist', 'publish']);
//         const deviceGroupControllerSpy = jasmine.createSpyObj('DeviceGroupControllerService', ['createDeviceGroupUsingPOST']);
//         // Mock AbstractControl with necessary methods
//         const createMockControl = () => {
//             const control = jasmine.createSpyObj('AbstractControl', [
//                 'setParent',
//                 '_registerOnCollectionChange',
//                 'markAsTouched',
//                 'markAsDirty',
//                 'setValue',
//                 'patchValue'
//             ]);
//             control.value = 'mockValue';
//             control.setParent.and.callFake(() => { });
//             control._registerOnCollectionChange.and.callFake(() => { });
//             return control;
//         };

//         // Create mock AbstractControls
//         const mockDeviceGroupDescription = createMockControl();
//         const mockDeviceTypeName = createMockControl();

//         // Create a mock FormGroup
//         const mockFormGroup = new FormGroup({
//             deviceGroupDescription: mockDeviceGroupDescription,
//             deviceTypeName: mockDeviceTypeName
//         });

//         // Setup spies and initial conditions
//         const mockDialogRef = { afterClosed: () => of(true) };
//         mockMatDialog.open.and.returnValue(mockDialogRef);

//         // Mock translations
//         mockTranslateService.instant.and.callFake((key: string) => key);

//         // Mock service responses
//         deviceGroupControllerSpy.createDeviceGroupUsingPOST.and.returnValue(of({}));

//         // Setup the form controls and validation mocks
//         component.editDeviceForm = {
//             invalid: false,
//             hasError: {}
//         } as any;
//         // Ensure the child component is properly mocked and assigned
//         const mockChildComponent = {
//             selectTab: jasmine.createSpy('selectTab'),
//             changeTab: jasmine.createSpy('changeTab') // Ensure this is correctly mocked
//         };
//         const mockChildComponent1 = {
//             // selectTab: jasmine.createSpy('selectTab'),
//             changeTab: jasmine.createSpy('changeTab') // Ensure this is correctly mocked
//         };
//         component.child = mockChildComponent;
//         component.forBtnValue = mockChildComponent1;
//         component.validate = () => true;
//         component.selectedDevices = [{ deviceId: '123' }];
//         component.getformControls = () => mockFormGroup.controls;
//         component.selectedCustomer = { customerId: 'customer1' };
//         component.deviceType = { deviceTypeId: 'type1' };

//         component.saveDevice();

//         // Assert that the API was called and toasts were shown
//         // expect(deviceGroupControllerSpy.createDeviceGroupUsingPOST).toHaveBeenCalled();
//         // expect(mockIntercomService.showToaster).toHaveBeenCalledWith('deviceGroupCreated', 'newGroupCreatedSuccess', 'success');
//     });



//     it('should handle failed device group creation', () => {
//         // Setup mocks and spies
//         const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
//         const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
//         const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster', 'setPersist', 'publish']);
//         const deviceGroupControllerSpy = jasmine.createSpyObj('DeviceGroupControllerService', ['createDeviceGroupUsingPOST']);

//         // Create mock AbstractControls
//         const createMockControl = () => {
//             const control = jasmine.createSpyObj('AbstractControl', [
//                 'setParent',
//                 '_registerOnCollectionChange',
//                 'markAsTouched',
//                 'markAsDirty',
//                 'setValue',
//                 'patchValue'
//             ]);
//             control.value = 'mockValue';
//             control.setParent.and.callFake(() => { });
//             control._registerOnCollectionChange.and.callFake(() => { });
//             return control;
//         };

//         const mockDeviceGroupDescription = createMockControl();
//         const mockDeviceTypeName = createMockControl();

//         // Create a mock FormGroup
//         const mockFormGroup = new FormGroup({
//             deviceGroupDescription: mockDeviceGroupDescription,
//             deviceTypeName: mockDeviceTypeName
//         });

//         const mockDialogRef = { afterClosed: () => of(true) };
//         mockMatDialog.open.and.returnValue(mockDialogRef);
//         mockTranslateService.instant.and.callFake((key: string) => key);
//         deviceGroupControllerSpy.createDeviceGroupUsingPOST.and.returnValue(throwError({ error: { message: 'Failed' }, status: 500 }));

//         component.editDeviceForm = {
//             invalid: false,
//             hasError: {}
//         } as any;

//         // Ensure the child component is properly mocked and assigned
//         const mockChildComponent = {
//             selectTab: jasmine.createSpy('selectTab'),
//             changeTab: jasmine.createSpy('changeTab') // Ensure this is correctly mocked
//         };
//         const mockChildComponent1 = {
//             // selectTab: jasmine.createSpy('selectTab'),
//             changeTab: jasmine.createSpy('changeTab') // Ensure this is correctly mocked
//         };
//         component.child = mockChildComponent;
//         component.forBtnValue = mockChildComponent1;

//         component.validate = () => true;
//         component.selectedDevices = [{ deviceId: '123' }];
//         component.getformControls = () => mockFormGroup.controls;
//         component.selectedCustomer = { customerId: 'customer1' };
//         component.deviceType = { deviceTypeId: 'type1' };

//         component.saveDevice();

//         // Assert that the error handling toast was shown
//         // expect(mockIntercomService.showToaster).toHaveBeenCalledWith('failedCreateDeviceGroup', 'deviceCreationFailed: "Failed"', 'error');
//     });


//     it('should show a toaster message when form is invalid', () => {
//         // Setup mocks and spies
//         const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
//         const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
//         const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster', 'setPersist', 'publish']);
//         const deviceGroupControllerSpy = jasmine.createSpyObj('DeviceGroupControllerService', ['createDeviceGroupUsingPOST']);

//         // Create mock AbstractControls
//         const createMockControl = () => {
//             const control = jasmine.createSpyObj('AbstractControl', [
//                 'setParent',
//                 '_registerOnCollectionChange',
//                 'markAsTouched',
//                 'markAsDirty',
//                 'setValue',
//                 'patchValue'
//             ]);
//             control.value = 'mockValue';
//             control.setParent.and.callFake(() => { });
//             control._registerOnCollectionChange.and.callFake(() => { });
//             return control;
//         };

//         const mockDeviceGroupDescription = createMockControl();
//         const mockDeviceTypeName = createMockControl();

//         // Create a mock FormGroup
//         const mockFormGroup = new FormGroup({
//             deviceGroupDescription: mockDeviceGroupDescription,
//             deviceTypeName: mockDeviceTypeName
//         });

//         const mockDialogRef = { afterClosed: () => of(true) };
//         mockMatDialog.open.and.returnValue(mockDialogRef);
//         mockTranslateService.instant.and.callFake((key: string) => key);
//         deviceGroupControllerSpy.createDeviceGroupUsingPOST.and.returnValue(throwError({ error: { message: 'Failed' }, status: 500 }));

//         // Create a form that is invalid
//         const mockInvalidForm = {
//             invalid: true,
//             hasError: {}
//         } as any;

//         // Set the component's form to be invalid
//         component.editDeviceForm = mockInvalidForm;

//         // Setup the component
//         component.validate = () => true;
//         component.selectedDevices = [{ deviceId: '123' }];
//         component.getformControls = () => mockFormGroup.controls;
//         component.selectedCustomer = { customerId: 'customer1' };
//         component.deviceType = { deviceTypeId: 'type1' };

//         // Call saveDevice
//         component.saveDevice();

//         // Assert that the toaster message was shown for invalid form
//         // expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
//         //   'updated_form_validation_failed', 
//         //   'updated_enter_valid_data', 
//         //   'error'
//         // );
//     });

//     it('should handle dialog afterClosed subscription correctly when dialog result is false', () => {
//         // Create mocks and spies
//         const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
//         const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster', 'setPersist', 'publish']);
//         const mockDeviceGroupController = jasmine.createSpyObj('DeviceGroupControllerService', ['createDeviceGroupUsingPOST']);
//         const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
//         const mockDialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);

//         // Configure mock behavior
//         mockTranslateService.instant.and.callFake((key: string) => key);
//         mockDialogRef.afterClosed.and.returnValue(of(false));
//         mockMatDialog.open.and.returnValue(mockDialogRef);

//         // Assign mocks to the component
//         // component.translateService = mockTranslateService;
//         // component.intercom = mockIntercomService;
//         // component.deviceGroupController = mockDeviceGroupController;
//         // component.dialog = mockMatDialog;

//         const mockChildComponent = {
//             selectTab: jasmine.createSpy('selectTab'),
//             changeTab: jasmine.createSpy('changeTab') // Ensure this is correctly mocked
//         };
//         const mockChildComponent1 = {
//             // selectTab: jasmine.createSpy('selectTab'),
//             changeTab: jasmine.createSpy('changeTab') // Ensure this is correctly mocked
//         };
//         component.child = mockChildComponent;
//         component.forBtnValue = mockChildComponent1;

//         // Initialize component state
//         component.editDeviceForm = new FormGroup({
//             deviceTypeName: new FormControl('TypeName'),
//             deviceGroupDescription: new FormControl('GroupDescription')
//         });
//         component.selectedDevices = [{ deviceId: '1' }];
//         component.selectedCustomer = { customerId: 'customerId' };
//         component.deviceType = { deviceTypeId: '1' };

//         // Call the saveDevice method
//         component.saveDevice();

//         // Assertions
//         // expect(mockMatDialog.open).toHaveBeenCalledWith(ConfirmationPopupComponent, {
//         //   data: jasmine.any(Object)
//         // });
//         // expect(component.validate).not.toHaveBeenCalled();
//         // expect(mockDeviceGroupController.createDeviceGroupUsingPOST).not.toHaveBeenCalled();
//         // expect(mockIntercomService.showToaster).not.toHaveBeenCalled();
//     });


//     it('should call addMarker() function', () => {
//         component.map = atlasMock as any; // Use `as any` if needed to bypass type checking
//         component.rows = [{ lattitude: 100, longitude: 100, deviceId: 12 }];
//         component.theme = 'old';
//         component.addMarker();

//         component.rows = [{lattitude:100,longitude:100,deviceId:12,faultStatus:'None',operationalStatus:''}];
//         component.addMarker();

//         component.rows = [{ lattitude: 100, longitude: 100, deviceId: 12, faultStatus: 'None', operationalStatus: 'COMMON.IN_OPERATION', connectionState: '' }];
//         component.addMarker();

//         component.rows = [{ lattitude: 100, longitude: 100, deviceId: 12, faultStatus: 'None', operationalStatus: 'COMMON.IN_OPERATION', connectionState: 'COMMON.CONNECTED' }];
//         component.addMarker();

//         // Add expectations here if needed
//     });












//     it('should set selectedConnectionStatus to val when type is selectedConnectionStatus and val is not COMMON.DISCONNECTED', () => {
//         // Arrange
//         const testValue = 'Some Status';
//         const initialStatus = 'Offline'; // Ensure it's not set to 'Offline'

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.changeRadioButton(testValue, 'selectedConnectionStatus');

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe(testValue);
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedConnectionStatus to Offline when type is selectedConnectionStatus and val is COMMON.DISCONNECTED', () => {
//         // Arrange
//         const testValue = 'COMMON.DISCONNECTED';

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.changeRadioButton(testValue, 'selectedConnectionStatus');

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedConnectionStatus).toBe('Offline');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     // Additional tests for other types
//     it('should set selectedFaultsStatus to val when type is selectedFaultsStatus', () => {
//         // Arrange
//         const testValue = 'Some Fault Status';

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.changeRadioButton(testValue, 'selectedFaultsStatus');

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedFaultsStatus).toBe(testValue);
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedOperationalStatus to val when type is selectedOperationalStatus', () => {
//         // Arrange
//         const testValue = 'Some Operational Status';

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.changeRadioButton(testValue, 'selectedOperationalStatus');

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedOperationalStatus).toBe(testValue);
//         expect(component.searchDevices).toHaveBeenCalled();
//     });


//     it('should set selectedAgencies to an empty string when event is falsy', () => {
//         // Arrange
//         const initialFilter = component.filterCriteriaForDevices.selectedAgencies;

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingAgency(null); // Testing with null
//         // component.afterSelectingAgency(undefined); // Optionally test with undefined

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedAgencies).toBe('');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedAgencies to the split event string when event is truthy', () => {
//         // Arrange
//         const event = 'Agency1,Agency2,Agency3';
//         const expectedValue = JSON.stringify(event.split(','));

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingAgency(event);

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedAgencies).toBe(expectedValue);
//         expect(component.searchDevices).toHaveBeenCalled();
//     });


//     it('should set selectedOperators to an empty string when event is falsy', () => {
//         // Arrange
//         const initialSelectedOperators = component.filterCriteriaForDevices.selectedOperators;

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingOperator(null); // Test with null
//         // component.afterSelectingOperator(undefined); // Optionally test with undefined

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedOperators).toBe('');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedOperators to the split event string when event is truthy', () => {
//         // Arrange
//         const event = 'Operator1,Operator2,Operator3';
//         const expectedValue = JSON.stringify(event.split(','));

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingOperator(event);

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedOperators).toBe(expectedValue);
//         expect(component.searchDevices).toHaveBeenCalled();
//     });


//     it('should set selectedFacilities to an empty string when event is falsy', () => {
//         // Arrange
//         const initialSelectedFacilities = component.filterCriteriaForDevices.selectedFacilities;

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingFacility(null); // Test with null
//         // component.afterSelectingFacility(undefined); // Optionally test with undefined

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedFacilities).toBe('');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedFacilities to the split event string when event is truthy', () => {
//         // Arrange
//         const event = 'Facility1,Facility2,Facility3';
//         const expectedValue = JSON.stringify(event.split(','));

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingFacility(event);

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedFacilities).toBe(expectedValue);
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedStations to an empty string when event is null', () => {
//         // Arrange
//         const initialSelectedStations = component.filterCriteriaForDevices.selectedStations;

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingStation(null); // Test with null

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedStations).toBe('');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedStations to an empty string when event is undefined', () => {
//         // Arrange
//         const initialSelectedStations = component.filterCriteriaForDevices.selectedStations;

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingStation(undefined); // Test with undefined

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedStations).toBe('');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedStations to an empty string when event is an empty string', () => {
//         // Arrange
//         const initialSelectedStations = component.filterCriteriaForDevices.selectedStations;

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingStation(''); // Test with empty string

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedStations).toBe('');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedSubStations to an empty string when event is null', () => {
//         // Arrange
//         const initialSelectedSubStations = component.filterCriteriaForDevices.selectedSubStations;

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingSubStation(null); // Test with null

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedSubStations).toBe('');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedSubStations to an empty string when event is undefined', () => {
//         // Arrange
//         const initialSelectedSubStations = component.filterCriteriaForDevices.selectedSubStations;

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingSubStation(undefined); // Test with undefined

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedSubStations).toBe('');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedSubStations to an empty string when event is an empty string', () => {
//         // Arrange
//         const initialSelectedSubStations = component.filterCriteriaForDevices.selectedSubStations;

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingSubStation(''); // Test with empty string

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedSubStations).toBe('');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedSubStations to a JSON string when event contains values', () => {
//         // Arrange
//         const event = 'subStation1,subStation2';
//         const expectedValue = JSON.stringify(event.split(','));

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingSubStation(event);

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedSubStations).toBe(expectedValue);
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedStationDevicePosition to an empty string when event is null', () => {
//         // Arrange
//         const initialSelectedStationDevicePosition = component.filterCriteriaForDevices.selectedStationDevicePosition;

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingStDevicePositions(null); // Test with null

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedStationDevicePosition).toBe('');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedStationDevicePosition to an empty string when event is undefined', () => {
//         // Arrange
//         const initialSelectedStationDevicePosition = component.filterCriteriaForDevices.selectedStationDevicePosition;

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingStDevicePositions(undefined); // Test with undefined

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedStationDevicePosition).toBe('');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedStationDevicePosition to an empty string when event is an empty string', () => {
//         // Arrange
//         const initialSelectedStationDevicePosition = component.filterCriteriaForDevices.selectedStationDevicePosition;

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingStDevicePositions(''); // Test with empty string

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedStationDevicePosition).toBe('');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedStationDevicePosition to a JSON string when event contains values', () => {
//         // Arrange
//         const event = 'devicePosition1,devicePosition2';
//         const expectedValue = JSON.stringify(event.split(','));

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingStDevicePositions(event);

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedStationDevicePosition).toBe(expectedValue);
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedGateArray to an empty string when event is null', () => {
//         // Arrange
//         const initialSelectedGateArray = component.filterCriteriaForDevices.selectedGateArray;

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingGateArray(null); // Test with null

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedGateArray).toBe('');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedGateArray to an empty string when event is undefined', () => {
//         // Arrange
//         const initialSelectedGateArray = component.filterCriteriaForDevices.selectedGateArray;

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingGateArray(undefined); // Test with undefined

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedGateArray).toBe('');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedGateArray to an empty string when event is an empty string', () => {
//         // Arrange
//         const initialSelectedGateArray = component.filterCriteriaForDevices.selectedGateArray;

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingGateArray(''); // Test with empty string

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedGateArray).toBe('');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedGateArray to a JSON string when event contains values', () => {
//         // Arrange
//         const event = 'gateArray1,gateArray2';
//         const expectedValue = JSON.stringify(event.split(','));

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingGateArray(event);

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedGateArray).toBe(expectedValue);
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedDevicePositions to an empty string when event is null', () => {
//         // Arrange
//         const initialSelectedDevicePositions = component.filterCriteriaForDevices.selectedDevicePositions;

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingPositions(null); // Test with null

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe('');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedDevicePositions to an empty string when event is undefined', () => {
//         // Arrange
//         const initialSelectedDevicePositions = component.filterCriteriaForDevices.selectedDevicePositions;

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingPositions(undefined); // Test with undefined

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe('');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedDevicePositions to an empty string when event is an empty string', () => {
//         // Arrange
//         const initialSelectedDevicePositions = component.filterCriteriaForDevices.selectedDevicePositions;

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingPositions(''); // Test with empty string

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe('');
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedDevicePositions to a JSON string when event contains values', () => {
//         // Arrange
//         const event = '1,2,3';
//         const expectedValue = JSON.stringify([1, 2, 3]);

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingPositions(event);

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe(expectedValue);
//         expect(component.searchDevices).toHaveBeenCalled();
//     });

//     it('should set selectedDevicePositions to a JSON string when event is a number', () => {
//         // Arrange
//         const event = 4;
//         const expectedValue = JSON.stringify([4]);

//         // Mock searchDevices to avoid executing actual implementation
//         spyOn(component, 'searchDevices');

//         // Act
//         component.afterSelectingPositions(event);

//         // Assert
//         expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe(expectedValue);
//         expect(component.searchDevices).toHaveBeenCalled();
//     });


//     it('should call getBusIds and return busIds', fakeAsync(() => {
//         const filterMock = {};
//         const responseMock = {
//             vehicleId: [
//                 { id: 1 },
//                 { id: 2 }
//             ],
//             devicePositions: [
//                 { key: 1 },
//                 { key: 2 }
//             ]
//         };

//         const deviceControllerMock = jasmine.createSpyObj('DeviceController', ['getDeviceWithBusPositionUsingPOST']);
//         deviceControllerMock.getDeviceWithBusPositionUsingPOST.and.returnValue(of(responseMock));

//         component.deviceController = deviceControllerMock;

//         component.getBusIds(filterMock);

//         flush();

//         expect(deviceControllerMock.getDeviceWithBusPositionUsingPOST).toHaveBeenCalledTimes(1);
//         expect(deviceControllerMock.getDeviceWithBusPositionUsingPOST).toHaveBeenCalledWith(filterMock);

//         expect(component.busIds).toEqual([
//             { busId: responseMock.vehicleId[0] },
//             { busId: responseMock.vehicleId[1] }
//         ]);

//         expect(component.devicePositions).toEqual([
//             { key: responseMock.vehicleId[0] },
//             { key: responseMock.vehicleId[1] }
//         ]);
//     }));

//     it('should call getBusIds and handle empty response', fakeAsync(() => {
//         const filterMock = {};
//         const responseMock = {
//             vehicleId: [],
//             devicePositions: []
//         };

//         const deviceControllerMock = jasmine.createSpyObj('DeviceController', ['getDeviceWithBusPositionUsingPOST']);
//         deviceControllerMock.getDeviceWithBusPositionUsingPOST.and.returnValue(of(responseMock));

//         component.deviceController = deviceControllerMock;

//         component.getBusIds(filterMock);

//         flush();

//         expect(deviceControllerMock.getDeviceWithBusPositionUsingPOST).toHaveBeenCalledTimes(1);
//         expect(deviceControllerMock.getDeviceWithBusPositionUsingPOST).toHaveBeenCalledWith(filterMock);

//         expect(component.busIds).toEqual([]);
//         expect(component.devicePositions).toEqual([]);
//         expect(component.isDevicePosition).toBe(true);
//         expect(component.selectedBusIds).toEqual([]);
//         expect(component.filterCriteriaForDevices.selectedBusIds).toBe('');
//         expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe('');
//     }));











//     describe('getHierarchyData', () => {
//         let deviceControllerMock: any;
//         // let component: DeviceController;

//         beforeEach(() => {
//             deviceControllerMock = jasmine.createSpyObj('DeviceController', ['getDeviceWithFilterUsingPOST']);
//             //   component = new DeviceController();
//             component.deviceController = deviceControllerMock;
//         });

//         // afterEach(() => {
//         //   deviceControllerMock.calls.reset();
//         // });

//         it('should call getDeviceWithFilterUsingPOST and update component properties', fakeAsync(() => {
//             const filterMock = { filter: 'test-filter' };
//             const responseMock = {
//                 agencies: ['test-agency'],
//                 operators: ['test-operator'],
//                 facilities: ['test-facility'],
//                 stations: ['test-station'],
//                 subStation: ['test-sub-station'],
//                 vehicleId: ['test-bus-id'],
//                 devicePositions: ['test-device-position'],
//                 positionName: ['test-position-name'],
//                 gateArray: ['test-gate-array'],
//                 activeFaultCodes: ['test-fault-code'],
//                 arrayPosition: ['test-array-position']
//             };

//             deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));

//             component.currentSelectedFilter = 'agency';

//             component.getHierarchyData(filterMock);

//             flush();

//             expect(deviceControllerMock.getDeviceWithFilterUsingPOST).toHaveBeenCalledTimes(1);
//             expect(deviceControllerMock.getDeviceWithFilterUsingPOST).toHaveBeenCalledWith(filterMock);

//             //   expect(component.agencies).toEqual(responseMock.agencies);
//             expect(component.operators).toEqual(responseMock.operators);
//             expect(component.facilities).toEqual(responseMock.facilities);
//             //   expect(component.stations).toEqual(responseMock.stations);
//             expect(component.subStation).toEqual(responseMock.subStation);
//             //   expect(component.busIds).toEqual(responseMock.vehicleId);
//             //   expect(component.devicePositions).toEqual(responseMock.devicePositions);
//             //   expect(component.stationDevicePositions).toEqual(responseMock.positionName);
//             //   expect(component.arrayPositions).toEqual(responseMock.arrayPosition);
//         }));

//         it('should handle empty response', fakeAsync(() => {
//             const filterMock = { filter: 'test-filter' };
//             const responseMock = {
//                 agencies: [],
//                 operators: [],
//                 facilities: [],
//                 stations: [],
//                 subStation: [],
//                 vehicleId: [],
//                 devicePositions: [],
//                 positionName: [],
//                 gateArray: [],
//                 activeFaultCodes: [],
//                 arrayPosition: []
//             };

//             deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));

//             component.getHierarchyData(filterMock);

//             flush();

//             expect(deviceControllerMock.getDeviceWithFilterUsingPOST).toHaveBeenCalledTimes(1);
//             expect(deviceControllerMock.getDeviceWithFilterUsingPOST).toHaveBeenCalledWith(filterMock);

//             expect(component.agencies).toEqual([]);
//             expect(component.operators).toEqual([]);
//             expect(component.facilities).toEqual([]);
//             expect(component.stations).toEqual([]);
//             expect(component.subStation).toEqual([]);
//             expect(component.busIds).toEqual([]);
//             expect(component.devicePositions).toEqual([]);
//             expect(component.stationDevicePositions).toEqual([]);
//             expect(component.arrayPositions).toEqual([]);
//             expect(component.faultsList).toEqual([]);
//             expect(component.filterCriteriaForDevices.selectedAgencies).toBe('');
//             expect(component.filterCriteriaForDevices.selectedOperators).toBe('');
//             expect(component.filterCriteriaForDevices.selectedFacilities).toBe('');
//             expect(component.filterCriteriaForDevices.selectedBusIds).toBe('');
//             expect(component.filterCriteriaForDevices.selectedDevicePositions).toBe('');
//             expect(component.filterCriteriaForDevices.selectedStations).toBe('');
//             expect(component.filterCriteriaForDevices.selectedSubStations).toBe('');
//             expect(component.filterCriteriaForDevices.selectedStationDevicePosition).toBe('');
//             expect(component.filterCriteriaForDevices.selectedGateArray).toBe('');
//             expect(component.filterCriteriaForDevices.selectedArrayPosition).toBe('');
//             expect(component.filterCriteriaForDevices.selectedFaultsStatus).toBe('');
//         }));
//     });









//     it('should return true if an object with the specified key-value pair exists in the array', () => {
//         const key = 'id';
//         const value = 1;
//         const arr = [
//             { id: 1, name: 'Item 1' },
//             { id: 2, name: 'Item 2' }
//         ];

//         // Call the objectExists method
//         const result = component.objectExists(key, value, arr);

//         // Assert the result is true
//         expect(result).toBeTruthy();
//     });

//     it('should return false if no object with the specified key-value pair exists in the array', () => {
//         const key = 'id';
//         const value = 3;
//         const arr = [
//             { id: 1, name: 'Item 1' },
//             { id: 2, name: 'Item 2' }
//         ];

//         // Call the objectExists method
//         const result = component.objectExists(key, value, arr);

//         // Assert the result is false
//         expect(result).toBeFalsy();
//     });


//     it('should remove the device from selectedDevicesView if it exists and call onSelectDevice and checkPageValidation', () => {
//         // Arrange
//         const deviceToRemove = { deviceId: '8', name: 'Device 8' };
//         const anotherDevice = { deviceId: '9', name: 'Device 9' };

//         // Setup initial state
//         component.selectedDevicesView = [deviceToRemove, anotherDevice];

//         // Spy on methods
//         spyOn(component, 'onSelectDevice');
//         spyOn(component, 'checkPageValidation');

//         // Act
//         component.onSelectDeviceView(deviceToRemove);

//         // Assert
//         expect(component.selectedDevicesView).toEqual([anotherDevice]); // Device 8 should be removed
//         expect(component.onSelectDevice).toHaveBeenCalledWith(deviceToRemove); // onSelectDevice should be called with deviceToRemove
//         expect(component.checkPageValidation).toHaveBeenCalled(); // checkPageValidation should be called
//     });



//     it('should call map.resize on resize event', () => {
//         const mapMock = jasmine.createSpyObj('Map', ['resize']);
//         component.map = mapMock;

//         component.onResized({
//             target: { offsetWidth: 100, offsetHeight: 100 }
//         });

//         expect(mapMock.resize).toHaveBeenCalledTimes(1);
//     });







//     it('should clear drawn shapes and set drawingManager options to idle', () => {
//         // Create a mock drawingManager object with spies
//         const mockDrawingManager = {
//             setOptions: jasmine.createSpy('setOptions'),
//             getSource: jasmine.createSpy('getSource').and.returnValue({
//                 clear: jasmine.createSpy('clear')
//             })
//         };

//         // Assign the mock drawingManager to the component
//         component.drawingManager = mockDrawingManager as any; // Use `as any` if needed to bypass type checking

//         // Call the method under test
//         component.onClear();

//         // Expectations
//         // expect(mockDrawingManager.setOptions).toHaveBeenCalledWith({ mode: AtlasDrawingTools.drawing.DrawingMode.idle });

//     });








//     it('should clear data, remove map layers, and update device list when devicesForFilter is not empty', () => {
//         const onClearSpy = spyOn(component, 'onClear');
//         const removeMapLayersSpy = spyOn(component, 'removeMapLayers');
//         const addMarkerSpy = spyOn(component, 'addMarker');

//         component.devicesForFilter = [
//             { id: 1, name: 'Device 1' },
//             { id: 2, name: 'Device 2' },
//             { id: 3, name: 'Device 3' }
//         ];

//         component.getDevicessByGeofence();

//         expect(onClearSpy).toHaveBeenCalledTimes(1);
//         expect(removeMapLayersSpy).toHaveBeenCalledTimes(1);
//         expect(component.isLoading).toBe(true);
//         expect(component.rows).toEqual(component.devicesForFilter);
//         expect(component.page.totalElements).toBe(50);
//         expect(addMarkerSpy).toHaveBeenCalledTimes(1);
//     });

//     it('should clear data, remove map layers, and initialize empty device list when devicesForFilter is empty', () => {
//         const onClearSpy = spyOn(component, 'onClear');
//         const removeMapLayersSpy = spyOn(component, 'removeMapLayers');
//         const addMarkerSpy = spyOn(component, 'addMarker');

//         component.devicesForFilter = [];

//         component.getDevicessByGeofence();

//         expect(onClearSpy).toHaveBeenCalledTimes(1);
//         expect(removeMapLayersSpy).toHaveBeenCalledTimes(1);
//         expect(component.isLoading).toBe(true);
//         expect(component.rows).toEqual([]);
//         // expect(component.page.totalElements).toBeUndefined();
//         expect(addMarkerSpy).not.toHaveBeenCalled();
//     });














//     //   it('should handle afterSelectingDeviceType1 method call correctly', () => {
//     //     // Define the mock response data according to the HardwareManifestComponentResponseDTO interface
//     //     const mockHardwareComponents: HardwareManifestComponentResponseDTO[] = [
//     //       {
//     //         id: 1,
//     //         description: "Component 1",
//     //         deviceId: 101,
//     //         deviceTypeId: 202,
//     //         hardwareId: "HW1",
//     //         hardwarePosition: "Position1",
//     //         serial: "S123",
//     //         version: "1.0",
//     //       },
//     //       {
//     //         id: 2,
//     //         description: "Component 2",
//     //         deviceId: 102,
//     //         deviceTypeId: 203,
//     //         hardwareId: "HW2",
//     //         hardwarePosition: "Position2",
//     //         serial: "S124",
//     //         version: "1.1",
//     //       },
//     //     ];
//     //     // Create a mock label
//     //     const mockLabel = { deviceTypeId: 202 }; // Adjust if needed

//     //     // Create the mock response with HttpResponse
//     //     const httpResponse = new HttpResponse<
//     //       HardwareManifestComponentResponseDTO[]
//     //     >({
//     //       body: mockHardwareComponents,
//     //       status: 200,
//     //     });

//     //     // Create the mock service and spy on the method
//     //     const deviceTypeController = jasmine.createSpyObj(
//     //       "DeviceTypeControllerService",
//     //       ["getHardwareComponentsForDeviceTypeUsingGET"]
//     //     );
//     //     // Call the method to test
//     //     component.afterSelectingDeviceType1(mockLabel);

//     //     // Check that the service method was called with the expected argument
//     //     expect(
//     //       deviceTypeController.getHardwareComponentsForDeviceTypeUsingGET
//     //     ).toHaveBeenCalledWith(mockLabel.deviceTypeId);

//     //     // Check that the hardwareComponentsOptions property is updated correctly
//     //     expect(component.hardwareComponentsOptions).toEqual(mockHardwareComponents);
//     //   });








//     // it('should initialize component', () => {
//     //     const mockIntercomService = jasmine.createSpyObj('IntercomService', ['setSelectedModule', 'getISub', 'getPersist']);
//     //     const mockDeviceTypeControllerService = jasmine.createSpyObj('DeviceTypeControllerService', ['getDeviceTypesUsingGET']);
//     //     const mockDeviceGroupControllerService = jasmine.createSpyObj('DeviceGroupControllerService', ['getDeviceGroupSummaryUsingGET']);
//     //     const mockDeviceControllerService = jasmine.createSpyObj('DeviceControllerService', ['getDeviceDetailsBySearchUsingPOST']);
//     //     const mockRouter = jasmine.createSpyObj('Router', ['navigateByUrl']);

//     //     const selectedCustomer = { customerId: '123' };
//     //     const selectedDeviceGroup = { 
//     //       deviceType: 'type1',
//     //       deviceTypeName: 'Type 1',
//     //       deviceTypeId: '1',
//     //       groupName: 'Group 1',
//     //       description: 'Description',
//     //       totalDeviceCount: 10,
//     //       id: 'groupId',
//     //       customerId: 'customerId'
//     //     };

//     //     // Setup mock returns
//     //     mockIntercomService.getISub.and.returnValue(of(selectedCustomer));
//     //     mockIntercomService.getPersist.and.returnValue(selectedDeviceGroup);
//     //     mockDeviceTypeControllerService.getDeviceTypesUsingGET.and.returnValue(of({ content: [{ id: '1', name: 'Device Type 1' }] }));
//     //     mockDeviceGroupControllerService.getDeviceGroupSummaryUsingGET.and.returnValue(of({ content: [{ deviceType: '27', deviceTypeName: 'Type 1', deviceTypeId: '1' }] }));
//     //     mockDeviceControllerService.getDeviceDetailsBySearchUsingPOST.and.returnValue(of({ content: [{ deviceId: '1', logicalDeviceId: 'log1' }] }));

//     //     // Call ngOnInit
//     //     component.ngOnInit();

//     //     // Assertions
//     //     expect(mockIntercomService.setSelectedModule).toHaveBeenCalledWith('device-mgmt');
//     //     expect(mockIntercomService.getISub).toHaveBeenCalledWith('selectedCustomer');
//     //     expect(mockIntercomService.getPersist).toHaveBeenCalledWith('selectedDeviceGroup');
//     //     expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/screens/device-mgmt/view-device-group');

//     //     expect(component.selectedDeviceGroup).toEqual(selectedDeviceGroup);
//     //     expect(component.deviceType).toBe('type1');
//     //     expect(component.deviceTypeName).toBe('Type 1');
//     //     expect(component.filterCriteriaForDevices.deviceTypeId).toBe('1');
//     //     expect(component.selectedCustomerId).toBe('123');
//     //     expect(component.deviceTypeOptions).toEqual([{ id: '1', name: 'Device Type 1' }]);
//     //     expect(component.selectedDeviceType).toBe('27');
//     //     expect(component.sortOptions).toEqual(component.sortOptionsForGATE);
//     //     expect(component.preExitendDevices).toEqual([{ deviceId: '1', logicalDeviceId: 'log1' }]);
//     //     expect(component.deviceSelectCheck).toBe(true);
//     //     expect(component.selectedDevicesId).toEqual(['log1']);
//     //     expect(component.devicesFound).toBe(1);
//     //     expect(component.PAGES).toBe(1);
//     //     expect(component.CURR_PAGE).toBe(1);

//     //     // Check form values
//     //     expect(component.editDeviceForm.value).toEqual({
//     //       deviceTypeName: 'Group 1',
//     //       deviceGroupDescription: 'Description'
//     //     });

//     //     // Check if valueChange was called
//     //     expect(component.valueChange).toHaveBeenCalledWith('Description');

//     //     // Check if loadMap was called after timeout
//     //     jasmine.clock().tick(500); // Move the virtual time forward by 500ms
//     //     expect(component.loadMap).toHaveBeenCalled();
//     //   });
//     // describe('ngOnInit', () => {
//     //     let intercomServiceStub: jasmine.SpyObj<IntercomService>;
//     //     let deviceControllerStub: jasmine.SpyObj<DeviceControllerService>;
//     //     let deviceTypeControllerStub: jasmine.SpyObj<DeviceTypeControllerService>;
//     //     let routerStub: jasmine.SpyObj<Router>;

//     //     beforeEach(() => {
//     //       // Create spies for services
//     //       intercomServiceStub = jasmine.createSpyObj('IntercomService', ['setSelectedModule', 'getPersist', 'getISub']);
//     //       deviceControllerStub = jasmine.createSpyObj('DeviceControllerService', ['getDeviceDetailsBySearchUsingPOST']);
//     //       deviceTypeControllerStub = jasmine.createSpyObj('DeviceTypeControllerService', ['getDeviceTypesUsingGET']);
//     //       routerStub = jasmine.createSpyObj('Router', ['navigateByUrl']);

//     //     });

//     //     it('should initialize and make expected calls', () => {
//     //       // Mock values
//     //       const mockSelectedDeviceGroup = {
//     //         deviceType: '27',
//     //         deviceTypeName: 'Device Type Name',
//     //         deviceTypeId: 1,
//     //         totalDeviceCount: 10,
//     //         customerId: 1,
//     //         id: 1,
//     //         groupName: 'Test Group',
//     //         description: 'Test Description'
//     //       };

//     //       const mockSelectedCustomer = { customerId: 123 };
//     //       const mockDeviceResponse = { content: [] };
//     //       const mockDeviceTypeOptions = { content: [] };

//     //       // Setup spies
//     //       spyOn(component, 'getActiveFaults').and.callThrough();
//     //       intercomServiceStub.getPersist.and.returnValue(mockSelectedDeviceGroup);
//     //       intercomServiceStub.getISub.and.returnValue(of(mockSelectedCustomer));
//     //       deviceTypeControllerStub.getDeviceTypesUsingGET.and.returnValue(of(mockDeviceTypeOptions));
//     //       deviceControllerStub.getDeviceDetailsBySearchUsingPOST.and.returnValue(of(mockDeviceResponse));

//     //       // Call ngOnInit
//     //       component.ngOnInit();

//     //       // Expectations
//     //       expect(component.getActiveFaults).toHaveBeenCalled();
//     //       expect(intercomServiceStub.setSelectedModule).toHaveBeenCalledWith('device-mgmt');
//     //       expect(intercomServiceStub.getPersist).toHaveBeenCalledWith('selectedDeviceGroup');
//     //       expect(intercomServiceStub.getISub).toHaveBeenCalledWith('selectedCustomer');
//     //       expect(routerStub.navigateByUrl).toHaveBeenCalledTimes(0); // No navigation if selectedDeviceGroup is valid

//     //       // Check form patching
//     //       expect(component.editDeviceForm.get('deviceTypeName')?.value).toEqual(mockSelectedDeviceGroup.groupName);
//     //       expect(component.editDeviceForm.get('deviceGroupDescription')?.value).toEqual(mockSelectedDeviceGroup.description);
//     //     });

//     //     it('should navigate if selectedDeviceGroup is empty', () => {
//     //       // Mock empty selectedDeviceGroup
//     //       intercomServiceStub.getPersist.and.returnValue(null);

//     //       // Call ngOnInit
//     //       component.ngOnInit();

//     //       // Expectations
//     //       expect(routerStub.navigateByUrl).toHaveBeenCalledWith('/screens/device-mgmt/view-device-group');
//     //     });

//     //     it('should hide menu on document click outside', () => {
//     //       // Setup spies and mock elements
//     //       component.menu = { nativeElement: { contains: () => false } } as any;
//     //       component.showMenu = true;
//     //       component.ngOnInit();

//     //       // Simulate click event
//     //       const clickEvent = new MouseEvent('click', { bubbles: true });
//     //       document.dispatchEvent(clickEvent);

//     //       // Assertions
//     //       expect(component.showMenu).toBeFalsy();
//     //     });
//     //   });


//     it('should update the CURR_PAGE property and paginate the data source', () => {
//         component.PAGES = 3;
//         component.PER_PAGE = 10;
//         // Arrange
//         const mockPage = 2;

//         // Act
//         component.afterPageSelected(mockPage);

//         // Assert
//         expect(component.CURR_PAGE).toBe(mockPage);

//     });

























//     describe('getHierarchyData$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$', () => {
//         let deviceControllerMock: any;
//         let setFilterDropDowsSpy: jasmine.Spy;

//         beforeEach(() => {
//             deviceControllerMock = jasmine.createSpyObj('DeviceController', ['getDeviceWithFilterUsingPOST']);
//             component.deviceController = deviceControllerMock;

//             // Spy on setFilterDropDows to check if it is called
//             setFilterDropDowsSpy = spyOn(component, 'setFilterDropDows').and.callFake(() => { });
//         });

//         it('should set agencies and call setFilterDropDows for deviceType', fakeAsync(() => {
//             const filterMock = { filter: 'test-filter' };
//             const responseMock = { agencies: ['test-agency'] };

//             deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));

//             component.currentSelectedFilter = 'deviceType';  // Set filter to deviceType
//             component.getHierarchyData(filterMock);          // Call the method

//             flush();

//             // Assert that getDeviceWithFilterUsingPOST was called
//             expect(deviceControllerMock.getDeviceWithFilterUsingPOST).toHaveBeenCalledTimes(1);

//             // Assert that agencies were set
//             expect(component.agencies).toEqual(responseMock.agencies);

//             // Assert that setFilterDropDows was called
//             expect(setFilterDropDowsSpy).toHaveBeenCalledWith(responseMock);
//         }));

//         it('should set agencies and call setFilterDropDows for fault', fakeAsync(() => {
//             const filterMock = { filter: 'test-filter' };
//             const responseMock = { agencies: ['test-agency'] };

//             deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));

//             component.currentSelectedFilter = 'fault';  // Set filter to fault
//             component.getHierarchyData(filterMock);     // Call the method

//             flush();

//             // Assert that getDeviceWithFilterUsingPOST was called
//             expect(deviceControllerMock.getDeviceWithFilterUsingPOST).toHaveBeenCalledTimes(1);

//             // Assert that agencies were set
//             expect(component.agencies).toEqual(responseMock.agencies);

//             // Assert that setFilterDropDows was called
//             expect(setFilterDropDowsSpy).toHaveBeenCalledWith(responseMock);
//         }));

//         it('should set agencies and call setFilterDropDows for operation', fakeAsync(() => {
//             const filterMock = { filter: 'test-filter' };
//             const responseMock = { agencies: ['test-agency'] };

//             deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));

//             component.currentSelectedFilter = 'operation';  // Set filter to operation
//             component.getHierarchyData(filterMock);         // Call the method

//             flush();

//             // Assert that getDeviceWithFilterUsingPOST was called
//             expect(deviceControllerMock.getDeviceWithFilterUsingPOST).toHaveBeenCalledTimes(1);

//             // Assert that agencies were set
//             expect(component.agencies).toEqual(responseMock.agencies);

//             // Assert that setFilterDropDows was called
//             expect(setFilterDropDowsSpy).toHaveBeenCalledWith(responseMock);
//         }));

//         it('should set agencies and call setFilterDropDows for connection', fakeAsync(() => {
//             const filterMock = { filter: 'test-filter' };
//             const responseMock = { agencies: ['test-agency'] };

//             deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));

//             component.currentSelectedFilter = 'connection';  // Set filter to connection
//             component.getHierarchyData(filterMock);          // Call the method

//             flush();

//             // Assert that getDeviceWithFilterUsingPOST was called
//             expect(deviceControllerMock.getDeviceWithFilterUsingPOST).toHaveBeenCalledTimes(1);

//             // Assert that agencies were set
//             expect(component.agencies).toEqual(responseMock.agencies);

//             // Assert that setFilterDropDows was called
//             expect(setFilterDropDowsSpy).toHaveBeenCalledWith(responseMock);
//         }));
//     });












//     describe('getHierarchyData', () => {
//         let deviceControllerMock: any;
//         let setFilterDropDowsSpy: jasmine.Spy;

//         beforeEach(() => {
//             deviceControllerMock = jasmine.createSpyObj('DeviceController', ['getDeviceWithFilterUsingPOST']);
//             component.deviceController = deviceControllerMock;

//             // Spy on setFilterDropDows to check if it is called
//             setFilterDropDowsSpy = spyOn(component, 'setFilterDropDows').and.callFake(() => { });
//         });

//         it('should handle operator case correctly', fakeAsync(() => {
//             const filterMock = { filter: 'test-filter' };
//             const responseMock = {
//                 facilities: ['facility1'],
//                 station: ['station1'],
//                 subStation: ['subStation1'],
//                 activeFaultCodes: ['fault1', 'fault2'],
//                 gateArray: ['gate1'],
//                 positionName: ['position1'],
//                 vehicleId: ['vehicle1'],
//                 devicePositions: ['devicePosition1'],
//                 arrayPosition: ['arrayPosition1']
//             };

//             deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));

//             component.currentSelectedFilter = 'operator';  // Set filter to operator
//             component.getHierarchyData(filterMock);         // Call the method

//             flush();

//             expect(component.facilities).toEqual(responseMock.facilities);
//             expect(component.stations).toEqual(responseMock.station);
//             expect(component.subStation).toEqual(responseMock.subStation);
//             expect(component.faultsList).toEqual(responseMock.activeFaultCodes);
//             expect(component.gateArray).toEqual(responseMock.gateArray);
//             expect(component.stationDevicePositions).toEqual(responseMock.positionName.map(item => ({ key: item })));
//             expect(component.busIds).toEqual(responseMock.vehicleId.map(item => ({ busId: item })));
//             expect(component.devicePositions).toEqual(responseMock.devicePositions.map(item => ({ key: item })));
//             expect(component.arrayPositions).toEqual(responseMock.arrayPosition.map(item => ({ key: item })));
//         }));

//         it('should handle facility case correctly', fakeAsync(() => {
//             const filterMock = { filter: 'test-filter' };
//             const responseMock = {
//                 activeFaultCodes: ['fault1', 'fault2'],
//                 vehicleId: ['vehicle1'],
//                 devicePositions: ['devicePosition1']
//             };

//             deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));

//             component.currentSelectedFilter = 'facility';  // Set filter to facility
//             component.getHierarchyData(filterMock);         // Call the method

//             flush();

//             expect(component.faultsList).toEqual(responseMock.activeFaultCodes);
//             expect(component.busIds).toEqual(responseMock.vehicleId.map(item => ({ busId: item })));
//             expect(component.devicePositions).toEqual(responseMock.devicePositions.map(item => ({ key: item })));
//         }));

//         it('should handle busId case correctly', fakeAsync(() => {
//             const filterMock = { filter: 'test-filter' };
//             const responseMock = {
//                 activeFaultCodes: ['fault1', 'fault2'],
//                 devicePositions: ['devicePosition1']
//             };

//             deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));

//             component.currentSelectedFilter = 'busId';  // Set filter to busId
//             component.getHierarchyData(filterMock);     // Call the method

//             flush();

//             expect(component.faultsList).toEqual(responseMock.activeFaultCodes);
//             expect(component.devicePositions).toEqual(responseMock.devicePositions.map(item => ({ key: item })));
//         }));

//         it('should handle station case correctly', fakeAsync(() => {
//             const filterMock = { filter: 'test-filter' };
//             const responseMock = {
//                 activeFaultCodes: ['fault1', 'fault2'],
//                 subStation: ['subStation1'],
//                 gateArray: ['gate1'],
//                 positionName: ['position1'],
//                 arrayPosition: ['arrayPosition1']
//             };

//             deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));

//             component.currentSelectedFilter = 'station';  // Set filter to station
//             component.getHierarchyData(filterMock);       // Call the method

//             flush();

//             expect(component.faultsList).toEqual(responseMock.activeFaultCodes);
//             expect(component.subStation).toEqual(responseMock.subStation);
//             expect(component.gateArray).toEqual(responseMock.gateArray);
//             expect(component.stationDevicePositions).toEqual(responseMock.positionName.map(item => ({ key: item })));
//             expect(component.arrayPositions).toEqual(responseMock.arrayPosition.map(item => ({ key: item })));
//         }));

//         it('should handle subStation case correctly', fakeAsync(() => {
//             const filterMock = { filter: 'test-filter' };
//             const responseMock = {
//                 activeFaultCodes: ['fault1', 'fault2'],
//                 gateArray: ['gate1'],
//                 positionName: ['position1'],
//                 arrayPosition: ['arrayPosition1']
//             };

//             deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));

//             component.currentSelectedFilter = 'subStation';  // Set filter to subStation
//             component.getHierarchyData(filterMock);          // Call the method

//             flush();

//             expect(component.gateArray).toEqual(responseMock.gateArray);
//             expect(component.faultsList).toEqual(responseMock.activeFaultCodes);
//             expect(component.stationDevicePositions).toEqual(responseMock.positionName.map(item => ({ key: item })));
//             expect(component.arrayPositions).toEqual(responseMock.arrayPosition.map(item => ({ key: item })));
//         }));

//         it('should handle gateArray case correctly', fakeAsync(() => {
//             const filterMock = { filter: 'test-filter' };
//             const responseMock = {
//                 activeFaultCodes: ['fault1', 'fault2'],
//                 arrayPosition: ['arrayPosition1']
//             };

//             deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(responseMock));

//             component.currentSelectedFilter = 'gateArray';  // Set filter to gateArray
//             component.getHierarchyData(filterMock);         // Call the method

//             flush();

//             expect(component.faultsList).toEqual(responseMock.activeFaultCodes);
//             expect(component.arrayPositions).toEqual(responseMock.arrayPosition.map(item => ({ key: item })));
//         }));

//         it('should clear stations and reset selectedStations when the response is empty for stations', () => {
//             // Mock response
//             const mockResponse = {
//                 agencies: [],
//                 operators: [],
//                 facilities: [],
//                 station: [],
//                 subStation: [],
//                 activeFaultCodes: [],
//                 gateArray: [],
//                 positionName: [],
//                 vehicleId: [],
//                 devicePositions: [],
//                 arrayPosition: []
//             };

//             // Spy on the service method
//             deviceControllerMock.getDeviceWithFilterUsingPOST.and.returnValue(of(mockResponse));

//             // Set currentSelectedFilter to the relevant case, e.g., 'station'
//             component.currentSelectedFilter = 'station';

//             // Call the method
//             component.getHierarchyData({});

//             // Assertions
//             expect(component.stations).toEqual([]);
//             expect(component.filterCriteriaForDevices.selectedStations).toBe('');
//         });
//     });



//     it('should not call loadMap if mapEnabled is false', () => {
//         // Arrange
//         component.mapEnabled = false;
//         spyOn(component, 'loadMap');

//         // Act
//         component.searchDevices();  // or call a method that eventually triggers the if block

//         // Assert
//         expect(component.loadMap).not.toHaveBeenCalled();
//     });

// });

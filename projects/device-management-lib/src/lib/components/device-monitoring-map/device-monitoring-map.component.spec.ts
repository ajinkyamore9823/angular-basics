// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { NO_ERRORS_SCHEMA } from '@angular/core';
// import { IntercomService } from 'common-lib';
// import { DeviceControllerService } from 'api-lib';
// import { DeviceMonitoringMapComponent } from './device-monitoring-map.component';
// import { TranslateModule } from '@ngx-translate/core';

// describe('DeviceMonitoringMapComponent', () => {
//   let component: DeviceMonitoringMapComponent;
//   let fixture: ComponentFixture<DeviceMonitoringMapComponent>;

//   beforeEach(() => {
//     const intercomServiceStub = () => ({ getPersist: string => ({}) });
//     const deviceControllerServiceStub = () => ({
//       getDeviceDetailsBySearchUsingPOST: (filter, number, number1) => ({
//         subscribe: f => f({})
//       })
//     });
//     TestBed.configureTestingModule({
//       schemas: [NO_ERRORS_SCHEMA],
//       imports:[TranslateModule.forRoot()],
//       declarations: [DeviceMonitoringMapComponent],
//       providers: [
//         { provide: IntercomService, useFactory: intercomServiceStub },
//         {
//           provide: DeviceControllerService,
//           useFactory: deviceControllerServiceStub
//         }
//       ]
//     });
//     fixture = TestBed.createComponent(DeviceMonitoringMapComponent);
//     component = fixture.componentInstance;
//   });

//   it('can load instance', () => {
//     expect(component).toBeTruthy();
//   });

//   it(`lng has default value`, () => {
//     expect(component.lng).toEqual([]);
//   });

//   it(`lat has default value`, () => {
//     expect(component.lat).toEqual([]);
//   });

//   it(`remainingText has default value`, () => {
//     expect(component.remainingText).toEqual(500);
//   });

//   it(`rows has default value`, () => {
//     expect(component.rows).toEqual([]);
//   });

//   // describe('ngOnInit', () => {
//   //   it('makes expected calls', () => {
//   //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
//   //       IntercomService
//   //     );
//   //     spyOn(component, 'loadMap').and.callThrough();
//   //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
//   //     component.ngOnInit();
//   //     expect(component.loadMap).toHaveBeenCalled();
//   //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('ngOnChanges', () => {
//   //   it('makes expected calls', () => {
//   //     spyOn(component, 'getDevicessByGeofence').and.callThrough();
//   //     component.ngOnChanges();
//   //     expect(component.getDevicessByGeofence).toHaveBeenCalled();
//   //   });
//   // });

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

//   // describe('searchDevices', () => {
//   //   it('makes expected calls', () => {
//   //     const deviceControllerServiceStub: DeviceControllerService = fixture.debugElement.injector.get(
//   //       DeviceControllerService
//   //     );
//   //     spyOn(component, 'locationQueryGen').and.callThrough();
//   //     spyOn(component, 'loadMap').and.callThrough();
//   //     spyOn(
//   //       deviceControllerServiceStub,
//   //       'getDeviceDetailsBySearchUsingPOST'
//   //     ).and.callThrough();
//   //     component.searchDevices();
//   //     expect(component.locationQueryGen).toHaveBeenCalled();
//   //     expect(component.loadMap).toHaveBeenCalled();
//   //     expect(
//   //       deviceControllerServiceStub.getDeviceDetailsBySearchUsingPOST
//   //     ).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('onGoClicked', () => {
//   //   it('makes expected calls', () => {
//   //     spyOn(component, 'onFilter').and.callThrough();
//   //     component.onGoClicked();
//   //     expect(component.onFilter).toHaveBeenCalled();
//   //   });
//   // });

//   it('should initialize filterCriteriaForDevices and selectedCustomer', () => {

//     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
//       IntercomService
//     );
//     spyOn(localStorage, 'getItem').and.returnValue(null);
//     spyOn(intercomServiceStub, 'getPersist').and.returnValue({
//       customerId: "456",
//       name: "Test Customer"
//     });

//     component.ngOnInit();

//     expect(component.selectedCustomer).toEqual({
//       customerId: "456",
//       name: "Test Customer"
//     });
//     expect(component.filterCriteriaForDevices).toEqual({
//       deviceTypeId: "",
//       selectedConnectionStatus: "",
//       selectedFaultsStatus: "",
//       selectedOperationalStatus: "",
//       location: {}
//     });
//     // setTimeout(() => {
//     //   expect(component.loadMap).toHaveBeenCalled();
//     // }, 501); // Adjust timeout as per your requirement
//     // expect(component.selectedCustomer).toBeUndefined();
//   });


//   // it('should call onFilter when onGoClicked is called', () => {
//   //   // Spy on the onFilter method
//   //   spyOn(component, 'onFilter');

//   //   // Call the method to be tested
//   //   component.onGoClicked();

//   //   // Verify that onFilter has been called
//   //   expect(component.onFilter).toHaveBeenCalled();
//   // });
// });

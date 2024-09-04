// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { NO_ERRORS_SCHEMA } from '@angular/core';
// import { ErrorHandlingService } from 'common-lib';
// import { IntercomService } from 'common-lib';
// import { Router } from '@angular/router';
// import { DeviceTypeControllerService } from 'api-lib';
// import { EditDeviceTypeScreenComponent } from './edit-device-type-screen.component';

// describe('EditDeviceTypeScreenComponent', () => {
//   let component: EditDeviceTypeScreenComponent;
//   let fixture: ComponentFixture<EditDeviceTypeScreenComponent>;

//   beforeEach(() => {
//     const errorHandlingServiceStub = () => ({});
//     const intercomServiceStub = () => ({
//       showToaster: (string, arg, eRROR) => ({}),
//       publish: (string, resp) => ({}),
//       getPersist: string => ({})
//     });
//     const routerStub = () => ({ navigateByUrl: string => ({}) });
//     const deviceTypeControllerServiceStub = () => ({
//       updateDeviceTypeUsingPUT: (selectedDeviceTypeId, params) => ({
//         subscribe: f => f({})
//       }),
//       getDeviceTypeByIdUsingGET: selectedDeviceTypeId => ({
//         subscribe: f => f({})
//       })
//     });
//     TestBed.configureTestingModule({
//       schemas: [NO_ERRORS_SCHEMA],
//       declarations: [EditDeviceTypeScreenComponent],
//       providers: [
//         { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
//         { provide: IntercomService, useFactory: intercomServiceStub },
//         { provide: Router, useFactory: routerStub },
//         {
//           provide: DeviceTypeControllerService,
//           useFactory: deviceTypeControllerServiceStub
//         }
//       ]
//     });
//     fixture = TestBed.createComponent(EditDeviceTypeScreenComponent);
//     component = fixture.componentInstance;
//   });

//   afterEach(() => {
//     fixture.destroy();
//   });

//   // it('can load instance', () => {
//   //   expect(component).toBeTruthy();
//   // });

//   // it(`content has default value`, () => {
//   //   expect(component.content).toEqual([]);
//   // });

//   // it(`missedFields has default value`, () => {
//   //   expect(component.missedFields).toEqual([]);
//   // });

//   describe('cancleClicked', () => {
//     // it('makes expected calls', () => {
//     //   spyOn(component, 'onCancel').and.callThrough();
//     //   component.cancleClicked();
//     //   expect(component.onCancel).toHaveBeenCalled();
//     // });
//   });

//   // describe('saveDevice', () => {
//   //   it('makes expected calls', () => {
//   //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
//   //       IntercomService
//   //     );
//   //     const deviceTypeControllerServiceStub: DeviceTypeControllerService = fixture.debugElement.injector.get(
//   //       DeviceTypeControllerService
//   //     );
//   //     spyOn(component, 'getformControls').and.callThrough();
//   //     spyOn(component, 'validate').and.callThrough();
//   //     spyOn(component, 'onCancel').and.callThrough();
//   //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
//   //     spyOn(intercomServiceStub, 'publish').and.callThrough();
//   //     spyOn(
//   //       deviceTypeControllerServiceStub,
//   //       'updateDeviceTypeUsingPUT'
//   //     ).and.callThrough();
//   //     component.saveDevice();
//   //     expect(component.getformControls).toHaveBeenCalled();
//   //     expect(component.validate).toHaveBeenCalled();
//   //     expect(component.onCancel).toHaveBeenCalled();
//   //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
//   //     expect(intercomServiceStub.publish).toHaveBeenCalled();
//   //     expect(
//   //       deviceTypeControllerServiceStub.updateDeviceTypeUsingPUT
//   //     ).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('ngOnInit', () => {
//   //   it('makes expected calls', () => {
//   //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
//   //       IntercomService
//   //     );
//   //     const routerStub: Router = fixture.debugElement.injector.get(Router);
//   //     const deviceTypeControllerServiceStub: DeviceTypeControllerService = fixture.debugElement.injector.get(
//   //       DeviceTypeControllerService
//   //     );
//   //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
//   //     spyOn(routerStub, 'navigateByUrl').and.callThrough();
//   //     spyOn(
//   //       deviceTypeControllerServiceStub,
//   //       'getDeviceTypeByIdUsingGET'
//   //     ).and.callThrough();
//   //     component.ngOnInit();
//   //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
//   //     expect(routerStub.navigateByUrl).toHaveBeenCalled();
//   //     expect(
//   //       deviceTypeControllerServiceStub.getDeviceTypeByIdUsingGET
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

//   describe('onCancel', () => {
//     // it('makes expected calls', () => {
//     //   const routerStub: Router = fixture.debugElement.injector.get(Router);
//     //   spyOn(routerStub, 'navigateByUrl').and.callThrough();
//     //   component.onCancel();
//     //   expect(routerStub.navigateByUrl).toHaveBeenCalled();
//     // });
//   });
// });

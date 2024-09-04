// import { TestBed } from '@angular/core/testing';
// import { DeviceTypeControllerService } from 'api-lib';
// import { DeviceManagementLibService } from './device-management-lib.service';

// describe('DeviceManagementLibService', () => {
//   let service: DeviceManagementLibService;

//   beforeEach(() => {
//     const deviceTypeControllerServiceStub = () => ({
//       getDeviceTypesUsingGET: () => ({ subscribe: f => f({}) }),
//       createDeviceTypeUsingPOST: deviceTypeRequestDTO => ({
//         subscribe: f => f({})
//       }),
//       getDeviceTypeByIdUsingGET: deviceTypeId => ({ subscribe: f => f({}) }),
//       mapHardwareComponentsToDeviceTypeUsingPOST: (
//         hardwareComponents,
//         deviceTypeId
//       ) => ({ subscribe: f => f({}) }),
//       mapWriteBackCommandsToDeviceTypeUsingPOST: (
//         deviceTypeId,
//         writeBackCommand
//       ) => ({ subscribe: f => f({}) }),
//       getWbCommandsForDeviceTypeUsingGET: deviceTypeId => ({
//         subscribe: f => f({})
//       }),
//       getHardwareComponentsForDeviceTypeUsingGET: deviceTypeId => ({
//         subscribe: f => f({})
//       })
//     });
//     TestBed.configureTestingModule({
//       providers: [
//         DeviceManagementLibService,
//         {
//           provide: DeviceTypeControllerService,
//           useFactory: deviceTypeControllerServiceStub
//         }
//       ]
//     });
//     service = TestBed.get(DeviceManagementLibService);
//   });

//   // it('can load instance', () => {
//   //   expect(service).toBeTruthy();
//   // });

//   describe('getDeviceTypeList', () => {
//     // it('makes expected calls', () => {
//     //   const deviceTypeControllerServiceStub: DeviceTypeControllerService = TestBed.get(
//     //     DeviceTypeControllerService
//     //   );
//     //   spyOn(
//     //     deviceTypeControllerServiceStub,
//     //     'getDeviceTypesUsingGET'
//     //   ).and.callThrough();
//     //   service.getDeviceTypeList();
//     //   expect(
//     //     deviceTypeControllerServiceStub.getDeviceTypesUsingGET
//     //   ).toHaveBeenCalled();
//     // });
//   });
// });

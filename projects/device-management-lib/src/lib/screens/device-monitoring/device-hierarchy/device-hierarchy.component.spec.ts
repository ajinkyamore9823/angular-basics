// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { NO_ERRORS_SCHEMA } from '@angular/core';
// import { DeviceControllerService, DeviceResponseDTO } from 'api-lib';
// import { IntercomService } from 'common-lib';
// import { DeviceHierarchyComponent } from './device-hierarchy.component';
// import { of } from 'rxjs';
// import { HttpResponse } from '@angular/common/http';
// import { TranslateModule } from '@ngx-translate/core';

// describe('DeviceHierarchyComponent', () => {
//   let component: DeviceHierarchyComponent;
//   let fixture: ComponentFixture<DeviceHierarchyComponent>;
//   let intercomService: IntercomService;
//   let deviceControllerService: DeviceControllerService;

//   beforeEach(() => {
//     const deviceControllerServiceStub = () => ({
//       getDeviceByIdUsingGET: deviceId => ({ subscribe: f => f({}) }),
//       getDeviceHierarchyByDeviceIdUsingGET: deviceId => ({
//         subscribe: f => f({})
//       })
//     });
//     const intercomServiceStub = () => ({
//       getPersist: string => ({}),
//       setPersist: (string, data) => ({})
//     });
//     TestBed.configureTestingModule({
//       schemas: [NO_ERRORS_SCHEMA],
//       imports:[TranslateModule.forRoot()],
//       declarations: [DeviceHierarchyComponent],
//       providers: [
//         {
//           provide: DeviceControllerService,
//           useFactory: deviceControllerServiceStub
//         },
//         { provide: IntercomService, useFactory: intercomServiceStub }
//       ]
//     });
//     fixture = TestBed.createComponent(DeviceHierarchyComponent);
//     component = fixture.componentInstance;
//     deviceControllerService = TestBed.inject(DeviceControllerService);
//     intercomService = TestBed.inject(IntercomService);
//   });

//   afterEach(() => {
//     fixture.destroy();
//   });

//   it('can load instance', () => {
//     expect(component).toBeTruthy();
//   });

//   it(`deviceId has default value`, () => {
//     expect(component.deviceId).toEqual(false);
//   });

//   describe('ngOnInit', () => {
//     it('makes expected calls', () => {
//       const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
//         IntercomService
//       );
//       spyOn(component, 'fetchInfo').and.callThrough();
//       spyOn(intercomServiceStub, 'getPersist').and.callThrough();
//       component.ngOnInit();
//       expect(component.fetchInfo).toHaveBeenCalled();
//       expect(intercomServiceStub.getPersist).toHaveBeenCalled();
//     });
//   });

//   it('should set selectedDevice and call fetchInfo when device.deviceId is truthy', () => {
//     // Arrange
//     const device = { deviceId: 'device-id' };
//     const data: DeviceResponseDTO = {
//       // Populate with necessary properties
//     };
//     const getPersistSpy = spyOn(intercomService, 'getPersist').and.returnValue(device);
//     const setPersistSpy = spyOn(intercomService, 'setPersist');
//     const getDeviceByIdSpy = spyOn(deviceControllerService, 'getDeviceByIdUsingGET').and.returnValue(
//       of(new HttpResponse<DeviceResponseDTO>({ body: data }) as any)
//     );
//     const fetchInfoSpy = spyOn(component, 'fetchInfo');
  
//     // Act
//     component.selectSidebarItem(device);
  
//     // Assert
//     expect(getPersistSpy).toHaveBeenCalledWith('selectedDevice');
//     expect(setPersistSpy).not.toHaveBeenCalledWith('selectedDevice', data);
//     expect(getDeviceByIdSpy).toHaveBeenCalledWith(device.deviceId);
//     expect(fetchInfoSpy).not.toHaveBeenCalledWith(data);
//   });
  

//   it('should set selectedDevice and call fetchInfo when device.deviceId is falsy', () => {
//     // Arrange
//     const device = [{ deviceId: 'device-id' }];
//     const getPersistSpy = spyOn(intercomService, 'getPersist').and.returnValue(device[0]);
//     const setPersistSpy = spyOn(intercomService, 'setPersist');
//     const fetchInfoSpy = spyOn(component, 'fetchInfo');
  
//     // Act
//     component.selectSidebarItem(device);
  
//     // Assert
//     expect(getPersistSpy).not.toHaveBeenCalledWith('selectedDevice');
//     expect(setPersistSpy).toHaveBeenCalledWith('selectedDevice', device[0]);
//     expect(fetchInfoSpy).toHaveBeenCalledWith(device[0]);
//   });

// });

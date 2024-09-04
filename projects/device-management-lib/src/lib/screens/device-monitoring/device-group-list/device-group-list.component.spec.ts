// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { NO_ERRORS_SCHEMA } from '@angular/core';
// import { ErrorHandlingService } from 'common-lib';
// import { IntercomService } from 'common-lib';
// import { DeviceGroupControllerService } from 'api-lib';
// import { DeviceGroupListComponent } from './device-group-list.component';
// import { TranslateModule } from '@ngx-translate/core';

// describe('DeviceGroupListComponent', () => {
//   let component: DeviceGroupListComponent;
//   let fixture: ComponentFixture<DeviceGroupListComponent>;

//   beforeEach(() => {
//     const errorHandlingServiceStub = () => ({});
//     const intercomServiceStub = () => ({ getPersist: string => ({}) });
//     const deviceGroupControllerServiceStub = () => ({
//       getDeviceGroupsByDeviceUsingGET: deviceId => ({ subscribe: f => f({}) })
//     });
//     TestBed.configureTestingModule({
//       schemas: [NO_ERRORS_SCHEMA],
//       imports:[TranslateModule.forRoot()],
//       declarations: [DeviceGroupListComponent],
//       providers: [
//         { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
//         { provide: IntercomService, useFactory: intercomServiceStub },
//         {
//           provide: DeviceGroupControllerService,
//           useFactory: deviceGroupControllerServiceStub
//         }
//       ]
//     });
//     fixture = TestBed.createComponent(DeviceGroupListComponent);
//     component = fixture.componentInstance;
//   });

//   afterEach(() => {
//     fixture.destroy();
//   });

//   it('can load instance', () => {
//     expect(component).toBeTruthy();
//   });

//   it(`displayedColumns has default value`, () => {
//     expect(component.displayedColumns).toEqual([
//       `groupName`,
//       `groupID`,
//       `timeStamp`
//     ]);
//   });

//   describe('ngOnInit', () => {
//     it('makes expected calls', () => {
//       const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
//         IntercomService
//       );
//       const deviceGroupControllerServiceStub: DeviceGroupControllerService = fixture.debugElement.injector.get(
//         DeviceGroupControllerService
//       );
//       spyOn(intercomServiceStub, 'getPersist').and.callThrough();
//       spyOn(
//         deviceGroupControllerServiceStub,
//         'getDeviceGroupsByDeviceUsingGET'
//       ).and.callThrough();
//       component.ngOnInit();
//       expect(intercomServiceStub.getPersist).toHaveBeenCalled();
//       expect(
//         deviceGroupControllerServiceStub.getDeviceGroupsByDeviceUsingGET
//       ).toHaveBeenCalled();
//     });
//   });

//   it('should log the page to the console', () => {
//     // Arrange
//     const page = 'testPage';

//     // Act
//     spyOn(console, 'log'); // Spy on console.log
//     component.afterPageSelected(page);

//     // Assert
//     expect(console.log).toHaveBeenCalledWith(page);
//   });

// });

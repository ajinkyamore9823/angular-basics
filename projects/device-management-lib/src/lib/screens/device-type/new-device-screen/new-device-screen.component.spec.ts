import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ErrorHandlingService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { Router } from '@angular/router';
import { DeviceTypeControllerService } from 'api-lib';
import { NewDeviceScreenComponent } from './new-device-screen.component';

describe('NewDeviceScreenComponent', () => {
  let component: NewDeviceScreenComponent;
  let fixture: ComponentFixture<NewDeviceScreenComponent>;

  beforeEach(() => {
    const errorHandlingServiceStub = () => ({});
    const intercomServiceStub = () => ({
      showToaster: (string, arg, eRROR) => ({}),
      publish: (string, createdDeviceType) => ({}),
      setPersist: (string, createdDeviceType) => ({}),
      setSelectedModule: string => ({})
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const deviceTypeControllerServiceStub = () => ({
      createDeviceTypeUsingPOST: newDeviceType => ({ subscribe: f => f({}) })
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [NewDeviceScreenComponent],
      providers: [
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: Router, useFactory: routerStub },
        {
          provide: DeviceTypeControllerService,
          useFactory: deviceTypeControllerServiceStub
        }
      ]
    });
    fixture = TestBed.createComponent(NewDeviceScreenComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    fixture.destroy();
  });

  // it('can load instance', () => {
  //   expect(component).toBeTruthy();
  // });

  // it(`missedFields has default value`, () => {
  //   expect(component.missedFields).toEqual([]);
  // });

  describe('cancleClicked', () => {
    // it('makes expected calls', () => {
    //   const routerStub: Router = fixture.debugElement.injector.get(Router);
    //   spyOn(routerStub, 'navigateByUrl').and.callThrough();
    //   component.cancleClicked();
    //   expect(routerStub.navigateByUrl).toHaveBeenCalled();
    // });
  });

  // describe('createNewDeviceType', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'saveDevice').and.callThrough();
  //     component.createNewDeviceType();
  //     expect(component.saveDevice).toHaveBeenCalled();
  //   });
  // });

  // describe('saveDevice', () => {
  //   it('makes expected calls', () => {
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     const routerStub: Router = fixture.debugElement.injector.get(Router);
  //     const deviceTypeControllerServiceStub: DeviceTypeControllerService = fixture.debugElement.injector.get(
  //       DeviceTypeControllerService
  //     );
  //     spyOn(component, 'validate').and.callThrough();
  //     spyOn(component, 'getformControls').and.callThrough();
  //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
  //     spyOn(intercomServiceStub, 'publish').and.callThrough();
  //     spyOn(intercomServiceStub, 'setPersist').and.callThrough();
  //     spyOn(routerStub, 'navigateByUrl').and.callThrough();
  //     spyOn(
  //       deviceTypeControllerServiceStub,
  //       'createDeviceTypeUsingPOST'
  //     ).and.callThrough();
  //     component.saveDevice();
  //     expect(component.validate).toHaveBeenCalled();
  //     expect(component.getformControls).toHaveBeenCalled();
  //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
  //     expect(intercomServiceStub.publish).toHaveBeenCalled();
  //     expect(intercomServiceStub.setPersist).toHaveBeenCalled();
  //     expect(routerStub.navigateByUrl).toHaveBeenCalled();
  //     expect(
  //       deviceTypeControllerServiceStub.createDeviceTypeUsingPOST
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

  describe('ngOnInit', () => {
    // it('makes expected calls', () => {
    //   const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
    //     IntercomService
    //   );
    //   spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
    //   component.ngOnInit();
    //   expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
    // });
  });
});

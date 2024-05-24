import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ErrorHandlingService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { CommandResourceService } from 'api-lib';
import { DeviceMonCmdHistComponent } from './device-mon-cmd-hist.component';

describe('DeviceMonCmdHistComponent', () => {
  let component: DeviceMonCmdHistComponent;
  let fixture: ComponentFixture<DeviceMonCmdHistComponent>;

  beforeEach(() => {
    const errorHandlingServiceStub = () => ({});
    const intercomServiceStub = () => ({ getPersist: string => ({}) });
    const commandResourceServiceStub = () => ({
      getByDeviceIDUsingGET: deviceId => ({ subscribe: f => f({}) })
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [DeviceMonCmdHistComponent],
      providers: [
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        {
          provide: CommandResourceService,
          useFactory: commandResourceServiceStub
        }
      ]
    });
    fixture = TestBed.createComponent(DeviceMonCmdHistComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`displayedColumns has default value`, () => {
    expect(component.displayedColumns).toEqual([
      `commandName`,
      `commandData`,
      `timeStamp`
    ]);
  });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     const commandResourceServiceStub: CommandResourceService = fixture.debugElement.injector.get(
  //       CommandResourceService
  //     );
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     spyOn(
  //       commandResourceServiceStub,
  //       'getByDeviceIDUsingGET'
  //     ).and.callThrough();
  //     component.ngOnInit();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //     expect(
  //       commandResourceServiceStub.getByDeviceIDUsingGET
  //     ).toHaveBeenCalled();
  //   });
  // });

  it('should log the provided page value', () => {
    const spyConsoleLog = spyOn(console, 'log');

    const testPage = 'TestPage';
    component.afterPageSelected(testPage);

    expect(spyConsoleLog).toHaveBeenCalledWith(testPage);
  });
});

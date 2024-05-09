import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ErrorHandlingService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { DtcMasterControllerService, FaultControllerService } from 'api-lib';
import { DeviceActiveFaultsHistComponent } from './device-active-faults-hist.component';
import { MatDialogModule } from '@angular/material/dialog';
import { HttpClientModule } from '@angular/common/http';

describe('DeviceActiveFaultsHistComponent', () => {
  let component: DeviceActiveFaultsHistComponent;
  let fixture: ComponentFixture<DeviceActiveFaultsHistComponent>;

  beforeEach(() => {
    const errorHandlingServiceStub = () => ({});
    const intercomServiceStub = () => ({ getPersist: string => ({}) });
    const faultControllerServiceStub = () => ({
      getAllFaultsUsingGET: deviceId => ({ subscribe: f => f({}) })
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [MatDialogModule, HttpClientModule],
      declarations: [DeviceActiveFaultsHistComponent],
      providers: [
        DtcMasterControllerService,
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        {
          provide: FaultControllerService,
          useFactory: faultControllerServiceStub
        }
      ]
    });
    fixture = TestBed.createComponent(DeviceActiveFaultsHistComponent);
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
      `reportedOn`,
      `description`,
      `reasonCode`,
      `hardwareId`,
      `actionCol`
    ]);
  });

  it(`dataSource has default value`, () => {
    expect(component.dataSource).toEqual([]);
  });

  it(`isDesc has default value`, () => {
    expect(component.isDesc).toEqual(false);
  });

  describe('ngOnInit', () => {
    it('makes expected calls', () => {
      const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
        IntercomService
      );
      const faultControllerServiceStub: FaultControllerService = fixture.debugElement.injector.get(
        FaultControllerService
      );
      spyOn(intercomServiceStub, 'getPersist').and.callThrough();
      spyOn(
        faultControllerServiceStub,
        'getAllFaultsUsingGET'
      ).and.callThrough();
      component.ngOnInit();
      expect(intercomServiceStub.getPersist).toHaveBeenCalled();
      expect(
        faultControllerServiceStub.getAllFaultsUsingGET
      ).toHaveBeenCalled();
    });
  });
});

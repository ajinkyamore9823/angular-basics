import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  HttpClientTestingModule,
  HttpTestingController
} from '@angular/common/http/testing';
import { ErrorHandlingService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { DeviceResourcesService } from 'api-lib';
import { DeviceMonEventHistComponent } from './device-mon-event-hist.component';

describe('DeviceMonEventHistComponent', () => {
  let component: DeviceMonEventHistComponent;
  let fixture: ComponentFixture<DeviceMonEventHistComponent>;

  beforeEach(() => {
    const errorHandlingServiceStub = () => ({});
    const intercomServiceStub = () => ({ getPersist: string => ({}) });
    const deviceResourcesServiceStub = () => ({
      getDeviceEventsUsingPOST: serialNo => ({ subscribe: f => f({}) })
    });
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [DeviceMonEventHistComponent],
      providers: [
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        {
          provide: DeviceResourcesService,
          useFactory: deviceResourcesServiceStub
        }
      ]
    });
    fixture = TestBed.createComponent(DeviceMonEventHistComponent);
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
      `dateTime`,
      `eventCode`,
      `message`,
      `reasonCode`,
      `hardwareId`,
      `hardwarePosition`
    ]);
  });

  describe('ngOnInit', () => {
    it('makes expected calls', () => {
      const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
        IntercomService
      );
      const deviceResourcesServiceStub: DeviceResourcesService = fixture.debugElement.injector.get(
        DeviceResourcesService
      );
      spyOn(intercomServiceStub, 'getPersist').and.callThrough();
      spyOn(
        deviceResourcesServiceStub,
        'getDeviceEventsUsingPOST'
      ).and.callThrough();
      component.ngOnInit();
      expect(intercomServiceStub.getPersist).toHaveBeenCalled();
      expect(
        deviceResourcesServiceStub.getDeviceEventsUsingPOST
      ).toHaveBeenCalled();
    });
  });

  it('should log the page to the console', () => {
    // Arrange
    const page = 'testPage';

    // Act
    spyOn(console, 'log'); // Spy on console.log
    component.afterPageSelected(page);

    // Assert
    expect(console.log).toHaveBeenCalledWith(page);
  });
});

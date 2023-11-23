import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Renderer2 } from '@angular/core';
import { DeviceResourcesService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { DeviceMessageComponent } from './device-message.component';

describe('DeviceMessageComponent', () => {
  let component: DeviceMessageComponent;
  let fixture: ComponentFixture<DeviceMessageComponent>;
  
  beforeEach(() => {
        const renderer2Stub = () => ({
      createElement: string => ({ setAttribute: () => ({}) })
    });
    const deviceResourcesServiceStub = () => ({
      getWithFilterCriteriaUsingPOST2: (
        object,
        serialNo,
        selectedMessageType
      ) => ({ subscribe: f => f({}) }),
      getDownlaodUrlForFileUsingPOST: (downloadReq, deviceID, messageType) => ({
        subscribe: f => f({})
      })
    });
    const intercomServiceStub = () => ({
      showToaster: (string, string1, eRROR) => ({}),
      getPersist: string => ({})
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [DeviceMessageComponent],
      providers: [
        { provide: Renderer2, useFactory: renderer2Stub },
        {
          provide: DeviceResourcesService,
          useFactory: deviceResourcesServiceStub
        },
        { provide: IntercomService, useFactory: intercomServiceStub }
      ]
    });
    fixture = TestBed.createComponent(DeviceMessageComponent);
    component = fixture.componentInstance;
      });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`showDeviceMessage has default value`, () => {
    expect(component.showDeviceMessage).toEqual(true);
  });

  it(`showC has default value`, () => {
    expect(component.showC).toEqual(false);
  });

  it(`displayedColumns has default value`, () => {
    expect(component.displayedColumns).toEqual([
      `calendar`,
      `fileName`,
      `download`
    ]);
  });

  // it(`messageTypeOptions has default value`, () => {
  //   expect(component.messageTypeOptions).toEqual([, ,]);
  // });

  it(`defaultMessageType has default value`, () => {
    expect(component.defaultMessageType).toEqual(`Application Logs`);
  });

  it(`selectedMessageType has default value`, () => {
    expect(component.selectedMessageType).toEqual(`applicationlogs`);
  });

  it(`fileDetails has default value`, () => {
    expect(component.fileDetails).toEqual([]);
  });

  it(`weekdayshort has default value`, () => {
    expect(component.weekdayshort).toEqual([]);
  });

  it(`daysInMonth has default value`, () => {
    expect(component.daysInMonth).toEqual([]);
  });

  it(`blanks has default value`, () => {
    expect(component.blanks).toEqual([]);
  });

  it(`totalSlots has default value`, () => {
    expect(component.totalSlots).toEqual([]);
  });

  it(`rows has default value`, () => {
    expect(component.rows).toEqual([]);
  });

  it(`cells has default value`, () => {
    expect(component.cells).toEqual([]);
  });

  it(`showMonthTable has default value`, () => {
    expect(component.showMonthTable).toEqual(false);
  });

  it(`showCal has default value`, () => {
    expect(component.showCal).toEqual(false);
  });

  it(`value has default value`, () => {
    expect(component.value).toEqual(false);
  });

  it(`viewOnly has default value`, () => {
    expect(component.viewOnly).toEqual(false);
  });

  it(`isCompValid has default value`, () => {
    expect(component.isCompValid).toEqual(false);
  });

  it(`showCal2 has default value`, () => {
    expect(component.showCal2).toEqual(false);
  });

  // describe('checkDateRange', () => {
  //   it('makes expected calls', () => {
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
  //     component.checkDateRange();
  //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
  //   });
  // });

  describe('ngOnInit', () => {
    it('makes expected calls', () => {
      const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
        IntercomService
      );
      spyOn(intercomServiceStub, 'getPersist').and.callThrough();
      component.ngOnInit();
      expect(intercomServiceStub.getPersist).toHaveBeenCalled();
    });
  });
});

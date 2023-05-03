import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { DeviceGroupControllerService } from 'api-lib';
import { DeviceTypeControllerService } from 'api-lib';
import { DeviceMonitoringFilterComponent } from './device-monitoring-filter.component';

describe('DeviceMonitoringFilterComponent', () => {
  let component: DeviceMonitoringFilterComponent;
  let fixture: ComponentFixture<DeviceMonitoringFilterComponent>;

  beforeEach(() => {
    const deviceGroupControllerServiceStub = () => ({});
    const deviceTypeControllerServiceStub = () => ({
      getDeviceTypesUsingGET: (number, number1) => ({ subscribe: f => f({}) })
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [DeviceMonitoringFilterComponent],
      providers: [
        {
          provide: DeviceGroupControllerService,
          useFactory: deviceGroupControllerServiceStub
        },
        {
          provide: DeviceTypeControllerService,
          useFactory: deviceTypeControllerServiceStub
        }
      ]
    });
    fixture = TestBed.createComponent(DeviceMonitoringFilterComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  // it(`selectCols has default value`, () => {
  //   expect(component.selectCols).toEqual([, , , , , , , , , ,]);
  // });

  // it(`cols has default value`, () => {
  //   expect(component.cols).toEqual([]);
  // });

  it(`selectedTableColumn has default value`, () => {
    expect(component.selectedTableColumn).toEqual(`2 : Values Selected`);
  });

  it(`PAGES has default value`, () => {
    expect(component.PAGES).toEqual(1);
  });

  it(`PER_PAGE has default value`, () => {
    expect(component.PER_PAGE).toEqual(18);
  });

  it(`CURR_PAGE has default value`, () => {
    expect(component.CURR_PAGE).toEqual(1);
  });

  // it(`sortOptions2 has default value`, () => {
  //   expect(component.sortOptions2).toEqual([, , , ,]);
  // });

  // it(`sortOptions has default value`, () => {
  //   expect(component.sortOptions).toEqual([, , , , , , , ,]);
  // });

  // it(`selectOptions has default value`, () => {
  //   expect(component.selectOptions).toEqual([, , ,]);
  // });

  // it(`dataViewOptions has default value`, () => {
  //   expect(component.dataViewOptions).toEqual([,]);
  // });

  it(`sortType has default value`, () => {
    expect(component.sortType).toEqual([]);
  });

  it(`selectedDevicesForFilter has default value`, () => {
    expect(component.selectedDevicesForFilter).toEqual([]);
  });

  it(`devicesForFilter has default value`, () => {
    expect(component.devicesForFilter).toEqual([]);
  });

  it(`mapEnabled has default value`, () => {
    expect(component.mapEnabled).toEqual(false);
  });

  it(`showMenu has default value`, () => {
    expect(component.showMenu).toEqual(false);
  });

  it(`isSortViewClicked has default value`, () => {
    expect(component.isSortViewClicked).toEqual(false);
  });

  it(`devicesFound has default value`, () => {
    expect(component.devicesFound).toEqual(0);
  });

  it(`selectedDevices has default value`, () => {
    expect(component.selectedDevices).toEqual([]);
  });

  describe('ngOnInit', () => {
    it('makes expected calls', () => {
      spyOn(component, 'getDeviceTypes').and.callThrough();
      component.ngOnInit();
      expect(component.getDeviceTypes).toHaveBeenCalled();
    });
  });

  // describe('ngOnChanges', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'objectExists').and.callThrough();
  //     spyOn(component, 'onSelectDevice').and.callThrough();
  //     component.ngOnChanges();
  //     expect(component.objectExists).toHaveBeenCalled();
  //     expect(component.onSelectDevice).toHaveBeenCalled();
  //   });
  // });

  describe('getDeviceTypes', () => {
    it('makes expected calls', () => {
      const deviceTypeControllerServiceStub: DeviceTypeControllerService = fixture.debugElement.injector.get(
        DeviceTypeControllerService
      );
      spyOn(
        deviceTypeControllerServiceStub,
        'getDeviceTypesUsingGET'
      ).and.callThrough();
      component.getDeviceTypes();
      expect(
        deviceTypeControllerServiceStub.getDeviceTypesUsingGET
      ).toHaveBeenCalled();
    });
  });
});

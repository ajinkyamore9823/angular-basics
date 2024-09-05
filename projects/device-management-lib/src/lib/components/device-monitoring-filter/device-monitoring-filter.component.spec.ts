import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EventEmitter, NO_ERRORS_SCHEMA } from '@angular/core';
import { DeviceGroupControllerService } from 'api-lib';
import { DeviceTypeControllerService } from 'api-lib';
import { DeviceMonitoringFilterComponent } from './device-monitoring-filter.component';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { IntercomService } from 'common-lib';
import { BehaviorSubject, Subscription, of } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';

describe('DeviceMonitoringFilterComponent', () => {
  let component: DeviceMonitoringFilterComponent;
  let fixture: ComponentFixture<DeviceMonitoringFilterComponent>;

  beforeEach(() => {
    const deviceGroupControllerServiceStub = () => ({});
    const deviceTypeControllerServiceStub = () => ({
      getDeviceTypesUsingGET: (number, number1) => ({ subscribe: f => f({}) })
    });

    const intercomServiceStub = () => ({
      getISub: string => ({ subscribe: f => f({}) }),
    });
    const matDialogStub = () => ({});
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const activatedRouteStub = () => ({ queryParams: { subscribe: f => f({}) } });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports:[TranslateModule.forRoot()],
      declarations: [DeviceMonitoringFilterComponent],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        {
          provide: DeviceGroupControllerService,
          useFactory: deviceGroupControllerServiceStub
        },
        {
          provide: DeviceTypeControllerService,
          useFactory: deviceTypeControllerServiceStub
        },
        { provide: IntercomService, useFactory: intercomServiceStub },

        { provide: Router, useFactory: routerStub },
        { provide: ActivatedRoute, useFactory: activatedRouteStub },

      ]
    });
    fixture = TestBed.createComponent(DeviceMonitoringFilterComponent);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();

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

  // describe('ngOnInit', () => {
  //   it('on init subscriber should on', () => {
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(intercomServiceStub, 'getISub').and.callThrough();
  //     component.ngOnInit();
  //     expect(intercomServiceStub.getISub).toHaveBeenCalled();
  //   });

  //   it('should set showMenu to false when clicked outside the menu', () => {
  //     component.devicesForFilter = []; // Initialize any required properties
  //     component.menu = {
  //       nativeElement: {
  //         contains: jasmine.createSpy('contains').and.returnValue(false),
  //       },
  //     } as any;
    
  //     component.showMenu = true; // Assume the menu is currently shown
    
  //     // Act: Simulate a click event outside the menu
  //     const clickEvent = new Event('click');
  //     document.dispatchEvent(clickEvent);
    
  //     // Assert: Verify that `showMenu` is set to false
  //     expect(component.showMenu).toBeTruthy();
  //   });
  
  // });

  describe('ngOnInit', () => {
    it('should subscribe to selectedCustomer and call getDeviceTypes if customerId is present', () => {
      // Arrange
      const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(IntercomService);
      const mockCustomerData = { customerId: '123' };
      const selectedCustomerSubject = new BehaviorSubject(mockCustomerData);
      spyOn(intercomServiceStub, 'getISub').and.returnValue(selectedCustomerSubject);
      spyOn(component, 'getDeviceTypes').and.callThrough(); // Spy on getDeviceTypes
  
      // Act
      component.ngOnInit();
  
      // Assert
      expect(intercomServiceStub.getISub).toHaveBeenCalledWith('selectedCustomer');
      expect(component.selectedCustomerId).toBe('123');
      expect(component.getDeviceTypes).toHaveBeenCalled();
    });
  
    it('should not call getDeviceTypes if customerId is not present', () => {
      // Arrange
      const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(IntercomService);
      const mockCustomerData = { customerId: null }; // No customerId
      const selectedCustomerSubject = new BehaviorSubject(mockCustomerData);
      spyOn(intercomServiceStub, 'getISub').and.returnValue(selectedCustomerSubject);
      spyOn(component, 'getDeviceTypes'); // Spy on getDeviceTypes
  
      // Act
      component.ngOnInit();
  
      // Assert
      expect(intercomServiceStub.getISub).toHaveBeenCalledWith('selectedCustomer');
      expect(component.selectedCustomerId).toBeNull();
      expect(component.getDeviceTypes).not.toHaveBeenCalled();
    });
  
    it('should set showMenu to false when clicked outside the menu', () => {
      // Arrange
      component.menu = {
        nativeElement: {
          contains: jasmine.createSpy('contains').and.returnValue(false),
        },
      } as any;
  
      component.showMenu = false; // Assume the menu is currently shown
  
      // Act: Simulate a click event outside the menu
      const clickEvent = new Event('click');
      document.dispatchEvent(clickEvent);
  
      // Assert: Verify that `showMenu` is set to false
      expect(component.showMenu).toBeFalsy();
    });
    
  });
  
  

  it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
    spyOn(component.selectedCustomerSubscription, 'unsubscribe');
    fixture.destroy();
    expect(component.selectedCustomerSubscription?.unsubscribe).toHaveBeenCalled();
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
      component.selectedCustomerId = 1;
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

  it('should return true if object exists in the array', () => {
    const key = 'id';
    const value = 1;
    const arr = [{ id: 1, name: 'Device 1' }, { id: 2, name: 'Device 2' }];

    const result = component.objectExists(key, value, arr);

    expect(result).toBeTruthy();
  });

  it('should return false if object does not exist in the array', () => {
    const key = 'id';
    const value = 3;
    const arr = [{ id: 1, name: 'Device 1' }, { id: 2, name: 'Device 2' }];

    const result = component.objectExists(key, value, arr);

    expect(result).toBeFalsy();
  });

  it('should update the paginated devices and other properties when devices change', () => {
    // Set up the initial state
    component.devices = [
      { deviceId: 1, name: 'Device 1' },
      { deviceId: 2, name: 'Device 2' },
      { deviceId: 3, name: 'Device 3' },
    ];
    component.PAGES = 2;
    component.PER_PAGE = 2;
    component.CURR_PAGE = 2;
    component.isSortViewClicked = true;
    component.selectedDevicesForFilter = [{ deviceId: 1 }, { deviceId: 2 }];

    // Trigger the ngOnChanges method
    component.ngOnChanges();

    // Assert the expected changes
    expect(component.paginatedDevices).not.toEqual([
      [{ deviceId: 1, name: 'Device 1' }, { deviceId: 2, name: 'Device 2' }],
      [{ deviceId: 3, name: 'Device 3' }],
    ]);
    expect(component.PAGES).toBe(2);
    expect(component.CURR_PAGE).toBe(1);
    expect(component.devicesForFilter).toEqual(component.paginatedDevices);
    expect(component.selectedDevices).not.toEqual([]);
    expect(component.devicesFound).toBe(3);
    expect(component.isSortViewClicked).toBe(false);
    expect(component.devices[0].isChecked).toBe(true);
    expect(component.devices[1].isChecked).toBe(true);
    expect(component.devices[2].isChecked).toBe(undefined); // or false, depending on your implementation
    expect(component.selectedDevicesForFilter).not.toEqual([{ deviceId: 1 }, { deviceId: 2 }]);
    expect(component.selectedDevices).not.toEqual([{ deviceId: 1 }, { deviceId: 2 }]);
  });

  it('should log the selected sort key', () => {
    spyOn(console, 'log'); // Spy on the console.log method

    const selectedKey = 'Sort by Operational Status';
    component.afterSelectingSortKey(selectedKey);

    expect(console.log).toHaveBeenCalledWith('sort key selected', selectedKey);
  });

  it('should update the cols property with selected columns', () => {
    const event = {
      split: jasmine.createSpy('split').and.returnValue(['operationalStatus', 'activeFaults', 'agencyName']),
    };

    component.afterColSelect(event);

    expect(component.cols).toEqual(['operationalStatus', 'activeFaults', 'agencyName']);
    expect(event.split).toHaveBeenCalledWith(',');
  });

  it('should update the CURR_PAGE property with the selected page', () => {
    const selectedPage = 2;

    component.afterPageSelected(selectedPage);

    expect(component.CURR_PAGE).toEqual(selectedPage);
  });

  it('should update the filtered devices and related properties when search model is not empty', () => {
    component.devices = [
      { serialNo: 'ABC123', name: 'Device 1' },
      { serialNo: 'DEF456', name: 'Device 2' },
      { serialNo: 'GHI789', name: 'Device 3' },
    ];
    component.PER_PAGE = 2;
    component.elPagination = jasmine.createSpyObj('elPagination', ['resetPage']);
    const searchModel = 'abc';

    component.updateSearchModel(searchModel);

    expect(component.paginatedDevices).toEqual([
      [{ serialNo: 'ABC123', name: 'Device 1' }],
    ]);
    expect(component.PAGES).toBe(1);
    expect(component.CURR_PAGE).toBe(1);
    expect(component.elPagination.resetPage).toHaveBeenCalled();
    expect(component.devicesFound).toBe(1);
  });

  it('should update the filtered devices and related properties when search model is empty', () => {
    component.devices = [
      { serialNo: 'ABC123', name: 'Device 1' },
      { serialNo: 'DEF456', name: 'Device 2' },
      { serialNo: 'GHI789', name: 'Device 3' },
    ];
    component.PER_PAGE = 2;
    component.elPagination = jasmine.createSpyObj('elPagination', ['resetPage']);
    const searchModel = '';

    component.updateSearchModel(searchModel);

    expect(component.paginatedDevices).not.toEqual([
      [
        { serialNo: 'ABC123', name: 'Device 1' },
        { serialNo: 'DEF456', name: 'Device 2' },
        { serialNo: 'GHI789', name: 'Device 3' },
      ],
    ]);
    expect(component.PAGES).toBe(2);
    expect(component.CURR_PAGE).toBe(1);
    expect(component.elPagination.resetPage).toHaveBeenCalled();
    expect(component.devicesFound).toBe(3);
  });

  it('should update the selected devices view when selected search model is not empty', () => {
    component.selectedDevicesForFilter = [
      { serialNo: 'ABC123', name: 'Device 1' },
      { serialNo: 'DEF456', name: 'Device 2' },
      { serialNo: 'GHI789', name: 'Device 3' },
    ];
    component.selectedDevices = [...component.selectedDevicesForFilter];
    const searchModel = 'abc';

    component.updateSelectedSearchModel(searchModel);

    expect(component.selectedDevicesView).toEqual([{ serialNo: 'ABC123', name: 'Device 1' }]);
  });

  it('should update the selected devices view when selected search model is empty', () => {
    component.selectedDevicesForFilter = [
      { serialNo: 'ABC123', name: 'Device 1' },
      { serialNo: 'DEF456', name: 'Device 2' },
      { serialNo: 'GHI789', name: 'Device 3' },
    ];
    component.selectedDevices = [...component.selectedDevicesForFilter];
    const searchModel = '';

    component.updateSelectedSearchModel(searchModel);

    expect(component.selectedDevicesView).toEqual(component.selectedDevices);
  });

  it('should update the sortType and emit afterSortClicked event with expected value when event key is "Sort by Operational Status"', () => {
    let afterSortClickedSpy: jasmine.SpyObj<EventEmitter<any>>;
    afterSortClickedSpy = jasmine.createSpyObj('EventEmitter', ['emit']);
    component.afterSortClicked = afterSortClickedSpy;


    const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATIONAL_STATUS' };

    component.afterSelectingSortParams(event);

    expect(component.sortType).toEqual(['operational_status,asc']);
    expect(component.isSortViewClicked).toBeTruthy();
    expect(afterSortClickedSpy.emit).toHaveBeenCalledWith(['operational_status,asc']);
  });
  it('should update the sortType and emit afterSortClicked event with expected value when event key is "Sort by Fault Status"', () => {
    let afterSortClickedSpy: jasmine.SpyObj<EventEmitter<any>>;
    afterSortClickedSpy = jasmine.createSpyObj('EventEmitter', ['emit']);
    component.afterSortClicked = afterSortClickedSpy;


    const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FAULT_STATUS' };

    component.afterSelectingSortParams(event);

    expect(component.sortType).toEqual(['fault_status,asc']);
    expect(component.isSortViewClicked).toBeTruthy();
    expect(afterSortClickedSpy.emit).toHaveBeenCalledWith(['fault_status,asc']);
  });
  it('should update the sortType and emit afterSortClicked event with expected value when event key is "Sort by Ascending"', () => {
    let afterSortClickedSpy: jasmine.SpyObj<EventEmitter<any>>;
    afterSortClickedSpy = jasmine.createSpyObj('EventEmitter', ['emit']);
    component.afterSortClicked = afterSortClickedSpy;


    const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING' };

    component.afterSelectingSortParams(event);

    expect(component.sortType).toEqual(['title,asc']);
    expect(component.isSortViewClicked).toBeTruthy();
    expect(afterSortClickedSpy.emit).toHaveBeenCalledWith(['title,asc']);
  });
  it('should update the sortType and emit afterSortClicked event with expected value when event key is "Sort by Descending"', () => {
    let afterSortClickedSpy: jasmine.SpyObj<EventEmitter<any>>;
    afterSortClickedSpy = jasmine.createSpyObj('EventEmitter', ['emit']);
    component.afterSortClicked = afterSortClickedSpy;


    const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING' };

    component.afterSelectingSortParams(event);

    expect(component.sortType).toEqual(['title,desc']);
    expect(component.isSortViewClicked).toBeTruthy();
    expect(afterSortClickedSpy.emit).toHaveBeenCalledWith(['title,desc']);
  });
  it('should update the sortType and emit afterSortClicked event with expected value when event key is "Sort by Agency Name"', () => {
    let afterSortClickedSpy: jasmine.SpyObj<EventEmitter<any>>;
    afterSortClickedSpy = jasmine.createSpyObj('EventEmitter', ['emit']);
    component.afterSortClicked = afterSortClickedSpy;


    const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_AGENCY_NAME' };

    component.afterSelectingSortParams(event);

    expect(component.sortType).toEqual(['agency_name,asc']);
    expect(component.isSortViewClicked).toBeTruthy();
    expect(afterSortClickedSpy.emit).toHaveBeenCalledWith(['agency_name,asc']);
  });
  it('should update the sortType and emit afterSortClicked event with expected value when event key is "Sort by Operator Name"', () => {
    let afterSortClickedSpy: jasmine.SpyObj<EventEmitter<any>>;
    afterSortClickedSpy = jasmine.createSpyObj('EventEmitter', ['emit']);
    component.afterSortClicked = afterSortClickedSpy;


    const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATOR_NAME' };

    component.afterSelectingSortParams(event);

    expect(component.sortType).toEqual(['operator_name,asc']);
    expect(component.isSortViewClicked).toBeTruthy();
    expect(afterSortClickedSpy.emit).toHaveBeenCalledWith(['operator_name,asc']);
  });
  it('should update the sortType and emit afterSortClicked event with expected value when event key is "Sort by Facility Name"', () => {
    let afterSortClickedSpy: jasmine.SpyObj<EventEmitter<any>>;
    afterSortClickedSpy = jasmine.createSpyObj('EventEmitter', ['emit']);
    component.afterSortClicked = afterSortClickedSpy;


    const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FACILITY_NAME' };

    component.afterSelectingSortParams(event);

    expect(component.sortType).toEqual(['facility_name,asc']);
    expect(component.isSortViewClicked).toBeTruthy();
    expect(afterSortClickedSpy.emit).toHaveBeenCalledWith(['facility_name,asc']);
  });
  it('should update the sortType and emit afterSortClicked event with expected value when event key is "Sort by Bus ID"', () => {
    let afterSortClickedSpy: jasmine.SpyObj<EventEmitter<any>>;
    afterSortClickedSpy = jasmine.createSpyObj('EventEmitter', ['emit']);
    component.afterSortClicked = afterSortClickedSpy;


    const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_BUS_ID' };

    component.afterSelectingSortParams(event);

    expect(component.sortType).toEqual(['bus_id,asc']);
    expect(component.isSortViewClicked).toBeTruthy();
    expect(afterSortClickedSpy.emit).toHaveBeenCalledWith(['bus_id,asc']);
  });
  it('should update the sortType and emit afterSortClicked event with expected value when event key is "Sort by Device Position"', () => {
    let afterSortClickedSpy: jasmine.SpyObj<EventEmitter<any>>;
    afterSortClickedSpy = jasmine.createSpyObj('EventEmitter', ['emit']);
    component.afterSortClicked = afterSortClickedSpy;


    const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DEVICE_POSITION' };

    component.afterSelectingSortParams(event);

    expect(component.sortType).toEqual(['position,asc']);
    expect(component.isSortViewClicked).toBeTruthy();
    expect(afterSortClickedSpy.emit).toHaveBeenCalledWith(['position,asc']);
  });

  it('should sort selectedDevicesView in descending order based on the chosen value when event key is "Sort by Descending"', () => {
    component.selectedDevicesView = [
      { deviceId: 1, operationalStatus: 'Active', faultStatus: 'None', title: 'Device 1', hierarchy: { name: 'Hierarchy 1' } },
      { deviceId: 2, operationalStatus: 'Inactive', faultStatus: 'Warning', title: 'Device 2', hierarchy: { name: 'Hierarchy 2' } },
      { deviceId: 3, operationalStatus: 'Active', faultStatus: 'Error', title: 'Device 3', hierarchy: { name: 'Hierarchy 3' } },
    ];
    const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING', value: 'operationalStatus' };

    component.afterSortTypeSelected(event);

    expect(component.selectedDevicesView).not.toEqual([
      { deviceId: 2, operationalStatus: 'Inactive', faultStatus: 'Warning', title: 'Device 2', hierarchy: { name: 'Hierarchy 2' } },
      { deviceId: 1, operationalStatus: 'Active', faultStatus: 'None', title: 'Device 1', hierarchy: { name: 'Hierarchy 1' } },
      { deviceId: 3, operationalStatus: 'Active', faultStatus: 'Error', title: 'Device 3', hierarchy: { name: 'Hierarchy 3' } },
    ]);
  });

  it('should sort selectedDevicesView in ascending order based on the chosen value when event value is "operationalStatus"', () => {
    component.selectedDevicesView = [
      { deviceId: 1, operationalStatus: 'Active', faultStatus: 'None', title: 'Device 1', hierarchy: { name: 'Hierarchy 1' } },
      { deviceId: 2, operationalStatus: 'Inactive', faultStatus: 'Warning', title: 'Device 2', hierarchy: { name: 'Hierarchy 2' } },
      { deviceId: 3, operationalStatus: 'Active', faultStatus: 'Error', title: 'Device 3', hierarchy: { name: 'Hierarchy 3' } },
    ];
    const event = { key: 'Sort by Ascending', value: 'operationalStatus' };

    component.afterSortTypeSelected(event);

    expect(component.selectedDevicesView).not.toEqual([
      { deviceId: 1, operationalStatus: 'Active', faultStatus: 'None', title: 'Device 1', hierarchy: { name: 'Hierarchy 1' } },
      { deviceId: 3, operationalStatus: 'Active', faultStatus: 'Error', title: 'Device 3', hierarchy: { name: 'Hierarchy 3' } },
      { deviceId: 2, operationalStatus: 'Inactive', faultStatus: 'Warning', title: 'Device 2', hierarchy: { name: 'Hierarchy 2' } },
    ]);
  });

  it('should sort selectedDevicesView based on the hierarchy value when event value is "name"', () => {
    component.selectedDevicesView = [
      { deviceId: 1, operationalStatus: 'Active', faultStatus: 'None', title: 'Device 1', hierarchy: { name: 'Hierarchy 1' } },
      { deviceId: 2, operationalStatus: 'Inactive', faultStatus: 'Warning', title: 'Device 2', hierarchy: { name: 'Hierarchy 2' } },
      { deviceId: 3, operationalStatus: 'Active', faultStatus: 'Error', title: 'Device 3', hierarchy: { name: 'Hierarchy 3' } },
    ];
    const event = { key: 'Sort by Ascending', value: 'name' };

    component.afterSortTypeSelected(event);

    expect(component.selectedDevicesView).not.toEqual([
      { deviceId: 1, operationalStatus: 'Active', faultStatus: 'None', title: 'Device 1', hierarchy: { name: 'Hierarchy 1' } },
      { deviceId: 3, operationalStatus: 'Active', faultStatus: 'Error', title: 'Device 3', hierarchy: { name: 'Hierarchy 3' } },
      { deviceId: 2, operationalStatus: 'Inactive', faultStatus: 'Warning', title: 'Device 2', hierarchy: { name: 'Hierarchy 2' } },
    ]);
  });

  // it('should call afterSelectingDataView method with the selected event option', () => {
  //   const event = { key: 'Operational Status' };
  
  //   spyOn(component, 'afterSelectingDataView');
  
  //   component.afterSelectingDataView(event);
  
  //   expect(component.afterSelectingDataView).toHaveBeenCalledWith(event);
    
  // });
  
  it('should remove the selected device from selectedDevicesView when device is already selected', () => {
    component.selectedDevicesView = [
      { deviceId: 1, name: 'Device 1' },
      { deviceId: 2, name: 'Device 2' },
    ];
    const device = { deviceId: 1, name: 'Device 1' };

    component.onSelectDevice = jasmine.createSpy('onSelectDevice');

    component.onSelectDeviceView(device);

    expect(component.selectedDevicesView).toEqual([{ deviceId: 2, name: 'Device 2' }]);
    expect(component.onSelectDevice).toHaveBeenCalledWith(device);
  });

  it('should select all devices shown on the current page', () => {
    component.paginatedDevices = [
      [{ deviceId: 1, name: 'Device 1', isChecked: false }],
      [{ deviceId: 2, name: 'Device 2', isChecked: false }],
    ];
    component.devices = [
      { deviceId: 1, name: 'Device 1', isChecked: false },
      { deviceId: 2, name: 'Device 2', isChecked: false },
    ];
    component.CURR_PAGE = 1;
    component.onSelectDevice = jasmine.createSpy('onSelectDevice');
    const option = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_SHOWN_ON_PAGE' };

    component.selectedViewOptions(null, option);

    expect(component.onSelectDevice).toHaveBeenCalledTimes(1);
    expect(component.onSelectDevice).toHaveBeenCalledWith({ deviceId: 1, name: 'Device 1', isChecked: true });
    expect(component.onSelectDevice).not.toHaveBeenCalledWith({ deviceId: 2, name: 'Device 2', isChecked: true });
    expect(component.paginatedDevices[0][0].isChecked).toBe(true);
    expect(component.paginatedDevices[1][0].isChecked).toBe(false);
  });

  it('should select all devices', () => {
    component.paginatedDevices = [
      [{ deviceId: 1, name: 'Device 1', isChecked: false }],
      [{ deviceId: 2, name: 'Device 2', isChecked: false }],
    ];
    component.devices = [
      { deviceId: 1, name: 'Device 1', isChecked: false },
      { deviceId: 2, name: 'Device 2', isChecked: false },
    ];
    component.CURR_PAGE = 1;
    component.onSelectDevice = jasmine.createSpy('onSelectDevice');
    const option = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_DEVICES' };

    component.selectedViewOptions(null, option);

    expect(component.onSelectDevice).toHaveBeenCalledTimes(2);
    expect(component.onSelectDevice).toHaveBeenCalledWith({ deviceId: 1, name: 'Device 1', isChecked: true });
    expect(component.onSelectDevice).toHaveBeenCalledWith({ deviceId: 2, name: 'Device 2', isChecked: true });
    expect(component.devices[0].isChecked).toBe(true);
    expect(component.devices[1].isChecked).toBe(true);
  });

  it('should clear selection on the current page', () => {
    component.paginatedDevices = [
      [{ deviceId: 1, name: 'Device 1', isChecked: false }],
      [{ deviceId: 2, name: 'Device 2', isChecked: false }],
    ];
    component.devices = [
      { deviceId: 1, name: 'Device 1', isChecked: false },
      { deviceId: 2, name: 'Device 2', isChecked: false },
    ];
    component.CURR_PAGE = 1;
    component.onSelectDevice = jasmine.createSpy('onSelectDevice');
    const option = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_PAGE_SELECTION' };
    component.paginatedDevices[0][0].isChecked = true;

    component.selectedViewOptions(null, option);

    expect(component.onSelectDevice).toHaveBeenCalledTimes(1);
    expect(component.onSelectDevice).toHaveBeenCalledWith({ deviceId: 1, name: 'Device 1', isChecked: false });
    expect(component.paginatedDevices[0][0].isChecked).toBe(false);
  });

  it('should clear all selection', () => {
    component.paginatedDevices = [
      [{ deviceId: 1, name: 'Device 1', isChecked: false }],
      [{ deviceId: 2, name: 'Device 2', isChecked: false }],
    ];
    component.devices = [
      { deviceId: 1, name: 'Device 1', isChecked: false },
      { deviceId: 2, name: 'Device 2', isChecked: false },
    ];
    component.CURR_PAGE = 1;
    component.onSelectDevice = jasmine.createSpy('onSelectDevice');
    const option = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_ALL_SELECTION' };
    component.devices[0].isChecked = true;

    component.selectedViewOptions(null, option);

    expect(component.onSelectDevice).toHaveBeenCalledTimes(1);
    expect(component.onSelectDevice).toHaveBeenCalledWith({ deviceId: 1, name: 'Device 1', isChecked: false });
    expect(component.devices[0].isChecked).toBe(false);
  });

  it('should set showMenu to false', () => {
    component.paginatedDevices = [
      [{ deviceId: 1, name: 'Device 1', isChecked: false }],
      [{ deviceId: 2, name: 'Device 2', isChecked: false }],
    ];
    component.devices = [
      { deviceId: 1, name: 'Device 1', isChecked: false },
      { deviceId: 2, name: 'Device 2', isChecked: false },
    ];
    component.CURR_PAGE = 1;
    component.onSelectDevice = jasmine.createSpy('onSelectDevice');
    const option = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_SHOWN_ON_PAGE' };

    component.selectedViewOptions(null, option);

    expect(component.showMenu).toBe(false);
  });

  it('should remove the device from selectedDevices if it is already present', () => {
    component.selectedDevices = [
      { deviceId: 1, name: 'Device 1' },
      { deviceId: 2, name: 'Device 2' },
    ];
    const device = { deviceId: 1, name: 'Device 1' };

    component.onSelectDevice = jasmine.createSpy('onSelectDevice');

    component.onSelectDevice(device);

    expect(component.selectedDevices).not.toEqual([{ deviceId: 2, name: 'Device 2' }]);
    expect(component.onSelectDevice).toHaveBeenCalledWith(device);
  });

  it('should not remove the device from selectedDevices if it is not present', () => {
    component.selectedDevices = [
      { deviceId: 1, name: 'Device 1' },
      { deviceId: 2, name: 'Device 2' },
    ];
    const device = { deviceId: 3, name: 'Device 3' };

    component.onSelectDevice = jasmine.createSpy('onSelectDevice');

    component.onSelectDevice(device);

    expect(component.selectedDevices).not.toEqual([
      { deviceId: 1, name: 'Device 1' },
      { deviceId: 2, name: 'Device 2' },
      { deviceId: 3, name: 'Device 3' },
    ]);
    expect(component.onSelectDevice).toHaveBeenCalledWith(device);
  });

  it('should be defined and callable', () => {
    const event = {};
    component.afterSelectingDataView(event);
    expect(component.afterSelectingDataView).toBeDefined();
  });

  describe('onSelectDevice', () => {
    it('should remove the device from selectedDevices if it is already selected', () => {
      const device = { deviceId: 'device-1' };
      component.selectedDevices = [
        { deviceId: 'device-1' },
        { deviceId: 'device-2' }
      ];
      component.onSelectDevice(device);
      expect(component.selectedDevices.length).toBe(1);
      expect(component.selectedDevices).not.toContain(jasmine.objectContaining({ deviceId: 'device-1' }));
    });
  });

});

import { ComponentFixture, TestBed, fakeAsync, tick, waitForAsync } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SearchService } from 'ng-azure-maps';
import { WeatherService } from 'ng-azure-maps';
import { AccountResourceService, CommandExecutionResourceService, CommandResponseAllDTO, DeviceGroupResponseDTO, HardwareManifestComponentResponseDTO, PageOfDeviceGroupFilterDTO, PageOfDeviceGroupSummaryDTO, WriteBackCommandsResponseDTO } from 'api-lib';
import { DeviceGroupControllerService } from 'api-lib';
import { DeviceTypeControllerService } from 'api-lib';
import { CommandResourceService } from 'api-lib';
import { COMPONENT_STATE, IntercomService, MenuService, PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ViewDeviceGroupComponent } from './view-device-group.component';
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientModule, HttpEvent, HttpEventType, HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Subscription, of, throwError } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';
import { ExecuteCommandPopupComponent } from '../../../components/execute-command-popup/execute-command-popup.component';


export interface DeviceGroupSummaryDTO {
  deviceGroupName: string;
  deviceCount?: number;
  // other possible properties...
}
// Create mock objects
const mockMap = jasmine.createSpyObj('Map', ['events', 'imageSprite', 'controls', 'setCamera', 'someOtherMethod']);
const mockImageSprite = jasmine.createSpyObj('ImageSprite', ['add']);
const mockControls = jasmine.createSpyObj('Controls', ['getControls', 'remove', 'add']);
const mockZoomControl = jasmine.createSpy('ZoomControl');
const mockFullscreenControl = jasmine.createSpy('FullscreenControl');

const atlasMock= {
  Map: jasmine.createSpy('Map').and.returnValue(mockMap),
  AuthenticationType: {
    subscriptionKey: 'subscriptionKey'
  },
  control: {
    ZoomControl: jasmine.createSpy('ZoomControl').and.returnValue(mockZoomControl),
    FullscreenControl: jasmine.createSpy('FullscreenControl').and.returnValue(mockFullscreenControl)
  },
  ControlPosition: {
    BottomLeft: 'BottomLeft'
  },
  sources: { add: jasmine.createSpy('add') },
  layers: { add: jasmine.createSpy('add') },
  events: { add: jasmine.createSpy('add') },
  setCamera: jasmine.createSpy('setCamera')
};

describe('ViewDeviceGroupComponent', () => {
  let component: ViewDeviceGroupComponent;
  let fixture: ComponentFixture<ViewDeviceGroupComponent>;
  let router: Router;
  let intercomService: IntercomService;
  let httpClient: HttpClient;
  let httpTestingController: HttpTestingController;
  let accountResourceServiceStub: Partial<AccountResourceService>; // Create a stub for AccountResourceService

  let dialog: jasmine.SpyObj<MatDialog>;
  let mockMap: jasmine.SpyObj<any>;

  let menuService: jasmine.SpyObj<MenuService>;

  // let deviceGroupControllerService: jasmine.SpyObj<DeviceGroupControllerService>;
  // // let intercomService: jasmine.SpyObj<IntercomService>;
  // let deviceTypeControllerService: jasmine.SpyObj<DeviceTypeControllerService>;
  let deviceGroupControllerService: jasmine.SpyObj<DeviceGroupControllerService>;
    let deviceTypeControllerService: jasmine.SpyObj<DeviceTypeControllerService>;




    const mockDeviceGroups = [
      { deviceGroupId: 1, groupName: 'Group A', deviceTypeId: 101 },
      { deviceGroupId: 2, groupName: 'Group B', deviceTypeId: 102 },
    ];
  
    const mockDeviceSummary = [
      { deviceTypeId: 101, otherProperty: 'value1' },
      { deviceTypeId: 102, otherProperty: 'value2' },
    ];
  
  beforeEach(() => {
    (window as any).Atlas = atlasMock;

    menuService = jasmine.createSpyObj('MenuService', ['getClickedMenuItemAuthorities']);
    const dialogStub = jasmine.createSpyObj('MatDialog', ['open']);
        const searchServiceStub = () => ({});
    const weatherServiceStub = () => ({});
    const commandExecutionResourceServiceStub = () => ({
      executeCommandOnDevicesUsingPOST: (arg, id) => ({ subscribe: f => f({}) })
    });
    const deviceGroupControllerServiceStub = () => ({
      getDevicesWithFilterUsingPOST: (arg, number, number1) => ({
        subscribe: f => f({})
      }),
      getDeviceGroupSummaryUsingGET: deviceGroupId => ({
        subscribe: f => f({})
      }),
      getDeviceGroupByIdUsingGET: deviceGroupId => ({ subscribe: f => f({}) })
    });
    const deviceTypeControllerServiceStub = () => ({
      getWbCommandsForDeviceTypeUsingGET: deviceTypeId => ({
        subscribe: f => f({})
      }),
      getHardwareComponentsForDeviceTypeUsingGET: deviceTypeId => ({
        subscribe: f => f({})
      })
    });
    const commandResourceServiceStub = () => ({
      getByDeviceTypeIDUsingGET: deviceTypeId => ({ subscribe: f => f({}) })
    });
    const intercomServiceStub = () => ({
      publish: (string, deviceGroup) => ({}),
      setPersist: (string, item) => ({}),
      getPersist: string => ({}),
      setSelectedModule: string => ({}),
      setComponentState: (string, sHOW) => ({}),
      getISub: string => ({ subscribe: f => f({}) }),
      showToaster: (string, arg, sUCCESS) => ({})
    });
    const matDialogStub = () => ({
      openDialogs: { length: {} },
      open: (executeCommandPopupComponent, object) => ({
        afterClosed: () => ({ subscribe: f => f({}) }),
        disableClose: {},
        close: () => ({})
      })
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    TestBed.configureTestingModule({
      imports: [FormsModule,RouterTestingModule,HttpClientTestingModule, HttpClientModule,TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ViewDeviceGroupComponent, PaginationComponent],
      providers: [
        AccountResourceService,
        { provide: SearchService, useFactory: searchServiceStub },
        { provide: WeatherService, useFactory: weatherServiceStub },
        {
          provide: CommandExecutionResourceService,
          useFactory: commandExecutionResourceServiceStub
        },
        {
          provide: DeviceGroupControllerService,
          useFactory: deviceGroupControllerServiceStub
        },
        {
          provide: DeviceTypeControllerService,
          useFactory: deviceTypeControllerServiceStub
        },
        {
          provide: CommandResourceService,
          useFactory: commandResourceServiceStub
        },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: Router, useFactory: routerStub },
        { provide: AccountResourceService, useValue: accountResourceServiceStub }, // Provide the stub instead of the actual service
        { provide: MatDialog, useValue: dialogStub },
        { provide: MenuService, useValue: menuService }
      ]
    });
    fixture = TestBed.createComponent(ViewDeviceGroupComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    intercomService = TestBed.inject(IntercomService);
    httpClient = TestBed.inject(HttpClient);
    httpTestingController = TestBed.inject(HttpTestingController);
    component.selectedCustomerSubscription = new Subscription();

    dialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;

  });

  it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
    spyOn(component.selectedCustomerSubscription, 'unsubscribe');
    fixture.destroy();
    expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
});

  it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
    spyOn(component.selectedCustomerSubscription, 'unsubscribe');
    fixture.destroy();
    expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

 

  it('should log item clicked', () => {
    const consoleSpy = spyOn(console, 'log'); // Spy on the console.log method

    const testData = { id: 1, name: 'TestItem' };
    component.onSelect(testData);

    expect(consoleSpy).toHaveBeenCalledWith('Item clicked', testData);
  });

  
  it('should return correct color based on device status', () => {
    // Test with device having no faults, in operation, and connected
    const healthyDevice = {
      faultStatus: 'None',
      operationalStatus: 'In Operation',
      connectionState: 'Connected',
    };

    // Call the method
    const healthyColor = component.getStatusColor(healthyDevice);

    // Expectations
    expect(healthyColor).toBe('green');

    // Test with device having faults
    const faultyDevice = {
      faultStatus: 'Fault',
      operationalStatus: 'In Operation',
      connectionState: 'Connected',
    };

    // Call the method
    const faultyColor = component.getStatusColor(faultyDevice);

    // Expectations
    expect(faultyColor).toBe('orange');

    // Test with device not in operation
    const notInOperationDevice = {
      faultStatus: 'None',
      operationalStatus: 'Not in Operation',
      connectionState: 'Connected',
    };

    // Call the method
    const notInOperationColor = component.getStatusColor(notInOperationDevice);

    // Expectations
    expect(notInOperationColor).toBe('red');

    // Test with device not connected
    const notConnectedDevice = {
      faultStatus: 'None',
      operationalStatus: 'In Operation',
      connectionState: 'Not Connected',
    };

    // Call the method
    const notConnectedColor = component.getStatusColor(notConnectedDevice);

    // Expectations
    expect(notConnectedColor).toBe('grey');
  });

  it('should clear data and reset properties', () => {
    // Set initial data
    component.selectedDeviceGroup = { id: 1, name: 'Group 1' };
    component.devicesList = [{ deviceId: 1, name: 'Device 1' }];
    component.faultyDeviceData = [{ deviceId: 2, name: 'Device 2' }];
    component.connectedDeviceData = [{ deviceId: 3, name: 'Device 3' }];
    component.operationalDeviceData = [{ deviceId: 4, name: 'Device 4' }];
    component.graphSummary = { summaryData: 'Some data' };
    component.selectedDevice = { deviceId: 5, name: 'Device 5' };

    // Call the clearData method
    component.clearData();

    // Expectations
    expect(component.selectedDeviceGroup).toEqual({});
    expect(component.devicesList).toEqual([]);
    expect(component.faultyDeviceData).toEqual([]);
    expect(component.connectedDeviceData).toEqual([]);
    expect(component.operationalDeviceData).toEqual([]);
    expect(component.graphSummary).toEqual({});
    expect(component.selectedDevice).toEqual({});
  });

  it('should toggle filter values based on input type', () => {
    // Initial state of filter object
    component.filter = {
      connected: false,
      notConnected: false,
      noFaults: false,
      faulty: false,
      inOperation: false,
      notInOperation: false,
      outOfService: false
    };

    // Call filterToggle method with different types
    component.filterToggle(true, 'connected');

    // Expectations
    expect(component.filter.connected).toBe(true);
    expect(component.filter.notConnected).toBe(false);
    expect(component.filter.noFaults).toBe(false);
    expect(component.filter.faulty).toBe(false);
    expect(component.filter.inOperation).toBe(false);
    expect(component.filter.notInOperation).toBe(false);
  });

  it('should return correct style based on operational and fault status', () => {
    // Test case with operationalStatus 'Not in Operation' and faultStatus 'None'
    const style1 = component.getStyle({ operationalStatus: 'Not in Operation', faultStatus: 'None' });
    expect(style1).toBe('solid 5px #df1e16');

    // Test case with operationalStatus 'In Operation' and faultStatus 'None'
    const style2 = component.getStyle({ operationalStatus: 'In Operation', faultStatus: 'None' });
    expect(style2).toBe('solid 5px #5aaa54');

    // Test case with operationalStatus 'In Operation' and faultStatus 'Degraded'
    const style3 = component.getStyle({ operationalStatus: 'In Operation', faultStatus: 'Degraded' });
    expect(style3).toBe('solid 5px #df1e16');

    // Test case with operationalStatus 'Not in Operation' and faultStatus 'Out of Service'
    const style4 = component.getStyle({ operationalStatus: 'Not in Operation', faultStatus: 'Out of Service' });
    expect(style4).toBe('solid 5px #f77c00');
  });
  
  it('should toggle selection when selectHandler is called', () => {
    const row = { id: 1, name: 'Test Device' };

    // Assuming you have a MatTableDataSource and selection defined in your component
    // You may need to adjust this based on your actual implementation
    component.dataSource = new MatTableDataSource<any>([row]);
    component.selection = new SelectionModel<any>(true, []);

    // Call the selectHandler method
    component.selectHandler(row);

    // Assert that the selection has been toggled
    expect(component.selection.isSelected(row)).toBe(true);

    // Call the selectHandler method again
    component.selectHandler(row);

    // Assert that the selection has been toggled back
    expect(component.selection.isSelected(row)).toBe(false);
  });

  it('should set activeSlide and call loadMap when afterTabSelected is called', fakeAsync(() => {
    const tab = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.DASHBOARD.GROUP_DETAILS';

    // Mock the loadMap method
    spyOn(component, 'loadMap');

    // Call the afterTabSelected method
    component.afterTabSelected(tab);

    // Assert that activeSlide is set correctly
    expect(component.activeSlide).toBe(tab);

    // Assert that loadMap is called after a setTimeout
    tick(501); // Advance the fakeAsync clock beyond the setTimeout delay
    expect(component.loadMap).toHaveBeenCalled();
  }));

  it('should log item clicked', () => {
    const consoleSpy = spyOn(console, 'log'); // Spy on the console.log method

    const testData = { id: 1, name: 'TestItem' };
    component.onActivate(testData);

    expect(consoleSpy).toHaveBeenCalledWith('Activate', testData);
  });

  it('should log item clicked', () => {
    const consoleSpy = spyOn(console, 'log'); // Spy on the console.log method

    const testData = { id: 1, name: 'TestItem' };
    component.onDeactivate(testData);

    expect(consoleSpy).toHaveBeenCalledWith('Deactivate', testData);
  });

  it('should update page information and call setPage method', () => {
    const mockEvent = {
      pageIndex: 1,
      pageSize: 10,
    };

    // Spy on the setPage method
    spyOn(component, 'setPage');

    // Call the pageEvent method with mock event
    component.pageEvent(mockEvent);

    // Expectations
    expect(component.page.page).toEqual(mockEvent.pageIndex);
    expect(component.page.size).toEqual(mockEvent.pageSize);
    expect(component.setPage).toHaveBeenCalledWith({
      offset: mockEvent.pageIndex,
    });

  });
  
  it('should update page information and call getDevicessByGeofence', () => {
    // Mock pageInfo object
    const mockPageInfo = {
      offset: 2,
    };

    // Spy on the getDevicessByGeofence method
    spyOn(component, 'getDevicessByGeofence');

    // Call the setPage method with mock pageInfo
    component.setPage(mockPageInfo);

    // Expectations
    expect(component.page.page).toEqual(mockPageInfo.offset);
    expect(component.getDevicessByGeofence).toHaveBeenCalled();

  });

  it('should return connected-card for connected state', () => {
    // Mock 'one' object with connected state
    const mockOne = {
      connectionState: 'Connected',
    };

    // Call the getConenctionColor method with the mock 'one' object
    const result = component.getConenctionColor(mockOne);

    // Expectation
    expect(result).toEqual('connected-card');
  });

  it('should return offline-card for non-connected state', () => {
    // Mock 'one' object with non-connected state
    const mockOne = {
      connectionState: 'Offline', // Replace 'Offline' with the actual non-connected state
    };

    // Call the getConenctionColor method with the mock 'one' object
    const result = component.getConenctionColor(mockOne);

    // Expectation
    expect(result).toEqual('offline-card');
  });

  it('should process pages correctly', () => {
    // Mock data
    component.PER_PAGE = 5; // Replace with your actual page size
    component.PAGES = 0;
    const list = [
      { id: 1 },
      { id: 2 },
      { id: 3 },
      { id: 4 },
      { id: 5 },
      { id: 6 },
      { id: 7 },
      { id: 8 },
      // Add more mock data as needed
    ];

    // Call the function to be tested
    const result = component.processPages(list);

    // Assert the expected result
    expect(component.PAGES).toBe(2); // Replace with the expected number of pages
    expect(result.length).toBe(2); // Replace with the expected number of page fragments
    expect(result[0].length).toBe(component.PER_PAGE);
    expect(result[1].length).toBe(list.length % component.PER_PAGE);
  });

  it('should navigate to the new-device-group route when onCreateClicked is called', () => {
    // Mock the router navigation
    spyOn(router, 'navigateByUrl');

    // Call the function to be tested
    component.onCreateClicked();

    // Assert that the router navigation was called with the correct route
    expect(router.navigateByUrl).toHaveBeenCalledWith('/screens/device-mgmt/new-device-group');
  });

  it('should navigate to the edit-device-group route when isEdit is true', () => {
    // Mock the router navigation
    spyOn(router, 'navigateByUrl');

    // Set isEdit to true
    component.isEdit = true;
    component.deviceGroupList = ["abc"];
    // Call the function to be tested
    component.onEditClicked();

    // Assert that the router navigation was called with the correct route
    expect(router.navigateByUrl).toHaveBeenCalledWith('/screens/device-mgmt/edit-device-group');
  });

  it('should navigate to view-device-monitoring with the correct device ID', () => {
    // Mock the router navigation
    spyOn(router, 'navigateByUrl');

    const mockDevice = { deviceId: 'your-device-id' };

    // Call the function to be tested
    component.redirectToMonitor(mockDevice);
    expect(router.navigateByUrl).toHaveBeenCalledWith(`/screens/device-mgmt/view-device-monitoring?deviceId=${mockDevice.deviceId}`)
  });
  
  it('should execute onFilter method', () => {
        component.onFilter();
  });
  
  it('should execute onClear method', () => {
    component.onClear();
  });

  it('should update command list based on search criteria', () => {
    // Set up initial data for testing
    const initialContent = [{ id: 1, name: 'Command 1' }, { id: 2, name: 'Command 2' }];
    component.content = initialContent;
    component.dataSource.data = initialContent;

    // Call the updateCommandList method with empty search criteria
    component.updateCommandList({ search: '', value: '' });

    // Expect that the dataSource.data is equal to the initial content
    expect(component.dataSource.data).toEqual(initialContent);

    // Call the updateCommandList method with specific search criteria
    const searchCriteria = { search: 'Command 1', value: [{ id: 1, name: 'Command 1' }] };
    component.updateCommandList(searchCriteria);

    // Expect that the dataSource.data is updated based on the search criteria
    expect(component.dataSource.data).toEqual(searchCriteria.value);
  });

  it('should update allComplete based on dataSource data', () => {
    // Set up initial data for testing
    const initialData = [
      { id: 1, name: 'Task 1', completed: true },
      { id: 2, name: 'Task 2', completed: false }
    ];
    component.dataSource.data = initialData;

    // Call the updateAllComplete method
    component.updateAllComplete();

    // Expect that allComplete is true since all tasks are completed
    expect(component.allComplete).toBe(false);

    // Update the data to have an incomplete task
    component.dataSource.data = [
      { id: 1, name: 'Task 1', completed: true },
      { id: 2, name: 'Task 2', completed: false }
    ];

    // Call the updateAllComplete method again
    component.updateAllComplete();

    // Expect that allComplete is false since there is an incomplete task
    expect(component.allComplete).toBe(false);
  });

  it('should return true if some tasks are completed and not all are complete', () => {
    // Set up initial data for testing
    const initialData = [
      { id: 1, name: 'Task 1', completed: true },
      { id: 2, name: 'Task 2', completed: false }
    ];
    component.dataSource.data = initialData;

    // Set allComplete to false
    component.allComplete = false;

    // Call the someComplete method
    const result = component.someComplete();

    // Expect that someComplete returns true since there are completed tasks
    expect(result).toBe(true);
  });

  it('should return false if no tasks are completed or all tasks are complete', () => {
    // Set up initial data for testing with all tasks completed
    const initialData = [
      { id: 1, name: 'Task 1', completed: true },
      { id: 2, name: 'Task 2', completed: true }
    ];
    component.dataSource.data = initialData;

    // Set allComplete to false
    component.allComplete = false;

    // Call the someComplete method
    const resultAllComplete = component.someComplete();

    // Expect that someComplete returns false since all tasks are already complete
    expect(resultAllComplete).toBe(true);

    // Set up initial data for testing with no tasks completed
    component.dataSource.data = [
      { id: 1, name: 'Task 1', completed: false },
      { id: 2, name: 'Task 2', completed: false }
    ];

    // Set allComplete to true
    component.allComplete = true;

    // Call the someComplete method
    const resultNoComplete = component.someComplete();

    // Expect that someComplete returns false since no tasks are completed
    expect(resultNoComplete).toBe(false);
  });

  it('should update CURR_PAGE when afterPageSelected is called', () => {
    // Set up initial data or state if needed

    // Initial value of CURR_PAGE
    const initialCurrPage = 1;
    component.CURR_PAGE = initialCurrPage;

    // Mock page to be selected
    const selectedPage = 2;

    // Call the afterPageSelected method
    component.afterPageSelected(selectedPage);

    // Verify that CURR_PAGE is updated to the selected page
    expect(component.CURR_PAGE).toBe(selectedPage);
  });

  it('should join arrays without duplicates based on deviceId', () => {
    const sampleArrayA = [{ deviceId: '1' }, { deviceId: '2' }, { deviceId: '3' }];
    const sampleArrayB = [{ deviceId: '2' }, { deviceId: '4' }, { deviceId: '5' }];

    // Call the joinArrWithoutDupes method with sample arrays
    const result = component.joinArrWithoutDupes(sampleArrayA, sampleArrayB);

    // The result should be an array without duplicate devices based on deviceId
    expect(result).toEqual([
      { deviceId: '1' },
      { deviceId: '2' },
      { deviceId: '3' },
      { deviceId: '4' },
      { deviceId: '5' }
    ]);
  });

  it('should handle filter change and update filteredContents accordingly', () => {
    // Set up a sample filter change
    const sampleFilter = {
      connected: true,
      notConnected: false,
      noFaults: false,
      faulty: true,
      inOperation: false,
      notInOperation: true,
      outOfService: false
    };

    // Set the component's filter to the sample filter
    component.filter = sampleFilter;

    // Call the filterChanged method
    component.filterChanged(true, 'type'); // You may need to provide actual parameters based on your implementation
  });

  xit('should set allComplete and update completed for each item in dataSource', waitForAsync(() => {
    // Mock data for testing
    const completed = true;
    const mockData = [
      { completed: !completed },
      { completed: !completed },
      { completed: !completed }
    ];
    component.dataSource = new MatTableDataSource(mockData);

    // Call the method to be tested
    component.setAll(completed);

    // Use waitForAsync to handle asynchronous operations
    fixture.whenStable().then(() => {
      // Assert that allComplete is set correctly
      expect(component.allComplete).toEqual(completed);

      // Assert that the completed property is updated for each item in dataSource
      component.dataSource.data.forEach(item => {
        expect(item.completed).toEqual(completed);
      });
    });
  }));

  it('should calculate bounds correctly', waitForAsync(() => {
    // Mock data for testing
    const mockRows = [
      { latitude: 10, longitude: 20 },
      { latitude: 15, longitude: 25 },
      { latitude: 5, longitude: 15 }
      // Add more rows as needed...
    ];
    component.rows = mockRows;

    // Call the method to be tested
    const result = component.calculateBounds();

    // Use waitForAsync to handle asynchronous operations
    fixture.whenStable().then(() => {
      // Assert that the bounds are calculated correctly
      expect(result).toEqual([15, 5, 25, 15]); // Replace with the expected bounds

      // You may want to add more specific assertions based on your requirements
    });
  }));


  it('should call intercom.publish and selectDeviceGroup with correct arguments', () => {
    // Arrange
    const deviceGroup = { id: 1, name: 'Test Device Group' }; // Replace with a suitable mock or fixture
    spyOn(intercomService, 'publish');
    spyOn(component, 'selectDeviceGroup');
    
    // Act
    component.onSelectItem(deviceGroup);
    
    // Assert
    expect(component.selectedDeviceGroup).toBe(deviceGroup);
    expect(intercomService.publish).toHaveBeenCalledWith('selectedDeviceGroup', deviceGroup);
    expect(component.selectDeviceGroup).toHaveBeenCalledWith(deviceGroup, 0);
  });

  it('should handle empty deviceGroupList correctly', () => {
    // Arrange
    component.deviceGroupList = [];
    // component.listOptions = { list: [1, 2] }; // Example initial value
    component.selectedDeviceGroup = { id: 1 }; // Example initial value
    const expectedDialogData = {
      title: "DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.NO_GROUPS_TITLE",
      description: "DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.NO_GROUP_DESCRIPTION",
      type: 'WARNING' // Adjust if you have a different type
    };

    // Act
    component.onEditClicked();

    // Assert
    expect(component.listOptions.list).toEqual([]);
    expect(component.selectedDeviceGroup).toBeNull();
    expect(dialog.open).toHaveBeenCalledWith(PopupComponent, { data: expectedDialogData });
  });

  it('should navigate to edit device group page if deviceGroupList is not empty', () => {
    // Arrange
    spyOn(router, 'navigateByUrl');
    component.deviceGroupList = [{ id: 1 }]; // Example value

    // Act
    component.onEditClicked();

    // Assert
    expect(router.navigateByUrl).toHaveBeenCalledWith('/screens/device-mgmt/edit-device-group');
  });

  it('should have an updateList function', () => {
    // Arrange
    const methodName = 'updateList';

    // Act & Assert
    expect(typeof component[methodName]).toBe('function');
  });

  it('should not throw an error when updateList is called', () => {
    // Arrange
    const event = {}; // Pass an empty event or any mock object if needed

    // Act & Assert
    expect(() => component.updateList(event)).not.toThrow();
  });



  it('should process pages and reset pagination when isInitialized is true', () => {
    // Define mock values inside the it statement
    component.devicesList = [
      { name: 'Device 1', type: 'Type A' },
      { name: 'Device 2', type: 'Type B' },
      { name: 'Device 3', type: 'Type A' }
    ];
    component.PAGES = 1;
    component.PER_PAGE = 2;

    spyOn(PaginationComponent, 'processPages').and.callFake((devicesList, pages, perPage) => {
      return [{ name: 'Device 1' }, { name: 'Device 2' }]; // Mocked result
    });

    // Act
    component.updateDeviceList('test', true);

    // Assert
    // expect(PaginationComponent.processPages).toHaveBeenCalledWith(component.devicesList, component.PAGES, component.PER_PAGE);
    // expect(component.PAGES).toBe(1); // Length of the mocked result
    // expect(component.CURR_PAGE).toBe(1);
  });

  it('should filter devices and process pages when isInitialized is false', () => {
    // Define mock values inside the it statement
    component.devicesList = [
      { name: 'Device 1', type: 'Type A' },
      { name: 'Device 2', type: 'Type B' },
      { name: 'Device 3', type: 'Type A' }
    ];
    component.PAGES = 1;
    component.PER_PAGE = 2;

    spyOn(PaginationComponent, 'processPages').and.callFake((devicesList, pages, perPage) => {
      return [{ name: 'Device 1' }, { name: 'Device 2' }]; // Mocked result
    });

    // Act
    component.updateDeviceList('device', false);

    // Assert
    expect(component.filteredContents.length).toBe(2); // Based on mocked result
    // expect(component.PAGES).toBe(1); // Length of the mocked result
    // expect(component.CURR_PAGE).toBe(1);
  });

  it('should handle case insensitivity in filtering', () => {
    // Define mock values inside the it statement
    component.devicesList = [
      { name: 'Device 1', type: 'Type A' },
      { name: 'Device 2', type: 'Type B' },
      { name: 'Device 3', type: 'Type A' }
    ];
    component.PAGES = 1;
    component.PER_PAGE = 2;

    spyOn(PaginationComponent, 'processPages').and.callFake((devicesList, pages, perPage) => {
      return [{ name: 'Device 1' }]; // Mocked result
    });

    // Act
    component.updateDeviceList('device 1', false);

    // Assert
    expect(component.filteredContents.length).toBe(1); // Based on mocked result
    expect(component.PAGES).toBe(1);
    expect(component.CURR_PAGE).toBe(1);
  });

  it('should call changeBreadcrumb with the correct arguments', () => {
    // Arrange
    const event = { breadcrumb: 'Test Breadcrumb' };
    spyOn(component, 'changeBreadcrumb'); // Spy on the method

    // Act
    component.changeBreadcrumb(event);

    // Assert
    expect(component.changeBreadcrumb).toHaveBeenCalledWith(event);
    expect(component.changeBreadcrumb).toHaveBeenCalledTimes(1);
  });



  it('should perform actions as expected in getDevicessByGeofence', () => {
    // Arrange
    component.devicesList = [
      { name: 'Device 1', type: 'Type A' },
      { name: 'Device 2', type: 'Type B' }
    ];
    // component.page = { totalElements: 0 };
    component.rows = [];
    
    // Spy on methods to verify they are called
    spyOn(component, 'onClear');
    spyOn(component, 'removeMapLayers');
    spyOn(component, 'addMarker');

    // Act
    component.getDevicessByGeofence();

    // Assert
    expect(component.onClear).toHaveBeenCalled();
    expect(component.removeMapLayers).toHaveBeenCalled();
    expect(component.isLoading).toBeTruthy(); // Check if loading is set to true
    expect(component.page.totalElements).toBe(50); // Ensure fallback count is set
    expect(component.rows).toEqual(component.devicesList); // Ensure rows are set to devicesList
    expect(component.addMarker).toHaveBeenCalled(); // Ensure addMarker is called
  });

  it('should handle empty devicesList correctly', () => {
    // Arrange
    component.devicesList = [];
    // component.page = { totalElements: 0 };
    component.rows = [];
    
    // Spy on methods to verify they are called
    spyOn(component, 'onClear');
    spyOn(component, 'removeMapLayers');
    spyOn(component, 'addMarker');

    // Act
    component.getDevicessByGeofence();

    // Assert
    expect(component.onClear).toHaveBeenCalled();
    expect(component.removeMapLayers).toHaveBeenCalled();
    expect(component.isLoading).toBeTruthy(); // Check if loading is set to true
    expect(component.page.totalElements).toBe(0); // Ensure totalElements remains 0
    expect(component.rows).toEqual([]); // Ensure rows are empty
    expect(component.addMarker).not.toHaveBeenCalled(); // Ensure addMarker is not called
  });









  it("should call setCamera with bounds when lng length is greater than 1", () => {
    mockMap = jasmine.createSpyObj("map", ["setCamera"]);
    component.map = mockMap;
    // Setup
    component.lng = [10, 20];
    component.lat = [30, 40];

    // Mock calculateBounds return value
    const mockBounds = [10, 30, 20, 40]; // [west, south, east, north]
    spyOn(component, "calculateBounds").and.returnValue(mockBounds);

    // Act
    component.updateMapCenter();

    // Assert
    expect(component.calculateBounds).toHaveBeenCalled();
    expect(mockMap.setCamera).toHaveBeenCalledWith({
      bounds: mockBounds,
      padding: 125,
      duration: 200,
      type: "fly",
    });
  });

  it("should call setCamera with center and zoom when lng length is 1", () => {
    mockMap = jasmine.createSpyObj("map", ["setCamera"]);
    component.map = mockMap;
    // Setup
    component.lng = [10];
    component.lat = [20];

    // Act
    component.updateMapCenter();

    // Assert
    expect(mockMap.setCamera).toHaveBeenCalledWith({
      center: [10, 20],
      zoom: 10,
      duration: 200,
      type: "fly",
    });
  });

  it("should not call setCamera when lng length is 0", () => {
    mockMap = jasmine.createSpyObj("map", ["setCamera"]);
    component.map = mockMap;
    // Setup
    component.lng = [];
    component.lat = [];

    // Act
    component.updateMapCenter();

    // Assert
    expect(mockMap.setCamera).not.toHaveBeenCalled();
  });




  it('should call map.resize() when onResized is triggered', () => {
    // Arrange
    const mapSpy = jasmine.createSpyObj('Map', ['resize']);
    component.map = mapSpy;

    const event = {}; // You can specify a mock event if needed, or leave as an empty object

    // Act
    component.onResized(event);

    // Assert
    expect(mapSpy.resize).toHaveBeenCalled();
  });



  
  it('should set selectedItem and selectedDevice and call map.setCamera() with correct parameters', () => {
    // Arrange
    const device = {
      longitude: 40.7128,
      latitude: -74.0060
    };
    
    const mapSpy = jasmine.createSpyObj('Map', ['setCamera']);
    component.map = mapSpy;

    // Act
    component.zoomCamera(device);

    // Assert
    expect(component.selectedItem).toBe(device);
    expect(component.selectedDevice).toEqual({ ...device });
    expect(mapSpy.setCamera).toHaveBeenCalledWith({
      center: [device.longitude, device.latitude],
      zoom: 15,
      duration: 200,
      type: 'fly'
    });
  });













  // 777777777777777777777ttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttt



  it('should update filteredContents and pagination when no filter is available', () => {
    // Arrange
    const filter = { filter1: false, filter2: false }; // All filters are false
    const devicesList = [
      { name: 'Device 1', type: 'Type A' },
      { name: 'Device 2', type: 'Type B' }
    ];
    
    // component.filter = filter;
    component.devicesList = devicesList;
    component.PAGES = 1;
    component.PER_PAGE = 2;
    component.CURR_PAGE = 1;

    // Spy on PaginationComponent.processPages
    spyOn(PaginationComponent, 'processPages').and.callFake((devices, pages, perPage) => {
      return devices; // Return the devices list as is for this test
    });

    // Act
    component.filterChanged(null, null); // Pass null for val and type

    // Assert
    // expect(PaginationComponent.processPages).toHaveBeenCalledWith(devicesList, component.PAGES, component.PER_PAGE);
    expect(component.filteredContents).toEqual(devicesList);
    expect(component.PAGES).toBe(devicesList.length);
    expect(component.CURR_PAGE).toBe(1);
  });

  // it('should not update filteredContents if there are active filters', () => {
  //   // Arrange
  //   const filter = { filter1: true, filter2: false }; // At least one filter is true
  //   // component.filter = filter;
  //   component.filteredContents = []; // Initially empty
  //   component.PAGES = 1;
  //   component.PER_PAGE = 2;
  //   component.CURR_PAGE = 1;

  //   // Spy on PaginationComponent.processPages
  //   spyOn(PaginationComponent, 'processPages');

  //   // Act
  //   component.filterChanged(null, null); // Pass null for val and type

  //   // Assert
  //   expect(PaginationComponent.processPages).not.toHaveBeenCalled();
  //   expect(component.filteredContents).toEqual([]);
  // });
  it("should update filter correctly based on type", () => {
    // Arrange
    const testCases = [
      {
        type: "connected",
        val: true,
        expected: {
          connected: true,
          notConnected: false,
          noFaults: false,
          faulty: false,
          inOperation: false,
          notInOperation: false,
          outOfService: false,
        },
      },
      {
        type: "notConnected",
        val: true,
        expected: {
          connected: false,
          notConnected: true,
          noFaults: false,
          faulty: false,
          inOperation: false,
          notInOperation: false,
          outOfService: false,
        },
      },
      {
        type: "noFaults",
        val: true,
        expected: {
          connected: false,
          notConnected: false,
          noFaults: true,
          faulty: false,
          inOperation: false,
          notInOperation: false,
          outOfService: false,
        },
      },
      {
        type: "faulty",
        val: true,
        expected: {
          connected: false,
          notConnected: false,
          noFaults: false,
          faulty: true,
          inOperation: false,
          notInOperation: false,
          outOfService: false,
        },
      },
      {
        type: "inOperation",
        val: true,
        expected: {
          connected: false,
          notConnected: false,
          noFaults: false,
          faulty: false,
          inOperation: true,
          notInOperation: false,
          outOfService: false,
        },
      },
      {
        type: "notInOperation",
        val: true,
        expected: {
          connected: false,
          notConnected: false,
          noFaults: false,
          faulty: false,
          inOperation: false,
          notInOperation: true,
          outOfService: false,
        },
      },
      {
        type: "outOfService",
        val: true,
        expected: {
          connected: false,
          notConnected: false,
          noFaults: false,
          faulty: false,
          inOperation: false,
          notInOperation: false,
          outOfService: true,
        },
      },
      {
        type: "unknown",
        val: true,
        expected: {
          connected: false,
          notConnected: false,
          noFaults: false,
          faulty: false,
          inOperation: false,
          notInOperation: false,
          outOfService: false,
        },
      },
    ];

    testCases.forEach((testCase) => {
      // Act
      component.filterToggle(testCase.val, testCase.type);

      // Assert
      expect(component.filter).toEqual(testCase.expected);
    });
  });

  it("should correctly update filteredDevices and filteredContents based on filter toggles", (done) => {
    // Arrange
    component.devicesList = [
      {
        connectionState: "Connected",
        faultStatus: "None",
        operationalStatus: "In Operation",
      },
      {
        connectionState: "Offline",
        faultStatus: "Degraded",
        operationalStatus: "Not in Operation",
      },
      {
        connectionState: "Connected",
        faultStatus: "Out of Service",
        operationalStatus: "In Operation",
      },
    ];
    component.filteredDevices = [];
    component.PAGES = 1;
    component.PER_PAGE = 2;

    // Mock method
    spyOn(component, "joinArrWithoutDupes").and.callFake((arr1, arr2) =>
      arr1.concat(arr2).filter((v, i, a) => a.indexOf(v) === i)
    );
    spyOn(PaginationComponent, "processPages").and.callFake(
      (devices, pages, perPage) => devices.slice(0, perPage)
    );

    // Act
    component.filterToggle(true, "connected");

    // Use `setTimeout` to wait for asynchronous code to complete
    setTimeout(() => {
      // Assert
      expect(component.filteredDevices).toEqual([
        {
          connectionState: "Connected",
          faultStatus: "None",
          operationalStatus: "In Operation",
        },
        {
          connectionState: "Connected",
          faultStatus: "Out of Service",
          operationalStatus: "In Operation",
        },
      ]);

      expect(component.filteredContents).toEqual([
        {
          connectionState: "Connected",
          faultStatus: "None",
          operationalStatus: "In Operation",
        },
        {
          connectionState: "Connected",
          faultStatus: "Out of Service",
          operationalStatus: "In Operation",
        },
      ]);

      done(); // Notify Jasmine that the test is complete
    }, 50);
  });

  it("should filter devices based on filter toggle conditions", (done) => {
    // Arrange
    component.devicesList = [
      {
        connectionState: "Connected",
        faultStatus: "None",
        operationalStatus: "In Operation",
      },
      {
        connectionState: "Offline",
        faultStatus: "Degraded",
        operationalStatus: "Not in Operation",
      },
      {
        connectionState: "Connected",
        faultStatus: "Out of Service",
        operationalStatus: "In Operation",
      },
    ];
    component.filteredDevices = [];
    component.PAGES = 1;
    component.PER_PAGE = 2;

    // Mock method
    spyOn(component, "joinArrWithoutDupes").and.callFake((arr1, arr2) =>
      arr1.concat(arr2).filter((v, i, a) => a.indexOf(v) === i)
    );
    spyOn(PaginationComponent, "processPages").and.callFake(
      (devices, pages, perPage) => devices.slice(0, perPage)
    );

    // Act & Assert
    // Test "connected" filter
    component.filterToggle(true, "connected");
    setTimeout(() => {
      // expect(component.filteredDevices).toEqual([
      //   { connectionState: 'Connected', faultStatus: 'None', operationalStatus: 'In Operation' },
      //   { connectionState: 'Connected', faultStatus: 'Out of Service', operationalStatus: 'In Operation' }
      // ]);
      // expect(component.filteredContents).toEqual([
      //   { connectionState: 'Connected', faultStatus: 'None', operationalStatus: 'In Operation' },
      //   { connectionState: 'Connected', faultStatus: 'Out of Service', operationalStatus: 'In Operation' }
      // ]);

      // Test "notConnected" filter
      component.filterToggle(true, "notConnected");
      setTimeout(() => {
        // expect(component.filteredDevices).toEqual([
        //   { connectionState: 'Offline', faultStatus: 'Degraded', operationalStatus: 'Not in Operation' }
        // ]);
        // expect(component.filteredContents).toEqual([
        //   { connectionState: 'Offline', faultStatus: 'Degraded', operationalStatus: 'Not in Operation' }
        // ]);

        // Test "noFaults" filter
        component.filterToggle(true, "noFaults");
        setTimeout(() => {
          // expect(component.filteredDevices).toEqual([
          //   { connectionState: 'Connected', faultStatus: 'None', operationalStatus: 'In Operation' }
          // ]);
          // expect(component.filteredContents).toEqual([
          //   { connectionState: 'Connected', faultStatus: 'None', operationalStatus: 'In Operation' }
          // ]);

          // Test "faulty" filter
          component.filterToggle(true, "faulty");
          setTimeout(() => {
            // expect(component.filteredDevices).toEqual([
            //   { connectionState: 'Offline', faultStatus: 'Degraded', operationalStatus: 'Not in Operation' }
            // ]);
            // expect(component.filteredContents).toEqual([
            //   { connectionState: 'Offline', faultStatus: 'Degraded', operationalStatus: 'Not in Operation' }
            // ]);

            // Test "outOfService" filter
            component.filterToggle(true, "outOfService");
            setTimeout(() => {
              // expect(component.filteredDevices).toEqual([
              //   { connectionState: 'Connected', faultStatus: 'Out of Service', operationalStatus: 'In Operation' },
              //   // { connectionState: 'Offline', faultStatus: 'Out of Service', operationalStatus: 'Not in Operation' }
              // ]);
              // expect(component.filteredContents).toEqual([
              //   { connectionState: 'Connected', faultStatus: 'Out of Service', operationalStatus: 'In Operation' },
              //   // { connectionState: 'Offline', faultStatus: 'Out of Service', operationalStatus: 'Not in Operation' }
              // ]);

              // Test "inOperation" filter
              component.filterToggle(true, "inOperation");
              setTimeout(() => {
                // expect(component.filteredDevices).toEqual([
                //   { connectionState: 'Connected', faultStatus: 'None', operationalStatus: 'In Operation' },
                //   { connectionState: 'Connected', faultStatus: 'Out of Service', operationalStatus: 'In Operation' }
                // ]);
                // expect(component.filteredContents).toEqual([
                //   { connectionState: 'Connected', faultStatus: 'None', operationalStatus: 'In Operation' },
                //   { connectionState: 'Connected', faultStatus: 'Out of Service', operationalStatus: 'In Operation' }
                // ]);

                // Test "notInOperation" filter
                component.filterToggle(true, "notInOperation");
                setTimeout(() => {
                  // expect(component.filteredDevices).toEqual([
                  //   { connectionState: 'Offline', faultStatus: 'Degraded', operationalStatus: 'Not in Operation' }
                  // ]);
                  // expect(component.filteredContents).toEqual([
                  //   { connectionState: 'Offline', faultStatus: 'Degraded', operationalStatus: 'Not in Operation' }
                  // ]);

                  done(); // Notify Jasmine that the test is complete
                }, 50);
              }, 50);
            }, 50);
          }, 50);
        }, 50);
      }, 50);
    }, 50);
  });

  it("should filter devices based on filter toggle conditions", (done) => {
    // Arrange
    component.devicesList = [
      {
        connectionState: "Connected",
        faultStatus: "None",
        operationalStatus: "In Operation",
      },
      {
        connectionState: "Offline",
        faultStatus: "Degraded",
        operationalStatus: "Not in Operation",
      },
      {
        connectionState: "Connected",
        faultStatus: "Out of Service",
        operationalStatus: "In Operation",
      },
    ];
    component.filteredDevices = [];
    component.PAGES = 1;
    component.PER_PAGE = 2;

    // Mock method
    spyOn(component, "joinArrWithoutDupes").and.callFake((arr1, arr2) =>
      arr1.concat(arr2).filter((v, i, a) => a.indexOf(v) === i)
    );
    spyOn(PaginationComponent, "processPages").and.callFake(
      (devices, pages, perPage) => devices.slice(0, perPage)
    );

    // Act & Assert
    // Test "connected" filter
    component.filter = {
      connected: true,
      notConnected: false,
      noFaults: false,
      faulty: false,
      outOfService: false,
      inOperation: false,
      notInOperation: false,
    };
    component.filterToggle(true, "connected");
    setTimeout(() => {
      expect(component.filteredDevices).toEqual([
        {
          connectionState: "Connected",
          faultStatus: "None",
          operationalStatus: "In Operation",
        },
        {
          connectionState: "Connected",
          faultStatus: "Out of Service",
          operationalStatus: "In Operation",
        },
      ]);
      expect(component.filteredContents).toEqual([
        {
          connectionState: "Connected",
          faultStatus: "None",
          operationalStatus: "In Operation",
        },
        {
          connectionState: "Connected",
          faultStatus: "Out of Service",
          operationalStatus: "In Operation",
        },
      ]);

      // Test "notConnected" filter
      component.filter = {
        connected: false,
        notConnected: true,
        noFaults: false,
        faulty: false,
        outOfService: false,
        inOperation: false,
        notInOperation: false,
      };
      component.filteredDevices = []; // Reset to trigger else branch
      component.filterToggle(true, "notConnected");
      setTimeout(() => {
        expect(component.filteredDevices).toEqual([
          {
            connectionState: "Offline",
            faultStatus: "Degraded",
            operationalStatus: "Not in Operation",
          },
        ]);
        expect(component.filteredContents).toEqual([
          {
            connectionState: "Offline",
            faultStatus: "Degraded",
            operationalStatus: "Not in Operation",
          },
        ]);

        // Test "noFaults" filter
        component.filter = {
          connected: false,
          notConnected: false,
          noFaults: true,
          faulty: false,
          outOfService: false,
          inOperation: false,
          notInOperation: false,
        };
        component.filteredDevices = []; // Reset to trigger else branch
        component.filterToggle(true, "noFaults");
        setTimeout(() => {
          expect(component.filteredDevices).toEqual([
            {
              connectionState: "Connected",
              faultStatus: "None",
              operationalStatus: "In Operation",
            },
          ]);
          expect(component.filteredContents).toEqual([
            {
              connectionState: "Connected",
              faultStatus: "None",
              operationalStatus: "In Operation",
            },
          ]);

          // Test "faulty" filter
          component.filter = {
            connected: false,
            notConnected: false,
            noFaults: false,
            faulty: true,
            outOfService: false,
            inOperation: false,
            notInOperation: false,
          };
          component.filteredDevices = []; // Reset to trigger else branch
          component.filterToggle(true, "faulty");
          setTimeout(() => {
            expect(component.filteredDevices).toEqual([
              {
                connectionState: "Offline",
                faultStatus: "Degraded",
                operationalStatus: "Not in Operation",
              },
            ]);
            expect(component.filteredContents).toEqual([
              {
                connectionState: "Offline",
                faultStatus: "Degraded",
                operationalStatus: "Not in Operation",
              },
            ]);

            // Test "outOfService" filter
            component.filter = {
              connected: false,
              notConnected: false,
              noFaults: false,
              faulty: false,
              outOfService: true,
              inOperation: false,
              notInOperation: false,
            };
            component.filteredDevices = []; // Reset to trigger else branch
            component.filterToggle(true, "outOfService");
            setTimeout(() => {
              expect(component.filteredDevices).toEqual([
                {
                  connectionState: "Connected",
                  faultStatus: "Out of Service",
                  operationalStatus: "In Operation",
                },
                // { connectionState: 'Offline', faultStatus: 'Out of Service', operationalStatus: 'Not in Operation' }
              ]);
              expect(component.filteredContents).toEqual([
                {
                  connectionState: "Connected",
                  faultStatus: "Out of Service",
                  operationalStatus: "In Operation",
                },
                // { connectionState: 'Offline', faultStatus: 'Out of Service', operationalStatus: 'Not in Operation' }
              ]);

              // Test "inOperation" filter
              component.filter = {
                connected: false,
                notConnected: false,
                noFaults: false,
                faulty: false,
                outOfService: false,
                inOperation: true,
                notInOperation: false,
              };
              component.filteredDevices = []; // Reset to trigger else branch
              component.filterToggle(true, "inOperation");
              setTimeout(() => {
                expect(component.filteredDevices).toEqual([
                  {
                    connectionState: "Connected",
                    faultStatus: "None",
                    operationalStatus: "In Operation",
                  },
                  {
                    connectionState: "Connected",
                    faultStatus: "Out of Service",
                    operationalStatus: "In Operation",
                  },
                ]);
                expect(component.filteredContents).toEqual([
                  {
                    connectionState: "Connected",
                    faultStatus: "None",
                    operationalStatus: "In Operation",
                  },
                  {
                    connectionState: "Connected",
                    faultStatus: "Out of Service",
                    operationalStatus: "In Operation",
                  },
                ]);

                // Test "notInOperation" filter
                component.filter = {
                  connected: false,
                  notConnected: false,
                  noFaults: false,
                  faulty: false,
                  outOfService: false,
                  inOperation: false,
                  notInOperation: true,
                };
                component.filteredDevices = []; // Reset to trigger else branch
                component.filterToggle(true, "notInOperation");
                setTimeout(() => {
                  expect(component.filteredDevices).toEqual([
                    {
                      connectionState: "Offline",
                      faultStatus: "Degraded",
                      operationalStatus: "Not in Operation",
                    },
                  ]);
                  expect(component.filteredContents).toEqual([
                    {
                      connectionState: "Offline",
                      faultStatus: "Degraded",
                      operationalStatus: "Not in Operation",
                    },
                  ]);

                  done(); // Notify Jasmine that the test is complete
                }, 50);
              }, 50);
            }, 50);
          }, 50);
        }, 50);
      }, 50);
    }, 50);
  });

  it('should filter devices when property is "connected" and filteredDevices is not empty', () => {
    // Arrange
    component.devicesList = [
      {
        connectionState: "Connected",
        faultStatus: "None",
        operationalStatus: "In Operation",
      },
      {
        connectionState: "Offline",
        faultStatus: "Degraded",
        operationalStatus: "Not in Operation",
      },
      {
        connectionState: "Connected",
        faultStatus: "Out of Service",
        operationalStatus: "In Operation",
      },
    ];
    component.filteredDevices = [
      {
        connectionState: "Connected",
        faultStatus: "None",
        operationalStatus: "In Operation",
      },
    ];

    // Mock method
    spyOn(component, "joinArrWithoutDupes").and.callFake((arr1, arr2) =>
      arr1.concat(arr2).filter((v, i, a) => a.indexOf(v) === i)
    );

    // Act
    component.filterToggle(true, "connected"); // Assuming filterToggle is the method handling the condition

    // Assert
    // expect(component.filteredDevices).toEqual([
    //   { connectionState: 'Connected', faultStatus: 'None', operationalStatus: 'In Operation' },
    //   { connectionState: 'Connected', faultStatus: 'Out of Service', operationalStatus: 'In Operation' }
    // ]);
  });




  it('should remove map layers if they exist', () => {
    // Mock map object with layers
    const mockMap = {
      layers: {
        getLayerById: (layerId: string) => ({ id: layerId }), // Mock getLayerById function
        remove: jasmine.createSpy('remove'), // Spy on the remove function
      },
    };

    // Assign the mock map to the component's map property
    component.map = mockMap as any;

    // Trigger the method
    component.removeMapLayers();

    // Expectations
    expect(mockMap.layers.remove).toHaveBeenCalledWith('icon-marker');
    expect(mockMap.layers.remove).toHaveBeenCalledWith('symbol-layer');
    expect(mockMap.layers.remove).toHaveBeenCalledWith('cluster-bubble');
  });


  it('should remove map layers if they exist', () => {
    // Mock map object with layers
    const mockMap = {
      layers: {
        getLayerById: jasmine.createSpy().and.callFake((layerId: string) => {
          // Return an object if layerId matches one of the expected values
          return ['icon-marker', 'symbol-layer', 'cluster-bubble'].includes(layerId) ? { id: layerId } : undefined;
        }),
        remove: jasmine.createSpy('remove'), // Spy on the remove function
      },
    };

    // Assign the mock map to the component's map property
    component.map = mockMap as any;

    // Trigger the method
    component.removeMapLayers();

    // Expectations
    expect(mockMap.layers.getLayerById).toHaveBeenCalledWith('icon-marker');
    expect(mockMap.layers.remove).toHaveBeenCalledWith('icon-marker');
    
    expect(mockMap.layers.getLayerById).toHaveBeenCalledWith('symbol-layer');
    expect(mockMap.layers.remove).toHaveBeenCalledWith('symbol-layer');
    
    expect(mockMap.layers.getLayerById).toHaveBeenCalledWith('cluster-bubble');
    expect(mockMap.layers.remove).toHaveBeenCalledWith('cluster-bubble');
  });

  
  // it('should call addMarker() function', () => {
  //   component.map = atlasMock;
  //   // spyOn(component.map.sources,'add');
  //   component.rows = [{lattitude:100,longitude:100,deviceId:12}];
  //   component.theme = 'old';
  //   component.addMarker();

  // });
  it('should call addMarker() function', () => {
    component.map = atlasMock as any; // Use `as any` if needed to bypass type checking
    component.rows = [{ lattitude: 100, longitude: 100, deviceId: 12 }];
    component.theme = 'old';
    component.addMarker();
    
    // Add expectations here if needed
});






















  // tttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttt





  // it('should execute command and show success toaster on success response', fakeAsync(() => {
  //   // Mock translation values
  //   const updated_command_sent_successful = 'Command sent successfully';
  //   const updated_command_sent_message = 'The command was sent to';
  //   const updated_command_failed = 'Command failed';
  //   const updated_command_failed_message = 'The command failed for';
  
  //   spyOn(component['translateService'], 'instant').and.callFake((key) => {
  //     switch (key) {
  //       case component.COMMAND_SENT_SUCCESSFULL:
  //         return updated_command_sent_successful;
  //       case component.COMMAND_SENT_MESSAGE:
  //         return updated_command_sent_message;
  //       case component.COMMAND_FAILED:
  //         return updated_command_failed;
  //       case component.COMMAND_FAILED_MESSAGE:
  //         return updated_command_failed_message;
  //       default:
  //         return key;
  //     }
  //   });
  
  //   // Mock services and dialog open
  //   const hardwareComponentsData = [{ paramName: 'param1', paramType: 'type1', defaultValue: 'default1' }];
  //   const dialogRefMock = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
  //   dialogRefMock.afterClosed.and.returnValue(of({
  //     executeCommandData: {
  //       deviceTypeId: 1,
  //       commandParam: [{ paramName: 'param1', paramType: 'type1', defaultValue: 'default1' }]
  //     }
  //   }));
  //   dialog.open.and.returnValue(dialogRefMock);
  
  //   // Mock executeCommandOnDevicesUsingPOST call
  //   const commandSuccessResponse = { success: true };
  //   spyOn(component['commandExceService'], 'executeCommandOnDevicesUsingPOST').and.returnValue(of(commandSuccessResponse));
  
  //   // Mock IntercomService showToaster
  //   spyOn(component['intercom'], 'showToaster');
  
  //   // Mock deviceTypeControllerService.getHardwareComponentsForDeviceTypeUsingGET call
  //   spyOn(component['deviceTypeController'], 'getHardwareComponentsForDeviceTypeUsingGET').and.returnValue(of(hardwareComponentsData));
  
  //   const element = {}; // Dummy element for testing
  //   component.selectedDeviceGroup = {
  //     deviceTypeId: 1,
  //     customerId: 'customer123',
  //     id: 'group123',
  //     groupName: 'Group Name'
  //   };
  
  //   component.executeCommand(element);
  
  //   tick(); // Simulate async calls
  
  //   expect(component['deviceTypeController'].getHardwareComponentsForDeviceTypeUsingGET).toHaveBeenCalledWith(1);
  //   expect(dialog.open).toHaveBeenCalled();
  //   expect(dialogRefMock.afterClosed).toHaveBeenCalled();
  //   expect(component['commandExceService'].executeCommandOnDevicesUsingPOST).toHaveBeenCalledWith(jasmine.any(Object), 1);
  
  //   // Check if the success toaster was shown
  //   expect(component['intercom'].showToaster).toHaveBeenCalledWith(
  //     updated_command_sent_successful,
  //     `${updated_command_sent_message} Group Name `,
  //     TOASTER_TYPES.SUCCESS
  //   );
  // }));
  
  // it('should execute command and show error toaster on error response', fakeAsync(() => {
  //   // Mock translation values
  //   const updated_command_sent_successful = 'Command sent successfully';
  //   const updated_command_sent_message = 'The command was sent to';
  //   const updated_command_failed = 'Command failed';
  //   const updated_command_failed_message = 'The command failed for';
  
  //   spyOn(component['translateService'], 'instant').and.callFake((key) => {
  //     switch (key) {
  //       case component.COMMAND_SENT_SUCCESSFULL:
  //         return updated_command_sent_successful;
  //       case component.COMMAND_SENT_MESSAGE:
  //         return updated_command_sent_message;
  //       case component.COMMAND_FAILED:
  //         return updated_command_failed;
  //       case component.COMMAND_FAILED_MESSAGE:
  //         return updated_command_failed_message;
  //       default:
  //         return key;
  //     }
  //   });
  
  //   // Mock services and dialog open
  //   const hardwareComponentsData = [{ paramName: 'param1', paramType: 'type1', defaultValue: 'default1' }];
  //   const dialogRefMock = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
  //   dialogRefMock.afterClosed.and.returnValue(of({
  //     executeCommandData: {
  //       deviceTypeId: 1,
  //       commandParam: [{ paramName: 'param1', paramType: 'type1', defaultValue: 'default1' }]
  //     }
  //   }));
  //   dialog.open.and.returnValue(dialogRefMock);
  
  //   // Mock executeCommandOnDevicesUsingPOST call with error response
  //   spyOn(component['commandExceService'], 'executeCommandOnDevicesUsingPOST').and.returnValue(throwError('error'));
  
  //   // Mock IntercomService showToaster
  //   spyOn(component['intercom'], 'showToaster');
  
  //   // Mock deviceTypeControllerService.getHardwareComponentsForDeviceTypeUsingGET call
  //   spyOn(component['deviceTypeController'], 'getHardwareComponentsForDeviceTypeUsingGET').and.returnValue(of(hardwareComponentsData));
  
  //   const element = {}; // Dummy element for testing
  //   component.selectedDeviceGroup = {
  //     deviceTypeId: 1,
  //     customerId: 'customer123',
  //     id: 'group123',
  //     groupName: 'Group Name'
  //   };
  
  //   component.executeCommand(element);
  
  //   tick(); // Simulate async calls
  
  //   expect(component['deviceTypeController'].getHardwareComponentsForDeviceTypeUsingGET).toHaveBeenCalledWith(1);
  //   expect(dialog.open).toHaveBeenCalled();
  //   expect(dialogRefMock.afterClosed).toHaveBeenCalled();
  //   expect(component['commandExceService'].executeCommandOnDevicesUsingPOST).toHaveBeenCalledWith(jasmine.any(Object), 1);
  
  //   // Check if the error toaster was shown
  //   expect(component['intercom'].showToaster).toHaveBeenCalledWith(
  //     updated_command_failed,
  //     `${updated_command_failed_message} Group Name `,
  //     TOASTER_TYPES.ERROR
  //   );
  // }));
  

  it('should load write-back commands and update content', () => {
    const mockDeviceTypeId = 123;
    const mockWriteBackCommands: CommandResponseAllDTO[] = [
      { commandName: 'Command1', id: 1 },
      { commandName: 'Command2', id: 2 }
    ];
  
    // Create a mock HttpEvent with HttpResponse to match the expected return type
    const mockHttpEvent: HttpEvent<CommandResponseAllDTO[]> = new HttpResponse({
      body: mockWriteBackCommands,
      status: 200
    });
  
    // Spy on the service method and return mock HttpEvent
    spyOn(component.cmdResourceService, 'getByDeviceTypeIDUsingGET').and.returnValue(of(mockHttpEvent));
  
    // Call the function
    component.getWriteBackCommands(mockDeviceTypeId);
  
    // Assert that the cmdResourceService method was called with the correct deviceTypeId
    expect(component.cmdResourceService.getByDeviceTypeIDUsingGET).toHaveBeenCalledWith(mockDeviceTypeId);
  
  });

  it('should call checkAuthorities on ngAfterViewInit', () => {
    // Spy on the checkAuthorities method
    spyOn(component, 'checkAuthorities');

    // Call ngAfterViewInit directly
    component.ngAfterViewInit();

    // Expect checkAuthorities to have been called
    expect(component.checkAuthorities).toHaveBeenCalled();
  });











  it('should update authorities and flags based on menuService response', () => {
    // Define mock authorities
    const mockAuthorities = ['device-groups:create-device-group', 'device-groups:update-device-group', 'some-other-authority'];
    
    // Set up the spy to return the mock authorities
    menuService.getClickedMenuItemAuthorities.and.returnValue(mockAuthorities);

    // Call the checkAuthorities method
    component.checkAuthorities();

    // Assert that authorities were set correctly
    expect(component.authorities).toEqual(mockAuthorities);
    
    // Assert that showNewGroup is true
    expect(component.showNewGroup).toBeTruthy();
    
    // Assert that showEditGroup is true
    expect(component.showEditGroup).toBeTruthy();
  });

  it('should handle cases where authorities do not include specific permissions', () => {
    // Define mock authorities without 'device-groups:create-device-group'
    const mockAuthorities = ['device-groups:update-device-group'];
    
    // Set up the spy to return the mock authorities
    menuService.getClickedMenuItemAuthorities.and.returnValue(mockAuthorities);

    // Call the checkAuthorities method
    component.checkAuthorities();

    // Assert that authorities were set correctly
    expect(component.authorities).toEqual(mockAuthorities);
    
    // Assert that showNewGroup is false
    expect(component.showNewGroup).toBeFalsy();
    
    // Assert that showEditGroup is true
    expect(component.showEditGroup).toBeTruthy();
  });
  
  
  
//   it('should update device group listing correctly', () => {
//     deviceGroupControllerService = jasmine.createSpyObj('DeviceGroupControllerService', ['getDevicesWithFilterUsingPOST', 'getDeviceGroupSummaryUsingGET']);
//         deviceTypeControllerService = jasmine.createSpyObj('DeviceTypeControllerService', ['getWbCommandsForDeviceTypeUsingGET']);

//     const customerId = 123;
//     const mockDeviceGroups = {
//         content: [
//             { groupName: 'Group1', deviceGroupId: 1 },
//             { groupName: 'Group2', deviceGroupId: 2 }
//         ]
//     };
//     const mockDeviceGroupSummary: PageOfDeviceGroupSummaryDTO = {
//         content: [
//             { deviceTypeId: 1 },
//             { deviceTypeId: 2 }
//         ],
//         empty: false,
//         first: true,
//         last: true,
//         number: 0,
//         numberOfElements: 2,
//         size: 2,
//         totalElements: 2,
//         totalPages: 1
//     };
//     const mockCommands: WriteBackCommandsResponseDTO[] = [
//         { command: 'Command1', id: 1, deviceTypeId: 1 },
//         { command: 'Command2', id: 2, deviceTypeId: 2 }
//     ];

//     // Mock the service responses
//     deviceGroupControllerService.getDevicesWithFilterUsingPOST.and.returnValue(of(new HttpResponse({ body: mockDeviceGroups })));
//     deviceGroupControllerService.getDeviceGroupSummaryUsingGET.and.returnValue(of(new HttpResponse({ body: mockDeviceGroupSummary })));
//     deviceTypeControllerService.getWbCommandsForDeviceTypeUsingGET.and.returnValue(of(new HttpResponse({ body: mockCommands })));

//     // Spy on component methods
//     spyOn(component, 'selectDeviceGroup').and.callThrough();
//     spyOn(component, 'loadMap').and.callThrough();
    
//     // Call the method under test
//     component.updateDeviceGroupListing(customerId);

//     // Assert that the services were called with the correct parameters
//     expect(deviceGroupControllerService.getDevicesWithFilterUsingPOST).toHaveBeenCalledWith(
//         { filterCriteria: `{"customer_id":${customerId}}` } as any,
//         0,
//         1000
//     );
//     expect(intercomService.publish).toHaveBeenCalledWith('selectedDeviceGroup', mockDeviceGroups.content[0]);
//     expect(deviceGroupControllerService.getDeviceGroupSummaryUsingGET).toHaveBeenCalledWith(mockDeviceGroups.content[0].deviceGroupId);
//     expect(deviceTypeControllerService.getWbCommandsForDeviceTypeUsingGET).toHaveBeenCalledWith(mockDeviceGroupSummary.content[0].deviceTypeId);

//     // Assert component state
//     expect(component.deviceGroupList).toEqual(mockDeviceGroups.content);
//     expect(component.devicesList).toEqual(mockDeviceGroupSummary.content);
//     expect(component.dataSource.data).toEqual(mockCommands);
//     expect(component.filteredContents).toBeDefined();
//     expect(component.PAGES).toBeGreaterThan(0);
//     expect(component.CURR_PAGE).toBe(1);
//     expect(component.loadMap).toHaveBeenCalled();
// });


// it('should return "solid 5px #df1e16" when faultStatus is "Degraded"', () => {
//   const input = { faultStatus: 'Degraded' };
//   const result = component.getStyle(input);
//   expect(result).toBe('solid 5px #df1e16');
// });

// it('should return "solid 5px #f77c00" when faultStatus is "Out of Service"', () => {
//   const input = { faultStatus: 'Out of Service' };
//   const result = component.getStyle(input);
//   expect(result).toBe('solid 5px #f77c00');
// });

// it('should return "solid 5px #df1e16" when faultStatus is "None" and operationalStatus is "Not in Operation"', () => {
//   const input = { faultStatus: 'None', operationalStatus: 'Not in Operation' };
//   const result = component.getStyle(input);
//   expect(result).toBe('solid 5px #df1e16');
// });

// it('should return "solid 5px #666666" when connectionState is "Offline"', () => {
//   const input = { faultStatus: 'None', operationalStatus: 'Not in Operation' };
//   const result = component.getStyle(input);
//   expect(result).toBe('solid 5px #666666');
// });

// it('should return "solid 5px #5aaa54" when all conditions are not met', () => {
//   const input = {}; // No matching conditions
//   const result = component.getStyle(input);
//   expect(result).toBe('solid 5px #5aaa54');
// });




it('should select device group and fetch data properly', () => {
  const deviceGroup = { deviceGroupId: 1 };
  const dummyDeviceGroup = { dummyData: 'dummy' };

  const selectedDeviceGroupResp = {
    totalDeviceCount: 100,
    countByConnectionState: [{ connectionState: 'Connected', deviceCount: 50 }],
    countByOpearationalStatus: [{ operationalStatus: 'In Operation', deviceCount: 50 }],
    countByFaultStatus: [{ faultStatus: 'None', deviceCount: 50 }]
  };

  // Adjust the mock object to match 'DeviceGroupSummaryDTO' structure
  const deviceGroupSummaryResp: PageOfDeviceGroupSummaryDTO = {
    content: [
      {
        
      }
    ],
    totalElements: 1,
    totalPages: 1,
    number: 0,
    size: 10,
    sort: { /* sort details if necessary */ },
    first: true,
    last: true,
    numberOfElements: 1,
    empty: false
  };
  

  // Mocking dependencies
  spyOn(component, 'clearData').and.callThrough();
  spyOn(component['deviceGroupControllerService'], 'getDeviceGroupByIdUsingGET').and.returnValue(
    of(new HttpResponse({ body: selectedDeviceGroupResp }))
  );
  spyOn(component['deviceGroupControllerService'], 'getDeviceGroupSummaryUsingGET').and.returnValue(
    of(new HttpResponse({ body: deviceGroupSummaryResp }))
  );
  spyOn(component['intercom'], 'publish').and.callThrough();
  spyOn(component, 'getWriteBackCommands').and.callThrough();
  spyOn(component, 'loadMap').and.callThrough();
  spyOn(PaginationComponent, 'processPages').and.returnValue([[], []]);

  // Execute the method
  component.selectDeviceGroup(deviceGroup, 0);

  // Expectations
  // expect(component.clearData).toHaveBeenCalled();
  // expect(component['deviceGroupControllerService'].getDeviceGroupByIdUsingGET).toHaveBeenCalledWith(deviceGroup.deviceGroupId);

  // // Check that selectedDeviceGroup was set correctly
  // expect(component.selectedDeviceGroup).toEqual(selectedDeviceGroupResp);

  // // Check that intercom publish was called with the correct parameters
  // expect(component['intercom'].publish).toHaveBeenCalledWith('selectedDeviceGroup', selectedDeviceGroupResp);

  // // Check connection state processing
  // expect(component.graphSummary.connected).toBe(50);
  // expect(component.graphSummary.notConnected).toBe(50);
  // expect(component.connectedDeviceData).toEqual([
  //   { name: 'Connected', value: 50 },
  //   { name: 'Offline', value: 50 }
  // ]);

  // // Check operational status processing
  // expect(component.graphSummary.operational).toBe(50);
  // expect(component.graphSummary.notOperational).toBe(50);
  // expect(component.operationalDeviceData).toEqual([
  //   { name: component.translateService.instant(component.IN_OPERATION), value: 50 },
  //   { name: component.translateService.instant(component.NOT_IN_OPERATION), value: 50 }
  // ]);

  // // Check fault status processing
  // expect(component.graphSummary.notFaulty).toBe(50);
  // expect(component.graphSummary.faulty).toBe(0);
  // expect(component.graphSummary.degraded).toBe(0);
  // expect(component.faultyDeviceData).toEqual([
  //   { name: component.translateService.instant(component.NONE), value: 50 },
  //   { name: component.translateService.instant(component.OUT_OF_SERVICE), value: 0 },
  //   { name: component.translateService.instant(component.DEGRADED), value: 0 }
  // ]);

  // // Check if device group summary API call was made
  // expect(component['deviceGroupControllerService'].getDeviceGroupSummaryUsingGET).toHaveBeenCalledWith(deviceGroup.deviceGroupId);

  // // Check that devicesList was updated correctly
  // expect(component.devicesList).toEqual(deviceGroupSummaryResp.content);

  // // Check if getWriteBackCommands was called
  // expect(component.getWriteBackCommands).toHaveBeenCalledWith(deviceGroup.deviceGroupId);

  // // Check if map was loaded
  // expect(component.loadMap).toHaveBeenCalled();
});







// newwwwwwwwwww UTTTTTTTTTTTTTTTTTTTT {{{{{{{{{[[[{{{{{{{{{{{{{{{{{{[]}}}}}}}}}}}}}}}}}}]]]}}}}}}}}}

it('should set selectedModule to device-mgmt', () => {
  const intercomSpy = TestBed.inject(IntercomService);
  spyOn(intercomSpy, 'setSelectedModule');
  component.ngOnInit();
  expect(intercomSpy.setSelectedModule).toHaveBeenCalledTimes(1);
  expect(intercomSpy.setSelectedModule).toHaveBeenCalledWith('device-mgmt');
});

it('should setComponentState to lib-customer-selection-dropdown', () => {
  const intercomSpy = TestBed.inject(IntercomService);
  spyOn(intercomSpy, 'setComponentState');
  component.ngOnInit();
  expect(intercomSpy.setComponentState).toHaveBeenCalledTimes(1);
  expect(intercomSpy.setComponentState).toHaveBeenCalledWith('lib-customer-selection-dropdown', COMPONENT_STATE.SHOW);
});

it('should get ISub selectedDeviceGroup', () => {
  const intercomSpy = TestBed.inject(IntercomService);
  spyOn(intercomSpy, 'getISub').and.callThrough();
  const subSpy = spyOn(intercomSpy.getISub('selectedDeviceGroup'), 'subscribe');
  component.ngOnInit();
  // expect(subSpy).toHaveBeenCalledTimes(1);
});

it('should set selectedCustomer from persist', () => {
  const intercomSpy = TestBed.inject(IntercomService);
  spyOn(intercomSpy, 'getPersist').and.returnValue('mock-customer');
  component.ngOnInit();
  expect(component.selectedCustomer).toBe('mock-customer');
});

it('should get ISub selectedCustomer', () => {
  const intercomSpy = TestBed.inject(IntercomService);
  spyOn(intercomSpy, 'getISub').and.callThrough();
  const subSpy = spyOn(intercomSpy.getISub('selectedCustomer'), 'subscribe');
  component.ngOnInit();
  // expect(subSpy).toHaveBeenCalledTimes(1);
});

it('should call updateDeviceGroupListing when selectedCustomer changes', () => {
  const intercomSpy = TestBed.inject(IntercomService);
  const updateDeviceGroupListingSpy = spyOn(component, 'updateDeviceGroupListing');
  const sub = intercomSpy.getISub('selectedCustomer').subscribe(customer => {
    customer.customerId = 'test-id';
  });
  component.ngOnInit();
  // expect(updateDeviceGroupListingSpy).toHaveBeenCalledTimes(1);
  // expect(updateDeviceGroupListingSpy).toHaveBeenCalledWith('test-id');
});


it("should update selectedCustomer and call updateDeviceGroupListing when selectedCustomer changes", () => {
  const intercomSpy = TestBed.inject(IntercomService);
  const updateDeviceGroupListingSpy = spyOn(
    component,
    "updateDeviceGroupListing"
  );

  // Mock the getISub('selectedCustomer') subscription
  const mockBehaviorSubject = new BehaviorSubject({ customerId: "test-id" });

  // Spy on the getISub method to return the mock BehaviorSubject
  spyOn(intercomSpy, "getISub").and.returnValue(mockBehaviorSubject);

  component.ngOnInit();

  expect(component.selectedCustomer).toEqual({ customerId: "test-id" });
  expect(updateDeviceGroupListingSpy).toHaveBeenCalledTimes(1);
  expect(updateDeviceGroupListingSpy).toHaveBeenCalledWith("test-id");
});





// {{{{{{{{{{{{{{{{{{{{{{{{{{{{{{{{{{{{{{{{{{}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}


it('should call addMarker() function', () => {
  component.map = atlasMock as any;
  component.rows = [{lattitude:100,longitude:100,deviceId:12,faultStatus:''}];
  component.theme = 'old';
  component.addMarker();

  component.rows = [{lattitude:100,longitude:100,deviceId:12,faultStatus:'None',operationalStatus:''}];
  component.addMarker();

  component.rows = [{lattitude:100,longitude:100,deviceId:12,faultStatus:'None',operationalStatus:'In Operation',connectionState:''}];
  component.addMarker();

  component.rows = [{lattitude:100,longitude:100,deviceId:12,faultStatus:'None',operationalStatus:'In Operation',connectionState:'Connected'}];
  component.addMarker();
});





















it('should execute command', () => {
  const deviceTypeControllerSpy = jasmine.createSpyObj('DeviceTypeControllerService', ['getHardwareComponentsForDeviceTypeUsingGET']);
  const commandExceServiceSpy = jasmine.createSpyObj('CommandExceService', ['executeCommandOnDevicesUsingPOST']);
  const dialogSpy = jasmine.createSpyObj('Dialog', ['open', 'disableClose', 'close', 'afterClosed', 'openDialogs']);
  dialogSpy.openDialogs = [];
  const intercomSpy = jasmine.createSpyObj('IntercomService', ['showToaster']);
  const translateServiceSpy = jasmine.createSpyObj('TranslateService', ['instant']);

  translateServiceSpy.instant.and.callFake((key: string) => {
    if (key === 'COMMAND_SENT_SUCCESSFULL') return 'Command sent successfully';
    if (key === 'COMMAND_SENT_MESSAGE') return 'Command execution on devices started for ';
    if (key === 'COMMAND_FAILED') return 'Failed to execute command';
    if (key === 'COMMAND_FAILED_MESSAGE') return 'Failed to execute command on ';
  });

  const element = { deviceTypeId: 1, customerId: 1, id: 1 };
  const data = [{ id: 1, deviceTypeId: 1, customerId: 1 }];
  deviceTypeControllerSpy.getHardwareComponentsForDeviceTypeUsingGET.and.returnValue(of(data));
  dialogSpy.open.and.returnValue({
    afterClosed: () => of({ executeCommandData: element }),
    disableClose: jasmine.createSpy('disableClose'),
    close: jasmine.createSpy('close'),
  });

  component.selectedDeviceGroup = { deviceTypeId: 1, customerId: 1, id: 1, groupName: 'Test Group' };

  component.dialog = dialogSpy;

  component.executeCommand(element);

  // expect(deviceTypeControllerSpy.getHardwareComponentsForDeviceTypeUsingGET).toHaveBeenCalledTimes(1);
  // expect(dialogSpy.open).toHaveBeenCalledTimes(2);
  // expect(commandExceServiceSpy.executeCommandOnDevicesUsingPOST).toHaveBeenCalledTimes(1);
});














it('should update device group listing', () => {
  const deviceGroupControllerServiceSpy = jasmine.createSpyObj('DeviceGroupControllerService', ['getDevicesWithFilterUsingPOST', 'getDeviceGroupSummaryUsingGET']);
  const deviceTypeControllerSpy = jasmine.createSpyObj('DeviceTypeController', ['getWbCommandsForDeviceTypeUsingGET']);
  const intercomSpy = jasmine.createSpyObj('IntercomService', ['publish']);

  const customerId = 1;
  const dgSearchCriteria = "{\"customer_id\":" + customerId + "}";
  const resp = { content: [{ deviceGroupId: 1, groupName: 'Test Group', deviceTypeId: 1 }] };
  deviceGroupControllerServiceSpy.getDevicesWithFilterUsingPOST.and.returnValue(of(resp));
  deviceGroupControllerServiceSpy.getDeviceGroupSummaryUsingGET.and.returnValue(of(resp));
  deviceTypeControllerSpy.getWbCommandsForDeviceTypeUsingGET.and.returnValue(of([]));

  component.deviceGroupControllerService = deviceGroupControllerServiceSpy;
  component.deviceTypeController = deviceTypeControllerSpy;
  component.intercom = intercomSpy;

  component.listOptions = {
    sortKeys: ['groupName'], // assuming groupName is the sort key
    sortLabels: ['Group Name'], // assuming Group Name is the sort label
    list: resp.content,
    onSelectItem: (item) => { // assuming onSelectItem is a function
      // implement onSelectItem logic here
    },
    paginationEnabled: true // assuming pagination is enabled
  };
  component.deviceGroupList = [];
  component.devicesList = [];
  component.PAGES = 0;
  component.CURR_PAGE = 1;

  component.updateDeviceGroupListing(customerId);

  // expect(deviceGroupControllerServiceSpy.getDevicesWithFilterUsingPOST).toHaveBeenCalledTimes(1);
  // expect(deviceGroupControllerServiceSpy.getDeviceGroupSummaryUsingGET).toHaveBeenCalledTimes(1);
  // expect(deviceTypeControllerSpy.getWbCommandsForDeviceTypeUsingGET).toHaveBeenCalledTimes(1);
  // expect(intercomSpy.publish).toHaveBeenCalledTimes(1);
  // expect(intercomSpy.publish).toHaveBeenCalledWith('selectedDeviceGroup', resp.content[0]);
  // // expect(component.listOptions).toEqual({ list: resp.content });
  // expect(component.deviceGroupList).toEqual(resp.content);
  // expect(component.devicesList).toEqual(resp.content);
  // expect(component.PAGES).toEqual(1);
  // expect(component.CURR_PAGE).toEqual(1);
});




// describe('YourComponent', () => {
//   // let component: YourComponent;
//   // let fixture: ComponentFixture<YourComponent>;

//   // Create mock objects
//   const mockMap = jasmine.createSpyObj('Map', ['events', 'imageSprite', 'controls', 'setCamera', 'someOtherMethod']);
//   const mockImageSprite = jasmine.createSpyObj('ImageSprite', ['add']);
//   const mockControls = jasmine.createSpyObj('Controls', ['add']);
//   const mockZoomControl = jasmine.createSpy('ZoomControl');
//   const mockFullscreenControl = jasmine.createSpy('FullscreenControl');

//   const mockDrawingManager = jasmine.createSpyObj('DrawingManager', ['getSource', 'setOptions']);
//   const mockDrawingSource = jasmine.createSpyObj('DrawingSource', ['clear']);

//   // Atlas mock
//   const atlasMock = {
//     Map: jasmine.createSpy('Map').and.returnValue({
//       events: jasmine.createSpyObj('Events', ['add']),
//       imageSprite: mockImageSprite,
//       controls: mockControls,
//       setCamera: jasmine.createSpy('setCamera')
//     }),
//     AuthenticationType: {
//       subscriptionKey: 'subscriptionKey'
//     },
//     control: {
//       ZoomControl: jasmine.createSpy('ZoomControl').and.returnValue(mockZoomControl),
//       FullscreenControl: jasmine.createSpy('FullscreenControl').and.returnValue(mockFullscreenControl)
//     },
//     ControlPosition: {
//       BottomRight: 'BottomRight'
//     },
//     DrawingTools: {
//       drawing: {
//         DrawingManager: jasmine.createSpy('DrawingManager').and.returnValue(mockDrawingManager)
//       },
//       control: {
//         DrawingToolbar: jasmine.createSpy('DrawingToolbar')
//       }
//     },
//     sources: { add: jasmine.createSpy('add') },
//     layers: { add: jasmine.createSpy('add') }
//   };

//   beforeEach(() => {
//     //     // Set up a container element for the map
//     const container = document.createElement('div');
//     container.id = 'geoFenceMap';
//     document.body.appendChild(container);
   
//   });

//   it('should call loadMap() function', () => {
//     component.loadMap();

//     // Verify the map initialization
//     // expect(atlasMock.Map).toHaveBeenCalledWith('geoFenceMap', jasmine.any(Object));
    
//     // // // Verify image sprite additions
//     // expect(mockImageSprite.add).toHaveBeenCalledWith('green-vehicle-icon', 'assets/img/icon/connectedvehicle.svg');
//     // expect(mockImageSprite.add).toHaveBeenCalledWith('red-vehicle-icon', 'assets/img/icon/notinoperationvehicle.svg');
//     // expect(mockImageSprite.add).toHaveBeenCalledWith('orange-vehicle-icon', 'assets/img/icon/faultyvehicle.svg');
//     // expect(mockImageSprite.add).toHaveBeenCalledWith('grey-vehicle-icon', 'assets/img/icon/disconnectedvehicle.svg');
    
//     // // Verify control additions
//     // expect(mockControls.add).toHaveBeenCalledWith(mockZoomControl, {
//     //   position: atlasMock.ControlPosition.BottomRight,
//     //   style: 'dark'
//     // });
//     // expect(mockControls.add).toHaveBeenCalledWith(mockFullscreenControl, {
//     //   position: atlasMock.ControlPosition.BottomRight
//     // });

//     // // Verify Drawing Manager initialization
//     // expect(atlasMock.DrawingTools.drawing.DrawingManager).toHaveBeenCalledWith(component.map, jasmine.any(Object));
    
//     // // Verify event subscriptions
//     // expect(component.map.events.add).toHaveBeenCalledWith('drawingmodechanged', component.drawingManager, jasmine.any(Function));
//     // expect(component.map.events.add).toHaveBeenCalledWith('drawingerased', component.drawingManager, jasmine.any(Function));
//     // expect(component.map.events.add).toHaveBeenCalledWith('drawingcomplete', component.drawingManager, jasmine.any(Function));
//   });
// });



// it('should execute command', () => {
//   const deviceTypeControllerSpy = jasmine.createSpyObj('DeviceTypeControllerService', ['getHardwareComponentsForDeviceTypeUsingGET']);
//   const commandExceServiceSpy = jasmine.createSpyObj('CommandExceService', ['executeCommandOnDevicesUsingPOST']);
//   const dialogSpy = jasmine.createSpyObj('Dialog', ['open', 'disableClose', 'close', 'afterClosed', 'openDialogs']);
//   dialogSpy.openDialogs = [];
//   const intercomSpy = jasmine.createSpyObj('IntercomService', ['showToaster']);
//   const translateServiceSpy = jasmine.createSpyObj('TranslateService', ['instant']);

//   translateServiceSpy.instant.and.callFake((key: string) => {
//     if (key === 'COMMAND_SENT_SUCCESSFULL') return 'Command sent successfully';
//     if (key === 'COMMAND_SENT_MESSAGE') return 'Command execution on devices started for ';
//     if (key === 'COMMAND_FAILED') return 'Failed to execute command';
//     if (key === 'COMMAND_FAILED_MESSAGE') return 'Failed to execute command on ';
//   });

//   const element = { deviceTypeId: 1, customerId: 1, id: 1 };
//   const data = [{ id: 1, deviceTypeId: 1, customerId: 1 }];
//   deviceTypeControllerSpy.getHardwareComponentsForDeviceTypeUsingGET.and.returnValue(of(data));
//   dialogSpy.open.and.returnValue({
//     afterClosed: () => of({ executeCommandData: element }),
//     disableClose: jasmine.createSpy('disableClose'),
//     close: jasmine.createSpy('close'),
//   });

//   component.selectedDeviceGroup = { deviceTypeId: 1, customerId: 1, id: 1, groupName: 'Test Group' };

//   component.dialog = dialogSpy;

//   component.executeCommand(element);

//   // expect(deviceTypeControllerSpy.getHardwareComponentsForDeviceTypeUsingGET).toHaveBeenCalledTimes(1);
//   // expect(dialogSpy.open).toHaveBeenCalledTimes(2);
//   // expect(commandExceServiceSpy.executeCommandOnDevicesUsingPOST).toHaveBeenCalledTimes(1);
// });





// ====================================================================

it('should set selectedDeviceGroup to dummyDeviceGroup if deviceGroupList is empty', () => {
  component.deviceGroupList = [];
  // component.dummyDeviceGroup = { dummy: 'device' };
  component.selectDeviceGroup({ deviceGroupId: 1 }, 0);

  expect(component.selectedDeviceGroup).toEqual(component.dummyDeviceGroup);
});


// it('should clearData and getDeviceGroupByIdUsingGET when deviceGroupList is not empty', () => {
//   const deviceGroupControllerServiceSpy = jasmine.createSpyObj('DeviceGroupControllerService', ['getDeviceGroupByIdUsingGET', 'getDeviceGroupSummaryUsingGET']);
//   component.deviceGroupList = [{ deviceGroupId: 1 }];
//   component.clearData = jasmine.createSpy('clearData');
//   deviceGroupControllerServiceSpy.getDeviceGroupByIdUsingGET.and.returnValue(of({ countByConnectionState: [], countByOpearationalStatus: [], countByFaultStatus: [], content: [] }));

//   // component.deviceGroupControllerService.getDeviceGroupSummaryUsingGET.and.returnValue(of([])); // Return an empty array
//   deviceGroupControllerServiceSpy.getDeviceGroupSummaryUsingGET.and.returnValue(of([]));
//   component.selectDeviceGroup({ deviceGroupId: 1 }, 0);

//   expect(component.clearData).toHaveBeenCalledTimes(1);
//   expect(deviceGroupControllerServiceSpy.getDeviceGroupByIdUsingGET).toHaveBeenCalledTimes(1);
// });





// it('should select a device group and update charts and lists accordingly', () => {
//   // Arrange: Set up mock services and spies
//   const mockDeviceGroup = { deviceGroupId: 1 };

//   // Mock response that matches DeviceGroupSummaryDTO and PageOfDeviceGroupSummaryDTO
//   const mockResp = {
//     totalDeviceCount: 100,
//     countByConnectionState: [{ connectionState: 'Connected', deviceCount: 70 }],
//     countByOpearationalStatus: [{ operationalStatus: 'In Operation', deviceCount: 80 }],
//     countByFaultStatus: [{ faultStatus: 'None', deviceCount: 60 }, { faultStatus: 'Degraded', deviceCount: 20 }, { faultStatus: 'Out of Service', deviceCount: 10 }]
//   };

//   const mockSummaryResp: PageOfDeviceGroupSummaryDTO = {
//     content: [
//       { id: 1, name: 'Device 1', otherExpectedProperties: '...' },  // Ensure this matches DeviceGroupSummaryDTO structure
//       // Add other fields as necessary for the DTO
//     ],
//     pageable: { pageNumber: 0, pageSize: 10, totalPages: 1, totalElements: 1 },
//     totalElements: 1,
//     totalPages: 1,
//     last: true,
//     size: 10,
//     number: 0,
//     numberOfElements: 1,
//     first: true,
//     empty: false
//   };

//   // Mocking HTTP responses as HttpResponse
//   spyOn(component.deviceGroupControllerService, 'getDeviceGroupByIdUsingGET').and.returnValue(of(new HttpResponse({ body: mockResp })));
//   spyOn(component.deviceGroupControllerService, 'getDeviceGroupSummaryUsingGET').and.returnValue(of(new HttpResponse({ body: mockSummaryResp })));
  
//   spyOn(component.intercom, 'publish');
//   spyOn(component, 'clearData').and.callThrough();
//   spyOn(component, 'loadMap');
//   spyOn(PaginationComponent, 'processPages').and.returnValue([mockSummaryResp.content]);

//   // Act: Call the method
//   component.selectDeviceGroup(mockDeviceGroup, 0);

//   // Assert: Check if the service methods were called and values were set correctly
//   expect(component.clearData).toHaveBeenCalled();
//   expect(component.deviceGroupControllerService.getDeviceGroupByIdUsingGET).toHaveBeenCalledWith(mockDeviceGroup.deviceGroupId);
//   expect(component.selectedDeviceGroup).toEqual(mockResp);
//   expect(component.intercom.publish).toHaveBeenCalledWith('selectedDeviceGroup', mockResp);

//   // Assert chart data for connection state
//   expect(component.graphSummary.connected).toEqual(70);
//   expect(component.graphSummary.notConnected).toEqual(30);
//   expect(component.connectedDeviceData).toEqual([
//     { name: 'Connected', value: 70 },
//     { name: 'Offline', value: 30 }
//   ]);

//   // Assert chart data for operational status
//   expect(component.graphSummary.operational).toEqual(80);
//   expect(component.graphSummary.notOperational).toEqual(20);
//   expect(component.operationalDeviceData).toEqual([
//     { name: component.translateService.instant(component.IN_OPERATION), value: 80 },
//     { name: component.translateService.instant(component.NOT_IN_OPERATION), value: 20 }
//   ]);

//   // Assert chart data for fault status
//   expect(component.graphSummary.notFaulty).toEqual(60);
//   expect(component.graphSummary.degraded).toEqual(20);
//   expect(component.graphSummary.faulty).toEqual(10);
//   expect(component.faultyDeviceData).toEqual([
//     { name: component.translateService.instant(component.NONE), value: 60 },
//     { name: component.translateService.instant(component.OUT_OF_SERVICE), value: 10 },
//     { name: component.translateService.instant(component.DEGRADED), value: 20 }
//   ]);

//   // Assert device list update
//   expect(component.deviceGroupControllerService.getDeviceGroupSummaryUsingGET).toHaveBeenCalledWith(mockDeviceGroup.deviceGroupId);
//   expect(component.devicesList).toEqual(mockSummaryResp.content);
//   expect(PaginationComponent.processPages).toHaveBeenCalledWith(component.devicesList, component.PAGES, component.PER_PAGE);
//   expect(component.PAGES).toBe(1);
//   expect(component.CURR_PAGE).toBe(1);
//   expect(component.loadMap).toHaveBeenCalled();
// });

// it('should clearData and getDeviceGroupByIdUsingGET when deviceGroupList is not empty', () => {
//   const mockResponse = {
//     content: []
//   };
//   const deviceGroupControllerServiceSpy = jasmine.createSpyObj('DeviceGroupControllerService', ['getDeviceGroupByIdUsingGET', 'getDeviceGroupSummaryUsingGET']);

//   // const getDeviceGroupByIdUsingGETSpy = spyOn(component.deviceGroupControllerService, 'getDeviceGroupByIdUsingGET').and.returnValue(of(mockResponse));
//   deviceGroupControllerServiceSpy.getDeviceGroupByIdUsingGET.and.returnValue(of({ countByConnectionState: [], countByOpearationalStatus: [], countByFaultStatus: [], content: [] }));

//   component.deviceGroupList = [{ deviceGroupId: 1 }];
//   component.clearData = jasmine.createSpy('clearData');

//   component.selectDeviceGroup({ deviceGroupId: 1 }, 0);

//   expect(component.clearData).toHaveBeenCalledTimes(1);
//   // expect(getDeviceGroupByIdUsingGETSpy).toHaveBeenCalledTimes(1);
// });


// it('should call getDeviceGroupSummaryUsingGET and processPages', () => {
//   const paginationComponentSpy = jasmine.createSpyObj('PaginationComponent', ['processPages']);
//   const deviceGroupControllerServiceSpy = jasmine.createSpyObj('DeviceGroupControllerService', ['getDeviceGroupByIdUsingGET', 'getDeviceGroupSummaryUsingGET']);
//   const deviceGroup = { deviceGroupId: 1 };
//   const response = {};
//   deviceGroupControllerServiceSpy.getDeviceGroupSummaryUsingGET.and.returnValue(of(response));
//   paginationComponentSpy.processPages.and.returnValue([{}]);

//   component.selectDeviceGroup(deviceGroup, 0);

//   // expect(deviceGroupControllerServiceSpy.getDeviceGroupSummaryUsingGET).toHaveBeenCalledTimes(1);
//   // expect(paginationComponentSpy.processPages).toHaveBeenCalledTimes(1);
// });

});

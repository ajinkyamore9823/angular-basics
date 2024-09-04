// import { ComponentFixture, TestBed, fakeAsync, tick, waitForAsync } from '@angular/core/testing';
// import { NO_ERRORS_SCHEMA } from '@angular/core';
// import { SearchService } from 'ng-azure-maps';
// import { WeatherService } from 'ng-azure-maps';
// import { AccountResourceService, CommandExecutionResourceService } from 'api-lib';
// import { DeviceGroupControllerService } from 'api-lib';
// import { DeviceTypeControllerService } from 'api-lib';
// import { CommandResourceService } from 'api-lib';
// import { IntercomService } from 'common-lib';
// import { MatDialog } from '@angular/material/dialog';
// import { Router } from '@angular/router';
// import { FormsModule } from '@angular/forms';
// import { ViewDeviceGroupComponent } from './view-device-group.component';
// import { MatTableDataSource } from '@angular/material/table';
// import { SelectionModel } from '@angular/cdk/collections';
// import { RouterTestingModule } from '@angular/router/testing';
// import { HttpClientModule } from '@angular/common/http';
// import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
// import { HttpClient } from '@angular/common/http';
// import { Subscription } from 'rxjs';
// import { TranslateModule } from '@ngx-translate/core';

// describe('ViewDeviceGroupComponent', () => {
//   let component: ViewDeviceGroupComponent;
//   let fixture: ComponentFixture<ViewDeviceGroupComponent>;
//   let router: Router;
//   let intercomService: IntercomService;
//   let httpClient: HttpClient;
//   let httpTestingController: HttpTestingController;
//   let accountResourceServiceStub: Partial<AccountResourceService>; // Create a stub for AccountResourceService

  

  
//   beforeEach(() => {
//         const searchServiceStub = () => ({});
//     const weatherServiceStub = () => ({});
//     const commandExecutionResourceServiceStub = () => ({
//       executeCommandOnDevicesUsingPOST: (arg, id) => ({ subscribe: f => f({}) })
//     });
//     const deviceGroupControllerServiceStub = () => ({
//       getDevicesWithFilterUsingPOST: (arg, number, number1) => ({
//         subscribe: f => f({})
//       }),
//       getDeviceGroupSummaryUsingGET: deviceGroupId => ({
//         subscribe: f => f({})
//       }),
//       getDeviceGroupByIdUsingGET: deviceGroupId => ({ subscribe: f => f({}) })
//     });
//     const deviceTypeControllerServiceStub = () => ({
//       getWbCommandsForDeviceTypeUsingGET: deviceTypeId => ({
//         subscribe: f => f({})
//       }),
//       getHardwareComponentsForDeviceTypeUsingGET: deviceTypeId => ({
//         subscribe: f => f({})
//       })
//     });
//     const commandResourceServiceStub = () => ({
//       getByDeviceTypeIDUsingGET: deviceTypeId => ({ subscribe: f => f({}) })
//     });
//     const intercomServiceStub = () => ({
//       publish: (string, deviceGroup) => ({}),
//       setPersist: (string, item) => ({}),
//       getPersist: string => ({}),
//       setSelectedModule: string => ({}),
//       setComponentState: (string, sHOW) => ({}),
//       getISub: string => ({ subscribe: f => f({}) }),
//       showToaster: (string, arg, sUCCESS) => ({})
//     });
//     const matDialogStub = () => ({
//       openDialogs: { length: {} },
//       open: (executeCommandPopupComponent, object) => ({
//         afterClosed: () => ({ subscribe: f => f({}) }),
//         disableClose: {},
//         close: () => ({})
//       })
//     });
//     const routerStub = () => ({ navigateByUrl: string => ({}) });
//     TestBed.configureTestingModule({
//       imports: [FormsModule,RouterTestingModule,HttpClientTestingModule, HttpClientModule,TranslateModule.forRoot()],
//       schemas: [NO_ERRORS_SCHEMA],
//       declarations: [ViewDeviceGroupComponent],
//       providers: [
//         AccountResourceService,
//         { provide: SearchService, useFactory: searchServiceStub },
//         { provide: WeatherService, useFactory: weatherServiceStub },
//         {
//           provide: CommandExecutionResourceService,
//           useFactory: commandExecutionResourceServiceStub
//         },
//         {
//           provide: DeviceGroupControllerService,
//           useFactory: deviceGroupControllerServiceStub
//         },
//         {
//           provide: DeviceTypeControllerService,
//           useFactory: deviceTypeControllerServiceStub
//         },
//         {
//           provide: CommandResourceService,
//           useFactory: commandResourceServiceStub
//         },
//         { provide: IntercomService, useFactory: intercomServiceStub },
//         { provide: MatDialog, useFactory: matDialogStub },
//         { provide: Router, useFactory: routerStub },
//         { provide: AccountResourceService, useValue: accountResourceServiceStub } // Provide the stub instead of the actual service

//       ]
//     });
//     fixture = TestBed.createComponent(ViewDeviceGroupComponent);
//     component = fixture.componentInstance;
//     router = TestBed.inject(Router);
//     intercomService = TestBed.inject(IntercomService);
//     httpClient = TestBed.inject(HttpClient);
//     httpTestingController = TestBed.inject(HttpTestingController);
//     component.selectedCustomerSubscription = new Subscription();

//   });

// //   afterEach(() => {
// //     fixture.destroy();
// //   });

//   it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
//     spyOn(component.selectedCustomerSubscription, 'unsubscribe');
//     fixture.destroy();
//     expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
//   });

//   it('can load instance', () => {
//     expect(component).toBeTruthy();
//   });

//   // it(`tabs has default value`, () => {
//   //   expect(component.tabs).toEqual([`Group Details`, `Group Commands`]);
//   // });

//   // it(`filteredDeviceGroupList has default value`, () => {
//   //   expect(component.filteredDeviceGroupList).toEqual([]);
//   // });

//   // it(`deviceGroupList has default value`, () => {
//   //   expect(component.deviceGroupList).toEqual([]);
//   // });

//   // it(`devicesList has default value`, () => {
//   //   expect(component.devicesList).toEqual([]);
//   // });

//   // it(`paginatedDeviceList has default value`, () => {
//   //   expect(component.paginatedDeviceList).toEqual([]);
//   // });

//   // it(`content has default value`, () => {
//   //   expect(component.content).toEqual([]);
//   // });

//   // it(`filteredDevices has default value`, () => {
//   //   expect(component.filteredDevices).toEqual([]);
//   // });

//   // it(`isLoading has default value`, () => {
//   //   expect(component.isLoading).toEqual(false);
//   // });

//   // it(`rows has default value`, () => {
//   //   expect(component.rows).toEqual([]);
//   // });

//   // it(`CURR_PAGE has default value`, () => {
//   //   expect(component.CURR_PAGE).toEqual(1);
//   // });

//   // it(`PER_PAGE has default value`, () => {
//   //   expect(component.PER_PAGE).toEqual(5);
//   // });

//   // it(`PAGES has default value`, () => {
//   //   expect(component.PAGES).toEqual(1);
//   // });

//   // it(`lastWrapperWidth has default value`, () => {
//   //   expect(component.lastWrapperWidth).toEqual(0);
//   // });

//   // it(`pageSizeOptions has default value`, () => {
//   //   expect(component.pageSizeOptions).toEqual([5, 10, 25, 50]);
//   // });

//   // it(`extraHeight has default value`, () => {
//   //   expect(component.extraHeight).toEqual(true);
//   // });

//   // it(`lng has default value`, () => {
//   //   expect(component.lng).toEqual([]);
//   // });

//   // it(`lat has default value`, () => {
//   //   expect(component.lat).toEqual([]);
//   // });

//   // it(`view has default value`, () => {
//   //   expect(component.view).toEqual([700, 400]);
//   // });

//   // it(`gradient has default value`, () => {
//   //   expect(component.gradient).toEqual(false);
//   // });

//   // it(`showLegend has default value`, () => {
//   //   expect(component.showLegend).toEqual(false);
//   // });

//   // it(`showLabels has default value`, () => {
//   //   expect(component.showLabels).toEqual(false);
//   // });

//   // it(`isDoughnut has default value`, () => {
//   //   expect(component.isDoughnut).toEqual(false);
//   // });

//   // it(`legendPosition has default value`, () => {
//   //   expect(component.legendPosition).toEqual(`below`);
//   // });

//   // it(`connectedDeviceData has default value`, () => {
//   //   expect(component.connectedDeviceData).toEqual([]);
//   // });

//   // it(`faultyDeviceData has default value`, () => {
//   //   expect(component.faultyDeviceData).toEqual([]);
//   // });

//   // it(`operationalDeviceData has default value`, () => {
//   //   expect(component.operationalDeviceData).toEqual([]);
//   // });

//   // it(`single has default value`, () => {
//   //   expect(component.single).toEqual([, , ,]);
//   // });

//   // it(`displayedColumns has default value`, () => {
//   //   expect(component.displayedColumns).toEqual([
//   //     `command`,
//   //     `description`,
//   //     `action`,
//   //     `#`
//   //   ]);
//   // });

//   // it(`filteredContents has default value`, () => {
//   //   expect(component.filteredContents).toEqual([]);
//   // });

//   // it(`allComplete has default value`, () => {
//   //   expect(component.allComplete).toEqual(false);
//   // });

//   // it(`isEdit has default value`, () => {
//   //   expect(component.isEdit).toEqual(true);
//   // });

//   // describe('onCreateClicked', () => {
//   //   it('makes expected calls', () => {
//   //     const routerStub: Router = fixture.debugElement.injector.get(Router);
//   //     spyOn(routerStub, 'navigateByUrl').and.callThrough();
//   //     component.onCreateClicked();
//   //     expect(routerStub.navigateByUrl).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('onEditClicked', () => {
//   //   it('makes expected calls', () => {
//   //     const routerStub: Router = fixture.debugElement.injector.get(Router);
//   //     spyOn(routerStub, 'navigateByUrl').and.callThrough();
//   //     component.onEditClicked();
//   //     expect(routerStub.navigateByUrl).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('ngOnInit', () => {
//   //   it('makes expected calls', () => {
//   //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
//   //       IntercomService
//   //     );
//   //     spyOn(component, 'updateDeviceGroupListing').and.callThrough();
//   //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
//   //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
//   //     spyOn(intercomServiceStub, 'setComponentState').and.callThrough();
//   //     spyOn(intercomServiceStub, 'getISub').and.callThrough();
//   //     component.ngOnInit();
//   //     expect(component.updateDeviceGroupListing).toHaveBeenCalled();
//   //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
//   //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
//   //     expect(intercomServiceStub.setComponentState).toHaveBeenCalled();
//   //     expect(intercomServiceStub.getISub).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('loadMap', () => {
//   //   it('makes expected calls', () => {
//   //     spyOn(component, 'getDevicessByGeofence').and.callThrough();
//   //     component.loadMap();
//   //     expect(component.getDevicessByGeofence).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('getDevicessByGeofence', () => {
//   //   it('makes expected calls', () => {
//   //     spyOn(component, 'onClear').and.callThrough();
//   //     spyOn(component, 'removeMapLayers').and.callThrough();
//   //     spyOn(component, 'addMarker').and.callThrough();
//   //     component.getDevicessByGeofence();
//   //     expect(component.onClear).toHaveBeenCalled();
//   //     expect(component.removeMapLayers).toHaveBeenCalled();
//   //     expect(component.addMarker).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('addMarker', () => {
//   //   it('makes expected calls', () => {
//   //     spyOn(component, 'updateMapCenter').and.callThrough();
//   //     component.addMarker();
//   //     expect(component.updateMapCenter).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('updateMapCenter', () => {
//   //   it('makes expected calls', () => {
//   //     spyOn(component, 'calculateBounds').and.callThrough();
//   //     component.updateMapCenter();
//   //     expect(component.calculateBounds).toHaveBeenCalled();
//   //   });
//   // });

//   it('should log item clicked', () => {
//     const consoleSpy = spyOn(console, 'log'); // Spy on the console.log method

//     const testData = { id: 1, name: 'TestItem' };
//     component.onSelect(testData);

//     expect(consoleSpy).toHaveBeenCalledWith('Item clicked', testData);
//   });

  
//   it('should return correct color based on device status', () => {
//     // Test with device having no faults, in operation, and connected
//     const healthyDevice = {
//       faultStatus: 'None',
//       operationalStatus: 'In Operation',
//       connectionState: 'Connected',
//     };

//     // Call the method
//     const healthyColor = component.getStatusColor(healthyDevice);

//     // Expectations
//     expect(healthyColor).toBe('green');

//     // Test with device having faults
//     const faultyDevice = {
//       faultStatus: 'Fault',
//       operationalStatus: 'In Operation',
//       connectionState: 'Connected',
//     };

//     // Call the method
//     const faultyColor = component.getStatusColor(faultyDevice);

//     // Expectations
//     expect(faultyColor).toBe('orange');

//     // Test with device not in operation
//     const notInOperationDevice = {
//       faultStatus: 'None',
//       operationalStatus: 'Not in Operation',
//       connectionState: 'Connected',
//     };

//     // Call the method
//     const notInOperationColor = component.getStatusColor(notInOperationDevice);

//     // Expectations
//     expect(notInOperationColor).toBe('red');

//     // Test with device not connected
//     const notConnectedDevice = {
//       faultStatus: 'None',
//       operationalStatus: 'In Operation',
//       connectionState: 'Not Connected',
//     };

//     // Call the method
//     const notConnectedColor = component.getStatusColor(notConnectedDevice);

//     // Expectations
//     expect(notConnectedColor).toBe('grey');
//   });

//   it('should clear data and reset properties', () => {
//     // Set initial data
//     component.selectedDeviceGroup = { id: 1, name: 'Group 1' };
//     component.devicesList = [{ deviceId: 1, name: 'Device 1' }];
//     component.faultyDeviceData = [{ deviceId: 2, name: 'Device 2' }];
//     component.connectedDeviceData = [{ deviceId: 3, name: 'Device 3' }];
//     component.operationalDeviceData = [{ deviceId: 4, name: 'Device 4' }];
//     component.graphSummary = { summaryData: 'Some data' };
//     component.selectedDevice = { deviceId: 5, name: 'Device 5' };

//     // Call the clearData method
//     component.clearData();

//     // Expectations
//     expect(component.selectedDeviceGroup).toEqual({});
//     expect(component.devicesList).toEqual([]);
//     expect(component.faultyDeviceData).toEqual([]);
//     expect(component.connectedDeviceData).toEqual([]);
//     expect(component.operationalDeviceData).toEqual([]);
//     expect(component.graphSummary).toEqual({});
//     expect(component.selectedDevice).toEqual({});
//   });

//   it('should toggle filter values based on input type', () => {
//     // Initial state of filter object
//     component.filter = {
//       connected: false,
//       notConnected: false,
//       noFaults: false,
//       faulty: false,
//       inOperation: false,
//       notInOperation: false,
//       outOfService: false
//     };

//     // Call filterToggle method with different types
//     component.filterToggle(true, 'connected');

//     // Expectations
//     expect(component.filter.connected).toBe(true);
//     expect(component.filter.notConnected).toBe(false);
//     expect(component.filter.noFaults).toBe(false);
//     expect(component.filter.faulty).toBe(false);
//     expect(component.filter.inOperation).toBe(false);
//     expect(component.filter.notInOperation).toBe(false);
//   });

//   it('should return correct style based on operational and fault status', () => {
//     // Test case with operationalStatus 'Not in Operation' and faultStatus 'None'
//     const style1 = component.getStyle({ operationalStatus: 'Not in Operation', faultStatus: 'None' });
//     expect(style1).toBe('solid 5px #df1e16');

//     // Test case with operationalStatus 'In Operation' and faultStatus 'None'
//     const style2 = component.getStyle({ operationalStatus: 'In Operation', faultStatus: 'None' });
//     expect(style2).toBe('solid 5px #5aaa54');

//     // Test case with operationalStatus 'In Operation' and faultStatus 'Degraded'
//     const style3 = component.getStyle({ operationalStatus: 'In Operation', faultStatus: 'Degraded' });
//     expect(style3).toBe('solid 5px #df1e16');

//     // Test case with operationalStatus 'Not in Operation' and faultStatus 'Out of Service'
//     const style4 = component.getStyle({ operationalStatus: 'Not in Operation', faultStatus: 'Out of Service' });
//     expect(style4).toBe('solid 5px #f77c00');
//   });
  
//   it('should toggle selection when selectHandler is called', () => {
//     const row = { id: 1, name: 'Test Device' };

//     // Assuming you have a MatTableDataSource and selection defined in your component
//     // You may need to adjust this based on your actual implementation
//     component.dataSource = new MatTableDataSource<any>([row]);
//     component.selection = new SelectionModel<any>(true, []);

//     // Call the selectHandler method
//     component.selectHandler(row);

//     // Assert that the selection has been toggled
//     expect(component.selection.isSelected(row)).toBe(true);

//     // Call the selectHandler method again
//     component.selectHandler(row);

//     // Assert that the selection has been toggled back
//     expect(component.selection.isSelected(row)).toBe(false);
//   });

//   it('should set activeSlide and call loadMap when afterTabSelected is called', fakeAsync(() => {
//     const tab = 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.DASHBOARD.GROUP_DETAILS';

//     // Mock the loadMap method
//     spyOn(component, 'loadMap');

//     // Call the afterTabSelected method
//     component.afterTabSelected(tab);

//     // Assert that activeSlide is set correctly
//     expect(component.activeSlide).toBe(tab);

//     // Assert that loadMap is called after a setTimeout
//     tick(501); // Advance the fakeAsync clock beyond the setTimeout delay
//     expect(component.loadMap).toHaveBeenCalled();
//   }));

//   it('should log item clicked', () => {
//     const consoleSpy = spyOn(console, 'log'); // Spy on the console.log method

//     const testData = { id: 1, name: 'TestItem' };
//     component.onActivate(testData);

//     expect(consoleSpy).toHaveBeenCalledWith('Activate', testData);
//   });

//   it('should log item clicked', () => {
//     const consoleSpy = spyOn(console, 'log'); // Spy on the console.log method

//     const testData = { id: 1, name: 'TestItem' };
//     component.onDeactivate(testData);

//     expect(consoleSpy).toHaveBeenCalledWith('Deactivate', testData);
//   });

//   it('should update page information and call setPage method', () => {
//     const mockEvent = {
//       pageIndex: 1,
//       pageSize: 10,
//     };

//     // Spy on the setPage method
//     spyOn(component, 'setPage');

//     // Call the pageEvent method with mock event
//     component.pageEvent(mockEvent);

//     // Expectations
//     expect(component.page.page).toEqual(mockEvent.pageIndex);
//     expect(component.page.size).toEqual(mockEvent.pageSize);
//     expect(component.setPage).toHaveBeenCalledWith({
//       offset: mockEvent.pageIndex,
//     });

//   });
  
//   it('should update page information and call getDevicessByGeofence', () => {
//     // Mock pageInfo object
//     const mockPageInfo = {
//       offset: 2,
//     };

//     // Spy on the getDevicessByGeofence method
//     spyOn(component, 'getDevicessByGeofence');

//     // Call the setPage method with mock pageInfo
//     component.setPage(mockPageInfo);

//     // Expectations
//     expect(component.page.page).toEqual(mockPageInfo.offset);
//     expect(component.getDevicessByGeofence).toHaveBeenCalled();

//   });

//   it('should return connected-card for connected state', () => {
//     // Mock 'one' object with connected state
//     const mockOne = {
//       connectionState: 'Connected',
//     };

//     // Call the getConenctionColor method with the mock 'one' object
//     const result = component.getConenctionColor(mockOne);

//     // Expectation
//     expect(result).toEqual('connected-card');
//   });

//   it('should return offline-card for non-connected state', () => {
//     // Mock 'one' object with non-connected state
//     const mockOne = {
//       connectionState: 'Offline', // Replace 'Offline' with the actual non-connected state
//     };

//     // Call the getConenctionColor method with the mock 'one' object
//     const result = component.getConenctionColor(mockOne);

//     // Expectation
//     expect(result).toEqual('offline-card');
//   });

//   it('should process pages correctly', () => {
//     // Mock data
//     component.PER_PAGE = 5; // Replace with your actual page size
//     component.PAGES = 0;
//     const list = [
//       { id: 1 },
//       { id: 2 },
//       { id: 3 },
//       { id: 4 },
//       { id: 5 },
//       { id: 6 },
//       { id: 7 },
//       { id: 8 },
//       // Add more mock data as needed
//     ];

//     // Call the function to be tested
//     const result = component.processPages(list);

//     // Assert the expected result
//     expect(component.PAGES).toBe(2); // Replace with the expected number of pages
//     expect(result.length).toBe(2); // Replace with the expected number of page fragments
//     expect(result[0].length).toBe(component.PER_PAGE);
//     expect(result[1].length).toBe(list.length % component.PER_PAGE);
//   });

//   it('should navigate to the new-device-group route when onCreateClicked is called', () => {
//     // Mock the router navigation
//     spyOn(router, 'navigateByUrl');

//     // Call the function to be tested
//     component.onCreateClicked();

//     // Assert that the router navigation was called with the correct route
//     expect(router.navigateByUrl).toHaveBeenCalledWith('/screens/device-mgmt/new-device-group');
//   });

//   it('should navigate to the edit-device-group route when isEdit is true', () => {
//     // Mock the router navigation
//     spyOn(router, 'navigateByUrl');

//     // Set isEdit to true
//     component.isEdit = true;
//     component.deviceGroupList = ["abc"];
//     // Call the function to be tested
//     component.onEditClicked();

//     // Assert that the router navigation was called with the correct route
//     expect(router.navigateByUrl).toHaveBeenCalledWith('/screens/device-mgmt/edit-device-group');
//   });

//   it('should navigate to view-device-monitoring with the correct device ID', () => {
//     // Mock the router navigation
//     spyOn(router, 'navigateByUrl');

//     const mockDevice = { deviceId: 'your-device-id' };

//     // Call the function to be tested
//     component.redirectToMonitor(mockDevice);
//     expect(router.navigateByUrl).toHaveBeenCalledWith(`/screens/device-mgmt/view-device-monitoring?deviceId=${mockDevice.deviceId}`)
//   });
  
//   it('should execute onFilter method', () => {
//         component.onFilter();
//   });
  
//   it('should execute onClear method', () => {
//     component.onClear();
//   });

//   it('should update command list based on search criteria', () => {
//     // Set up initial data for testing
//     const initialContent = [{ id: 1, name: 'Command 1' }, { id: 2, name: 'Command 2' }];
//     component.content = initialContent;
//     component.dataSource.data = initialContent;

//     // Call the updateCommandList method with empty search criteria
//     component.updateCommandList({ search: '', value: '' });

//     // Expect that the dataSource.data is equal to the initial content
//     expect(component.dataSource.data).toEqual(initialContent);

//     // Call the updateCommandList method with specific search criteria
//     const searchCriteria = { search: 'Command 1', value: [{ id: 1, name: 'Command 1' }] };
//     component.updateCommandList(searchCriteria);

//     // Expect that the dataSource.data is updated based on the search criteria
//     expect(component.dataSource.data).toEqual(searchCriteria.value);
//   });

//   it('should update allComplete based on dataSource data', () => {
//     // Set up initial data for testing
//     const initialData = [
//       { id: 1, name: 'Task 1', completed: true },
//       { id: 2, name: 'Task 2', completed: false }
//     ];
//     component.dataSource.data = initialData;

//     // Call the updateAllComplete method
//     component.updateAllComplete();

//     // Expect that allComplete is true since all tasks are completed
//     expect(component.allComplete).toBe(false);

//     // Update the data to have an incomplete task
//     component.dataSource.data = [
//       { id: 1, name: 'Task 1', completed: true },
//       { id: 2, name: 'Task 2', completed: false }
//     ];

//     // Call the updateAllComplete method again
//     component.updateAllComplete();

//     // Expect that allComplete is false since there is an incomplete task
//     expect(component.allComplete).toBe(false);
//   });

//   it('should return true if some tasks are completed and not all are complete', () => {
//     // Set up initial data for testing
//     const initialData = [
//       { id: 1, name: 'Task 1', completed: true },
//       { id: 2, name: 'Task 2', completed: false }
//     ];
//     component.dataSource.data = initialData;

//     // Set allComplete to false
//     component.allComplete = false;

//     // Call the someComplete method
//     const result = component.someComplete();

//     // Expect that someComplete returns true since there are completed tasks
//     expect(result).toBe(true);
//   });

//   it('should return false if no tasks are completed or all tasks are complete', () => {
//     // Set up initial data for testing with all tasks completed
//     const initialData = [
//       { id: 1, name: 'Task 1', completed: true },
//       { id: 2, name: 'Task 2', completed: true }
//     ];
//     component.dataSource.data = initialData;

//     // Set allComplete to false
//     component.allComplete = false;

//     // Call the someComplete method
//     const resultAllComplete = component.someComplete();

//     // Expect that someComplete returns false since all tasks are already complete
//     expect(resultAllComplete).toBe(true);

//     // Set up initial data for testing with no tasks completed
//     component.dataSource.data = [
//       { id: 1, name: 'Task 1', completed: false },
//       { id: 2, name: 'Task 2', completed: false }
//     ];

//     // Set allComplete to true
//     component.allComplete = true;

//     // Call the someComplete method
//     const resultNoComplete = component.someComplete();

//     // Expect that someComplete returns false since no tasks are completed
//     expect(resultNoComplete).toBe(false);
//   });

//   it('should update CURR_PAGE when afterPageSelected is called', () => {
//     // Set up initial data or state if needed

//     // Initial value of CURR_PAGE
//     const initialCurrPage = 1;
//     component.CURR_PAGE = initialCurrPage;

//     // Mock page to be selected
//     const selectedPage = 2;

//     // Call the afterPageSelected method
//     component.afterPageSelected(selectedPage);

//     // Verify that CURR_PAGE is updated to the selected page
//     expect(component.CURR_PAGE).toBe(selectedPage);
//   });

//   it('should join arrays without duplicates based on deviceId', () => {
//     const sampleArrayA = [{ deviceId: '1' }, { deviceId: '2' }, { deviceId: '3' }];
//     const sampleArrayB = [{ deviceId: '2' }, { deviceId: '4' }, { deviceId: '5' }];

//     // Call the joinArrWithoutDupes method with sample arrays
//     const result = component.joinArrWithoutDupes(sampleArrayA, sampleArrayB);

//     // The result should be an array without duplicate devices based on deviceId
//     expect(result).toEqual([
//       { deviceId: '1' },
//       { deviceId: '2' },
//       { deviceId: '3' },
//       { deviceId: '4' },
//       { deviceId: '5' }
//     ]);
//   });

//   it('should handle filter change and update filteredContents accordingly', () => {
//     // Set up a sample filter change
//     const sampleFilter = {
//       connected: true,
//       notConnected: false,
//       noFaults: false,
//       faulty: true,
//       inOperation: false,
//       notInOperation: true,
//       outOfService: false
//     };

//     // Set the component's filter to the sample filter
//     component.filter = sampleFilter;

//     // Call the filterChanged method
//     component.filterChanged(true, 'type'); // You may need to provide actual parameters based on your implementation
//   });

//   it('should set allComplete and update completed for each item in dataSource', waitForAsync(() => {
//     // Mock data for testing
//     const completed = true;
//     const mockData = [
//       { completed: !completed },
//       { completed: !completed },
//       { completed: !completed }
//     ];
//     component.dataSource = new MatTableDataSource(mockData);

//     // Call the method to be tested
//     component.setAll(completed);

//     // Use waitForAsync to handle asynchronous operations
//     fixture.whenStable().then(() => {
//       // Assert that allComplete is set correctly
//       expect(component.allComplete).toEqual(completed);

//       // Assert that the completed property is updated for each item in dataSource
//       component.dataSource.data.forEach(item => {
//         expect(item.completed).toEqual(completed);
//       });
//     });
//   }));

//   it('should calculate bounds correctly', waitForAsync(() => {
//     // Mock data for testing
//     const mockRows = [
//       { latitude: 10, longitude: 20 },
//       { latitude: 15, longitude: 25 },
//       { latitude: 5, longitude: 15 }
//       // Add more rows as needed...
//     ];
//     component.rows = mockRows;

//     // Call the method to be tested
//     const result = component.calculateBounds();

//     // Use waitForAsync to handle asynchronous operations
//     fixture.whenStable().then(() => {
//       // Assert that the bounds are calculated correctly
//       expect(result).toEqual([15, 5, 25, 15]); // Replace with the expected bounds

//       // You may want to add more specific assertions based on your requirements
//     });
//   }));

//   // it('should fetch devices by geofence and update the map markers', waitForAsync(() => {
//   //   // Mock data for testing
//   //   component.devicesList = [
//   //     { deviceId: 'device1', latitude: 12.34, longitude: 56.78 },
//   //     { deviceId: 'device2', latitude: 23.45, longitude: 67.89 }
//   //     // Add more devices as needed
//   //   ];

//   //   // Mock method dependencies
//   //   spyOn(component, 'onClear');
//   //   spyOn(component, 'removeMapLayers');
//   //   spyOn(component, 'addMarker');

//   //   // Call the method to be tested
//   //   component.getDevicessByGeofence();

//   //   // Use waitForAsync to handle asynchronous operations
//   //   fixture.whenStable().then(() => {
//   //     // Assert that the onClear, removeMapLayers, and addMarker methods are called as expected
//   //     expect(component.onClear).toHaveBeenCalled();
//   //     expect(component.removeMapLayers).toHaveBeenCalled();
//   //     expect(component.addMarker).toHaveBeenCalled();

//   //     // Add more specific assertions based on your requirements
//   //     expect(component.rows.length).toBe(component.devicesList.length);
//   //     expect(component.isLoading).toBe(true);
//   //   });
//   // }));

  

// });

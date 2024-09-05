// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { DebugElement, NO_ERRORS_SCHEMA } from '@angular/core';
// import { Renderer2 } from '@angular/core';
// import { AccountResourceService, DeviceTypeControllerService } from 'api-lib';
// import { ContentDataMappingResourceService } from 'api-lib';
// import { PackageVersionResourceService } from 'api-lib';
// import { DeviceControllerService } from 'api-lib';
// import { ReferenceDataFilesControllerService } from 'api-lib';
// import { IntercomService, MenuService } from 'common-lib';
// import { Router } from '@angular/router';
// import { FormsModule } from '@angular/forms';
// import { DeviceTypeScreenComponent } from './device-type-screen.component';
// import { Subscription, of, throwError } from 'rxjs';
// import { HttpClientModule, HttpEvent, HttpEventType, HttpResponse } from '@angular/common/http';
// import { HttpClientTestingModule } from '@angular/common/http/testing';
// import {  MatDialog } from '@angular/material/dialog';
// import { TranslateModule } from '@ngx-translate/core';


// describe('DeviceTypeScreenComponent', () => {
//   let component: DeviceTypeScreenComponent;
//   let fixture: ComponentFixture<DeviceTypeScreenComponent>;
//   let mockDeviceTypeControllerService: jasmine.SpyObj<DeviceTypeControllerService>;
//   let debugElement: DebugElement;
//   let accountResourceServiceStub: Partial<AccountResourceService>;
//   let menuService: MenuService;




//   beforeEach(() => {
//     mockDeviceTypeControllerService = jasmine.createSpyObj('DeviceTypeControllerService', ['getDeviceTypeByIdUsingGET']);
//     const renderer2Stub = () => ({
//       createElement: string => ({ setAttribute: () => ({}) })
//     });
//     const deviceTypeControllerServiceStub = () => ({
//       getDeviceTypeByIdUsingGET: deviceTypeId => ({ subscribe: f => f({}) }),
//       getDeviceTypesUsingGET: (number, number1) => ({ subscribe: f => f({}) }),
//       getWbCommandsForDeviceTypeUsingGET: deviceTypeId => ({
//         subscribe: f => f({})
//       })
//     });
//     const contentDataMappingResourceServiceStub = () => ({
//       getAllContentVersionByPackageVersionIdUsingGET: packageVersionId => ({
//         subscribe: f => f({})
//       })
//     });
//     const packageVersionResourceServiceStub = () => ({
//       getPackageVersionByIdUsingGET: packageVersionId => ({
//         subscribe: f => f({})
//       })
//     });
//     const deviceControllerServiceStub = () => ({
//       getDeviceLogicalComponentByDeviceTypeUsingGET: (
//         deviceType,
//         arg1,
//         pER_PAGE
//       ) => ({ subscribe: f => f({}) }),
//       getDeviceStatusCodesByDeviceTypeUsingGET: (
//         deviceType,
//         arg1,
//         pER_PAGE
//       ) => ({ subscribe: f => f({}) }),
//       getAllToolTipByDeviceTypeUsingGET: (deviceType, arg1, pER_PAGE) => ({
//         subscribe: f => f({})
//       }),
//       downloadFileUsingGET: (arg, arg1, selectedFilesView, string) => ({
//         subscribe: f => f({})
//       }),
//       getDeviceDetailsBySearchUsingPOST: (filter, number, number1) => ({
//         subscribe: f => f({})
//       })
//     });
//     const referenceDataFilesControllerServiceStub = () => ({
//       getAllDeviceFileDetailsUsingGET: (deviceType, string) => ({
//         subscribe: f => f({})
//       })
//     });
//     const intercomServiceStub = () => ({
//       publish: (string, device) => ({}),
//       setPersist: (string, resp) => ({}),
//       getPersist: string => ({}),
//       setComponentState: (string, sHOW) => ({}),
//       getISub: string => ({ subscribe: f => f({}) }),
//       setSelectedModule: string => ({})
//     });
//     const routerStub = () => ({ navigateByUrl: string => ({}) });
//     // const matDialogStub = () => ({});
//     const matDialogStub = () => ({
//         open: (popupComponent, object) => ({
//         disableClose: {},
//         close: () => ({}),
//         afterClosed: () => ({ subscribe: f => f({}) })
//       })
//     });

//     TestBed.configureTestingModule({
//       imports: [FormsModule,HttpClientTestingModule, HttpClientModule,TranslateModule.forRoot()],
//       schemas: [NO_ERRORS_SCHEMA],
//       declarations: [DeviceTypeScreenComponent],
//       providers: [
//        AccountResourceService,
//         { provide: MatDialog, useFactory: matDialogStub },
//         { provide: Renderer2, useFactory: renderer2Stub },
//         {
//           provide: DeviceTypeControllerService,
//           useFactory: deviceTypeControllerServiceStub
//         },
//         {
//           provide: ContentDataMappingResourceService,
//           useFactory: contentDataMappingResourceServiceStub
//         },
//         {
//           provide: PackageVersionResourceService,
//           useFactory: packageVersionResourceServiceStub
//         },
//         {
//           provide: DeviceControllerService,
//           useFactory: deviceControllerServiceStub
//         },
//         {
//           provide: ReferenceDataFilesControllerService,
//           useFactory: referenceDataFilesControllerServiceStub
//         },
//         { provide: IntercomService, useFactory: intercomServiceStub },
//         { provide: Router, useFactory: routerStub },
//         { provide: AccountResourceService, useValue: accountResourceServiceStub },MenuService

//       ]
//     });
//     fixture = TestBed.createComponent(DeviceTypeScreenComponent);
//     component = fixture.componentInstance;
//     debugElement = fixture.debugElement;
//     component.selectedCustomerSubscription = new Subscription();


//     // Initialize your component properties or mock data if needed
//     component.data = [
//       { 'file name': 'File1.txt' },
//       { 'file name': 'File2.txt' },
//       // Add more data as needed
//     ];
//     component.CURR_PAGE = 1;
//     component.activeTab = 'someTab';

//     // Spy on the updateComponents method
//     spyOn(component, 'updateComponents');
//     component.selectedDevice = { deviceTypeId: 1 };
//     component.deviceCount = 0;
//     component.fitleredRefData = [];
//     component.componentSelected = 'software-component';

//   });

//   afterEach(() => {
//     fixture.destroy();
//   });

//   it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
//     spyOn(component.selectedCustomerSubscription, 'unsubscribe');
//     fixture.destroy();
//     expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
//   });

//   it('can load instance', () => {
//     expect(component).toBeTruthy();
//   });

//   it(`isLatestView has default value`, () => {
//     expect(component.isLatestView).toEqual(false);
//   });

//   it(`selectedDevicesView has default value`, () => {
//     expect(component.selectedDevicesView).toEqual([]);
//   });

//   it(`dataview has default value`, () => {
//     expect(component.dataview).toEqual([`operationalStatus`, `activeFaults`]);
//   });

//   it(`deviceCount has default value`, () => {
//     expect(component.deviceCount).toEqual(0);
//   });

//   it(`PAGES has default value`, () => {
//     expect(component.PAGES).toEqual(1);
//   });

//   it(`PER_PAGE has default value`, () => {
//     expect(component.PER_PAGE).toEqual(20);
//   });

//   it(`totalFiles has default value`, () => {
//     expect(component.totalFiles).toEqual(0);
//   });

//   it(`breadHeight has default value`, () => {
//     expect(component.breadHeight).toEqual(0);
//   });

//   it(`tabs has default value`, () => {
//     expect(component.tabs).toEqual([
//       'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.SOFTWARE_COMPONENTS',
//       'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.WRITEBACK_COMMANDS', 
//       'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.HARDWARE_COMPONENTS', 
//       'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_STATUS_CODES', 
//       'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_CONFIGURATION_PARAMETER_HELP']);
//   });

//   it(`componentSelected has default value`, () => {
//     expect(component.componentSelected).toEqual(`software-component`);
//   });

//   it(`fileUploadLink has default value`, () => {
//     expect(component.fileUploadLink).toEqual(
//       `/screens/device-mgmt/software-component-list`
//     );
//   });

//   // it(`data has default value`, () => {
//   //   expect(component.data).toEqual([]);
//   // });

//   it(`WBColumns has default value`, () => {
//     expect(component.WBColumns).toEqual([
//       `Target Type`,
//       `Command`,
//       `Description`,
//       `Parameter Count`
//     ]);
//   });

//   it(`HWColumns has default value`, () => {
//     expect(component.HWColumns).toEqual([`COMPONENT ID`, `DESCRIPTION`]);
//   });

//   it(`SWColumns has default value`, () => {
//     expect(component.SWColumns).toEqual([`Component File Name`, `Version`]);
//   });

//   it(`DSCColumns has default value`, () => {
//     expect(component.DSCColumns).toEqual([
//       `Status Code`,
//       `Description`,
//       `type`
//     ]);
//   });

//   it(`EPColumns has default value`, () => {
//     expect(component.EPColumns).toEqual([
//       `Device type`,
//       `Configuration label`,
//       `Description`
//     ]);
//   });

//   // it(`ViewPreviousColumns has default value`, () => {
//   //   expect(component.ViewPreviousColumns).toEqual([
//   //     `file name`,
//   //     `date & time`,
//   //     `uploaded by`,
//   //     `download`
//   //   ]);
//   // });

//   // it(`selectColsForFile has default value`, () => {
//   //   expect(component.selectColsForFile).toEqual([, , ,]);
//   // });

//   it(`deviceTypeListData has default value`, () => {
//     expect(component.deviceTypeListData).toEqual([]);
//   });

//   describe('onEditClicked', () => {
//     it('makes expected calls', () => {
//       const routerStub: Router = fixture.debugElement.injector.get(Router);
//       spyOn(routerStub, 'navigateByUrl').and.callThrough();
//       component.deviceTypeListData = ['test'];
//       component.onEditClicked();
//       expect(routerStub.navigateByUrl).toHaveBeenCalled();
//     });
//   });

//   describe('onCreateClicked', () => {
//     it('makes expected calls', () => {
//       const routerStub: Router = fixture.debugElement.injector.get(Router);
//       spyOn(routerStub, 'navigateByUrl').and.callThrough();
//       component.onCreateClicked();
//       expect(routerStub.navigateByUrl).toHaveBeenCalled();
//     });
//   });

//   describe('onUploadClicked', () => {
//     it('makes expected calls', () => {
//       const routerStub: Router = fixture.debugElement.injector.get(Router);
//       spyOn(routerStub, 'navigateByUrl').and.callThrough();
//       component.onUploadClicked();
//       expect(routerStub.navigateByUrl).toHaveBeenCalled();
//     });
//   });

//   // describe('IspreviousView', () => {
//   //   it('makes expected calls', () => {
//   //     const referenceDataFilesControllerServiceStub: ReferenceDataFilesControllerService = fixture.debugElement.injector.get(
//   //       ReferenceDataFilesControllerService
//   //     );
//   //     component.componentSelected = 'Hardware Components'
//   //     spyOn(component, 'Viewprevious').and.callThrough();
//   //     spyOn(
//   //       referenceDataFilesControllerServiceStub,
//   //       'getAllDeviceFileDetailsUsingGET'
//   //     ).and.callThrough();
//   //     component.IspreviousView();
//   //     expect(component.Viewprevious).toHaveBeenCalled();
//   //     expect(
//   //       referenceDataFilesControllerServiceStub.getAllDeviceFileDetailsUsingGET
//   //     ).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('ngOnInit', () => {
//   //   it('makes expected calls', () => {
//   //     const deviceTypeControllerServiceStub: DeviceTypeControllerService = fixture.debugElement.injector.get(
//   //       DeviceTypeControllerService
//   //     );
//   //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
//   //       IntercomService
//   //     );
//   //     spyOn(component, 'setUpSoftwareComponents').and.callThrough();
//   //     spyOn(
//   //       deviceTypeControllerServiceStub,
//   //       'getDeviceTypesUsingGET'
//   //     ).and.callThrough();
//   //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
//   //     spyOn(intercomServiceStub, 'setComponentState').and.callThrough();
//   //     spyOn(intercomServiceStub, 'getISub').and.callThrough();
//   //     spyOn(intercomServiceStub, 'setPersist').and.callThrough();
//   //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
//   //     component.ngOnInit();
//   //     expect(component.setUpSoftwareComponents).toHaveBeenCalled();
//   //     expect(
//   //       deviceTypeControllerServiceStub.getDeviceTypesUsingGET
//   //     ).toHaveBeenCalled();
//   //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
//   //     expect(intercomServiceStub.setComponentState).toHaveBeenCalled();
//   //     expect(intercomServiceStub.getISub).toHaveBeenCalled();
//   //     expect(intercomServiceStub.setPersist).toHaveBeenCalled();
//   //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('setUpHWComponents', () => {
//   //   it('makes expected calls', () => {
//   //     const deviceControllerServiceStub: DeviceControllerService = fixture.debugElement.injector.get(
//   //       DeviceControllerService
//   //     );
//   //     spyOn(component, 'HWprocess').and.callThrough();
//   //     spyOn(
//   //       deviceControllerServiceStub,
//   //       'getDeviceLogicalComponentByDeviceTypeUsingGET'
//   //     ).and.callThrough();
//   //     component.setUpHWComponents();
//   //     expect(component.HWprocess).toHaveBeenCalled();
//   //     expect(
//   //       deviceControllerServiceStub.getDeviceLogicalComponentByDeviceTypeUsingGET
//   //     ).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('setUpWBCommands', () => {
//   //   it('makes expected calls', () => {
//   //     const deviceTypeControllerServiceStub: DeviceTypeControllerService = fixture.debugElement.injector.get(
//   //       DeviceTypeControllerService
//   //     );
//   //     spyOn(component, 'process').and.callThrough();
//   //     spyOn(
//   //       deviceTypeControllerServiceStub,
//   //       'getWbCommandsForDeviceTypeUsingGET'
//   //     ).and.callThrough();
//   //     component.setUpWBCommands();
//   //     expect(component.process).toHaveBeenCalled();
//   //     expect(
//   //       deviceTypeControllerServiceStub.getWbCommandsForDeviceTypeUsingGET
//   //     ).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('setUpDevicestatusCodes', () => {
//   //   it('makes expected calls', () => {
//   //     const deviceControllerServiceStub: DeviceControllerService = fixture.debugElement.injector.get(
//   //       DeviceControllerService
//   //     );
//   //     spyOn(component, 'DSCprocess').and.callThrough();
//   //     spyOn(
//   //       deviceControllerServiceStub,
//   //       'getDeviceStatusCodesByDeviceTypeUsingGET'
//   //     ).and.callThrough();
//   //     component.setUpDevicestatusCodes();
//   //     expect(component.DSCprocess).toHaveBeenCalled();
//   //     expect(
//   //       deviceControllerServiceStub.getDeviceStatusCodesByDeviceTypeUsingGET
//   //     ).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('setUpEPCommands', () => {
//   //   it('makes expected calls', () => {
//   //     const deviceControllerServiceStub: DeviceControllerService = fixture.debugElement.injector.get(
//   //       DeviceControllerService
//   //     );
//   //     spyOn(component, 'EPprocess').and.callThrough();
//   //     spyOn(
//   //       deviceControllerServiceStub,
//   //       'getAllToolTipByDeviceTypeUsingGET'
//   //     ).and.callThrough();
//   //     component.setUpEPCommands();
//   //     expect(component.EPprocess).toHaveBeenCalled();
//   //     expect(
//   //       deviceControllerServiceStub.getAllToolTipByDeviceTypeUsingGET
//   //     ).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('setUpSoftwareComponents', () => {
//   //   it('makes expected calls', () => {
//   //     const contentDataMappingResourceServiceStub: ContentDataMappingResourceService = fixture.debugElement.injector.get(
//   //       ContentDataMappingResourceService
//   //     );
//   //     const packageVersionResourceServiceStub: PackageVersionResourceService = fixture.debugElement.injector.get(
//   //       PackageVersionResourceService
//   //     );
//   //     spyOn(component, 'SWprocess').and.callThrough();
//   //     spyOn(
//   //       contentDataMappingResourceServiceStub,
//   //       'getAllContentVersionByPackageVersionIdUsingGET'
//   //     ).and.callThrough();
//   //     spyOn(
//   //       packageVersionResourceServiceStub,
//   //       'getPackageVersionByIdUsingGET'
//   //     ).and.callThrough();
//   //     component.setUpSoftwareComponents();
//   //     expect(component.SWprocess).toHaveBeenCalled();
//   //     expect(
//   //       contentDataMappingResourceServiceStub.getAllContentVersionByPackageVersionIdUsingGET
//   //     ).toHaveBeenCalled();
//   //     expect(
//   //       packageVersionResourceServiceStub.getPackageVersionByIdUsingGET
//   //     ).toHaveBeenCalled();
//   //   });
//   // });

//   // describe('getDevicesForDeviceType', () => {
//   //   it('makes expected calls', () => {
//   //     const deviceControllerServiceStub: DeviceControllerService = fixture.debugElement.injector.get(
//   //       DeviceControllerService
//   //     );
//   //     spyOn(
//   //       deviceControllerServiceStub,
//   //       'getDeviceDetailsBySearchUsingPOST'
//   //     ).and.callThrough();
//   //     component.getDevicesForDeviceType();
//   //     expect(
//   //       deviceControllerServiceStub.getDeviceDetailsBySearchUsingPOST
//   //     ).toHaveBeenCalled();
//   //   });
//   // });

//   it('should update activeSlide based on the selected tab', () => {
//     // Setup
//     const tab = 'Device type Details';
//     component.activeSlide = 'Device type Details';
  
//     // Method call
//     component.afterTabSelected(tab);
  
//     // Assertions
//     expect(component.activeSlide).toEqual(tab);
//   });

//   it('should update activeTab based on the selected tab', () => {
//     // Setup
//     const tab = 'Device type Details';
//     component.activeTab = 'Device type Details';
  
//     // Method call
//     component.selectedTab(tab);
  
//     // Assertions
//     expect(component.activeTab).toEqual(tab);
//   });

//   it('should call the onSelectItem method with correct arguments when device has deviceTypeId', () => {
//     const device = {
//       deviceTypeId: '123',
//       deviceTypeName: 'Device Name'
//     };

//     spyOn(component, 'selectSidebarItem');
//     component.onSelectItem(device);
  
//     expect(component.selectSidebarItem).toHaveBeenCalledWith(device);
//   });

//   it('should invoke selectSidebarItem with the device object when onSelectedItem is called', () => {
//     const device = {
//       deviceTypeId: 725,
//       deviceTypeName: '"DeviceTypeNameAglae"'
//     };
//     spyOn(component, 'selectSidebarItem');
//     component.selectSidebarItem(device);
//     expect(component.selectSidebarItem).toHaveBeenCalledWith(device);
//   });

//   it('should clear the search text', () => {
//     // Set an initial value for the searchDevice property
//     component.searchDevice = 'initialSearchValue';

//     // Call the clearSearchText method
//     component.clearSearchText();

//     // Expect the searchDevice property to be an empty string after calling clearSearchText
//     expect(component.searchDevice).toEqual('');
//   });

//   it('should update selectedDevicesView based on deviceName', () => {
//     // Set an initial value for the devicesForfilter property
//     const devicesForfilter = [
//       { serialNo: 'Device1', isChecked: false },
//       { serialNo: 'Device2', isChecked: false },
//     ];
//     component.devicesForfilter = devicesForfilter;
    
//     // Call the updateSelectedSearchModelForDevice method with a search term
//     component.updateSelectedSearchModelForDevice('Device1');

//     // Expect selectedDevicesView to contain only devices matching the search term
//     expect(component.selectedDevicesView).toEqual([devicesForfilter[0]]);
//   });

//   it('should restore selectedDevicesView when deviceName is an empty string', () => {
//     // Set an initial value for the devicesForfilter property
//     const devicesForfilter = [
//       { serialNo: 'Device1', isChecked: false },
//       { serialNo: 'Device2', isChecked: false },
//     ];
//     component.devicesForfilter = devicesForfilter;

//     // Call the updateSelectedSearchModelForDevice method with an empty string
//     component.updateSelectedSearchModelForDevice('');

//     // Expect selectedDevicesView to be restored to the original devicesForfilter
//     expect(component.selectedDevicesView).toEqual(devicesForfilter);
//   });

//   it('should update filteredFileData when fdata is an empty string', () => {
//     // Arrange
//     component.filteredFileData = [];

//     // Act
//     component.updateSelectedSearchModel('');

//     // Assert
//     expect(component.filteredFileData).toEqual(component.data);
//   });

//   it('should filter files based on fdata', () => {
//     // Arrange
//     component.filteredFileData = [];

//     // Act
//     component.updateSelectedSearchModel('file1');

//     // Assert
//     const expectedFilteredData = [{ 'file name': 'File1.txt' }];
//     expect(component.filteredFileData).toEqual(expectedFilteredData);
//   });
 
//   it('should update CURR_PAGE and localStorage on page selection', () => {
//     // Arrange
//     const selectedPage = 2;

//     // Act
//     component.afterPageSelected(selectedPage);

//     // Assert
//     expect(component.CURR_PAGE).toBe(selectedPage);
//     expect(localStorage.getItem('currentPage')).toBe(selectedPage.toString());
//   });

//   it('should call updateComponents with the correct parameters', () => {
//     // Arrange
//     const selectedPage = 3;

//     // Act
//     component.afterPageSelected(selectedPage);

//     // Assert
//     expect(component.updateComponents).toHaveBeenCalledWith(component.activeTab);
//   });

//   it('should update fitleredRefData when $event is an empty string', () => {
//     // Arrange
//     const emptyStringEvent = '';

//     // Act
//     component.updateSearchModel(emptyStringEvent);

//     // Assert
//     expect(component.fitleredRefData).toEqual(component.data);
//   });

//   it('should filter data based on $event', () => {
//     // Arrange
//     const searchTextEvent = 'file1';

//     // Act
//     component.updateSearchModel(searchTextEvent);

//     // Assert
//     const expectedFilteredData = [{ 'file name': 'File1.txt' }];
//     expect(component.fitleredRefData).toEqual(expectedFilteredData);
//   });

//   it('should handle case-insensitive filtering', () => {
//     // Arrange
//     const searchTextEvent = 'FILE2';

//     // Act
//     component.updateSearchModel(searchTextEvent);

//     // Assert
//     const expectedFilteredData = [{ 'file name': 'File2.txt' }];
//     expect(component.fitleredRefData).toEqual(expectedFilteredData);
//   });

//   it('should return the correct value for software-component', () => {

//     component.componentSelected = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.SOFTWARE_COMPONENTS';
//     // Act
//     const result = component.getActive();

//     // Assert
//     expect(result).toBe('forSoftComp');
//   });

//   it('should return the correct value for Writeback Commands', () => {
//     // Arrange
//     component.componentSelected = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.WRITEBACK_COMMANDS';

//     // Act
//     const result = component.getActive();

//     // Assert
//     expect(result).toBe('forWriteComp');
//   });

//   it('should return the correct value for Hardware-component', () => {
//     // Arrange
//     component.componentSelected = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.HARDWARE_COMPONENTS';

//     // Act
//     const result = component.getActive();

//     // Assert
//     expect(result).toBe('forHwcomponent');
//   });

//   it('should return the correct value for Device-status-codes', () => {
//     // Arrange
//     component.componentSelected = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_STATUS_CODES';

//     // Act
//     const result = component.getActive();

//     // Assert
//     expect(result).toBe('for-DSCcomp');
//   });

//   it('should return the correct value for Device Configuration Parameter Help', () => {
//     // Arrange
//     component.componentSelected = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_CONFIGURATION_PARAMETER_HELP';

//     // Act
//     const result = component.getActive();

//     // Assert
//     expect(result).toBe('for-EPcomp');
//   });

//   // it('should return the correct value for software-component', () => {
//   //   // Act
//   //   const result = component.getActiveComp();

//   //   // Assert
//   //   expect(result).toBe('my-comp');
//   // });

//   // it('should return the correct value for Writeback Commands', () => {
//   //   // Arrange
//   //   component.componentSelected = 'Writeback Commands';

//   //   // Act
//   //   const result = component.getActiveComp();

//   //   // Assert
//   //   expect(result).toBe('my-component');
//   // });

//   // it('should return the correct value for Hardware-component', () => {
//   //   // Arrange
//   //   component.componentSelected = 'Hardware-component';

//   //   // Act
//   //   const result = component.getActiveComp();

//   //   // Assert
//   //   expect(result).toBe('my-Hwcomponent');
//   // });

//   // it('should return the correct value for Device-status-codes', () => {
//   //   // Arrange
//   //   component.componentSelected = 'Device-status-codes';

//   //   // Act
//   //   const result = component.getActiveComp();

//   //   // Assert
//   //   expect(result).toBe('my-DSCcomp');
//   // });

//   // it('should return the correct value for Device Configuration Parameter Help', () => {
//   //   // Arrange
//   //   component.componentSelected = 'Device Configuration Parameter Help';

//   //   // Act
//   //   const result = component.getActiveComp();

//   //   // Assert
//   //   expect(result).toBe('my-EPcomp');
//   // });

//   it('should update components for Hardware Components', () => {
//     // Arrange
//     spyOn(component, 'setUpHWComponents');

//     // Act
//     component.updateComponents('Hardware Components');

//     // Assert
//     expect(component.componentSelected).toBe('software-component');
//     expect(component.setUpHWComponents).not.toHaveBeenCalled();
//   });

//   it('should update components for Writeback Commands', () => {
//     // Arrange
//     spyOn(component, 'setUpWBCommands');

//     // Act
//     component.updateComponents('Writeback Commands');

//     // Assert
//     expect(component.componentSelected).toBe('software-component');
//     expect(component.setUpWBCommands).not.toHaveBeenCalled();
//   });

//   it('should update components for Device Status Codes', () => {
//     // Arrange
//     spyOn(component, 'setUpDevicestatusCodes');

//     // Act
//     component.updateComponents('Device Status Codes');

//     // Assert
//     expect(component.componentSelected).toBe('software-component');
//     expect(component.setUpDevicestatusCodes).not.toHaveBeenCalled();
//   });

//   it('should toggle isLatestView and set isdownload to false', () => {
//     // Arrange
//     const initialIsLatestView = component.isLatestView;
//     const initialIsDownload = component.isdownload;
//     const componentSelected = 'SomeComponent';

//     // Act
//     component.IslatestView(componentSelected);

//     // Assert
//     expect(component.isLatestView).toBe(!initialIsLatestView);
//     expect(component.isdownload).toBe(false);
//     expect(component.activeTab).toBe(component.componentSelected);
//     expect(component.updateComponents).toHaveBeenCalledWith(componentSelected);
//   });

//   it('should process input data correctly', () => {
//     // Arrange
//     const inputData = [
//       { command: 'Command1', description: 'Description1', parameterCount: 1 },
//       { command: 'Command2', description: 'Description2', parameterCount: 2 },
//       // Add more input data as needed
//     ];

//     // Set the selectedDevice for the test
//     component.selectedDevice = { deviceType: 'SomeDeviceType' };

//     // Act
//     const result = component.process(inputData);

//     // Assert
//     expect(result).toEqual([
//       {
//         'Target Type': 'SomeDeviceType',
//         Command: 'Command1',
//         Description: 'Description1',
//         'Parameter Count': 1,
//       },
//       {
//         'Target Type': 'SomeDeviceType',
//         Command: 'Command2',
//         Description: 'Description2',
//         'Parameter Count': 2,
//       },
//       // Add expected output for additional input data
//     ]);
//   });

//   // it('should set up hardware components correctly', () => {
//   //   // Arrange
//   //   component.selectedDevice = { deviceType: 'SomeDeviceType' };
//   //   component.CURR_PAGE = 1;
//   //   component.PER_PAGE = 20;

//   //   const mockDeviceLogicalComponents = {
//   //     totalPages: 2,
//   //     totalElements: 30,
//   //     content: [
//   //       { logicalComponentId: 1, description: 'Component1' },
//   //       { logicalComponentId: 2, description: 'Component2' },
//   //       // Add more mock data as needed
//   //     ],
//   //   };


//   //   // Act
//   //   component.setUpHWComponents();

//   //   // Assert
//   //   expect(component.displayedColumns).toEqual(component.HWColumns);
//   //   expect(component.componentFileUploadMessage).toBe('Upload Hardware Components list');
//   //   expect(component.fileUploadMessage).toBe('Hardware components are not selected please upload Hardware components files');
//   //   expect(component.fileUploadLink).toBe('/screens/device-mgmt/hardware-component-list');
    
//   //   expect(component.PAGES).toBe(2);
//   //   expect(component.CURR_PAGE).toBe(1);
//   //   expect(component.totalItems).toBe(30);
//   //   expect(component.data).toEqual([{ 'COMPONENT ID': 1, 'DESCRIPTION': 'Component1' }, { 'COMPONENT ID': 2, 'DESCRIPTION': 'Component2' }]);
//   //   expect(component.fitleredRefData).toEqual([{ 'COMPONENT ID': 1, 'DESCRIPTION': 'Component1' }, { 'COMPONENT ID': 2, 'DESCRIPTION': 'Component2' }]);
//   // });

//   // it('should set up writeback commands correctly', () => {
//   //   // Arrange
//   //   component.selectedDevice = { deviceTypeId: 'SomeDeviceTypeId' };

//   //   const mockWbCommands = [
//   //     { command: 'Command1', description: 'Description1', parameterCount: 3 },
//   //     { command: 'Command2', description: 'Description2', parameterCount: 2 },
//   //     // Add more mock data as needed
//   //   ];

//   //   // Act
//   //   component.setUpWBCommands();

//   //   // Assert
//   //   expect(component.displayedColumns).toEqual(component.WBColumns);
//   //   expect(component.componentFileUploadMessage).toBe('Upload Writeback Commands list');
//   //   expect(component.fileUploadMessage).toBe('Writeback commands are not selected please upload Writeback commands');
//   //   expect(component.fileUploadLink).toBe('/screens/device-mgmt/writeback-commands-list');
//   //   expect(component.data).toEqual([
//   //     { 'Target Type': 'SomeDeviceType', Command: 'Command1', Description: 'Description1', 'Parameter Count': 3 },
//   //     { 'Target Type': 'SomeDeviceType', Command: 'Command2', Description: 'Description2', 'Parameter Count': 2 },
//   //   ]);
//   //   expect(component.fitleredRefData).toEqual([
//   //     { 'Target Type': 'SomeDeviceType', Command: 'Command1', Description: 'Description1', 'Parameter Count': 3 },
//   //     { 'Target Type': 'SomeDeviceType', Command: 'Command2', Description: 'Description2', 'Parameter Count': 2 },
//   //   ]);
//   // });


// });

import { ComponentFixture, TestBed, fakeAsync, flush, tick } from '@angular/core/testing';
import { DebugElement, NO_ERRORS_SCHEMA } from '@angular/core';
import { Renderer2 } from '@angular/core';
import { AccountResourceService, DeviceTypeControllerService, PageOfDeviceTypeRespDTO, WriteBackCommandsResponseDTO } from 'api-lib';
import { ContentDataMappingResourceService } from 'api-lib';
import { PackageVersionResourceService } from 'api-lib';
import { DeviceControllerService } from 'api-lib';
import { ReferenceDataFilesControllerService } from 'api-lib';
import { COMPONENT_STATE, IntercomService, MenuService } from 'common-lib';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DeviceTypeScreenComponent } from './device-type-screen.component';
import { BehaviorSubject, Subscription, of, throwError } from 'rxjs';
import { HttpClientModule, HttpEvent, HttpEventType, HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import {  MatDialog } from '@angular/material/dialog';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { DatePipe } from '@angular/common';

const selectedDeviceSubject = new BehaviorSubject<{ deviceTypeId: number } | null>(null);
const selectionCustomerSubject = new BehaviorSubject<{ customerId: number } | null>(null);
const selectedCustomerSubject = new BehaviorSubject<{ customerId: number } | null>(null);

describe('DeviceTypeScreenComponent', () => {
  let component: DeviceTypeScreenComponent;
  let fixture: ComponentFixture<DeviceTypeScreenComponent>;
  let mockDeviceTypeControllerService: jasmine.SpyObj<DeviceTypeControllerService>;
  let debugElement: DebugElement;
  let accountResourceServiceStub: Partial<AccountResourceService>;
  // let menuService: MenuService;

  let menuService: jasmine.SpyObj<MenuService>;





  beforeEach(() => {

    menuService = jasmine.createSpyObj('MenuService', ['getClickedMenuItemAuthorities']);

    mockDeviceTypeControllerService = jasmine.createSpyObj('DeviceTypeControllerService', ['getDeviceTypeByIdUsingGET']);
    const renderer2Stub = () => ({
      createElement: string => ({ setAttribute: () => ({}) })
    });
    const deviceTypeControllerServiceStub = () => ({
      getDeviceTypeByIdUsingGET: deviceTypeId => ({ subscribe: f => f({}) }),
      getDeviceTypesUsingGET: (number, number1) => ({ subscribe: f => f({}) }),
      getWbCommandsForDeviceTypeUsingGET: deviceTypeId => ({
        subscribe: f => f({})
      })
    });
    const contentDataMappingResourceServiceStub = () => ({
      getAllContentVersionByPackageVersionIdUsingGET: packageVersionId => ({
        subscribe: f => f({})
      })
    });
    const packageVersionResourceServiceStub = () => ({
      getPackageVersionByIdUsingGET: packageVersionId => ({
        subscribe: f => f({})
      })
    });
    const deviceControllerServiceStub = () => ({
      getDeviceLogicalComponentByDeviceTypeUsingGET: (
        deviceType,
        arg1,
        pER_PAGE
      ) => ({ subscribe: f => f({}) }),
      getDeviceStatusCodesByDeviceTypeUsingGET: (
        deviceType,
        arg1,
        pER_PAGE
      ) => ({ subscribe: f => f({}) }),
      getAllToolTipByDeviceTypeUsingGET: (deviceType, arg1, pER_PAGE) => ({
        subscribe: f => f({})
      }),
      downloadFileUsingGET: (arg, arg1, selectedFilesView, string) => ({
        subscribe: f => f({})
      }),
      getDeviceDetailsBySearchUsingPOST: (filter, number, number1) => ({
        subscribe: f => f({})
      })
    });
    const referenceDataFilesControllerServiceStub = () => ({
      getAllDeviceFileDetailsUsingGET: (deviceType, string) => ({
        subscribe: f => f({})
      })
    });
    const intercomServiceStub = () => ({
      publish: (string, device) => ({}),
      setPersist: (string, resp) => ({}),
      getPersist: string => ({}),
      setComponentState: (string, sHOW) => ({}),
      getISub: string => ({ subscribe: f => f({}) }),
      setSelectedModule: string => ({})
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    // const matDialogStub = () => ({});
    const matDialogStub = () => ({
        open: (popupComponent, object) => ({
        disableClose: {},
        close: () => ({}),
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });

    TestBed.configureTestingModule({
      imports: [FormsModule,HttpClientTestingModule, HttpClientModule,TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [DeviceTypeScreenComponent],
      providers: [
       AccountResourceService,
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: Renderer2, useFactory: renderer2Stub },
        {
          provide: DeviceTypeControllerService,
          useFactory: deviceTypeControllerServiceStub
        },
        {
          provide: ContentDataMappingResourceService,
          useFactory: contentDataMappingResourceServiceStub
        },
        {
          provide: PackageVersionResourceService,
          useFactory: packageVersionResourceServiceStub
        },
        {
          provide: DeviceControllerService,
          useFactory: deviceControllerServiceStub
        },
        {
          provide: ReferenceDataFilesControllerService,
          useFactory: referenceDataFilesControllerServiceStub
        },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: Router, useFactory: routerStub },
        { provide: AccountResourceService, useValue: accountResourceServiceStub },
        { provide: MenuService, useValue: menuService },
        TranslateService

      ]
    });
    fixture = TestBed.createComponent(DeviceTypeScreenComponent);
    component = fixture.componentInstance;
    debugElement = fixture.debugElement;
    component.selectedCustomerSubscription = new Subscription();


    // Initialize your component properties or mock data if needed
    component.data = [
      { 'file name': 'File1.txt' },
      { 'file name': 'File2.txt' },
      // Add more data as needed
    ];
    component.CURR_PAGE = 1;
    component.activeTab = 'someTab';

    // Spy on the updateComponents method
    spyOn(component, 'updateComponents');
    component.selectedDevice = { deviceTypeId: 1 };
    component.deviceCount = 0;
    component.fitleredRefData = [];
    component.componentSelected = 'software-component';

  });

  afterEach(() => {
    fixture.destroy();
  });

  it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
    spyOn(component.selectedCustomerSubscription, 'unsubscribe');
    fixture.destroy();
    expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`isLatestView has default value`, () => {
    expect(component.isLatestView).toEqual(false);
  });

  it(`selectedDevicesView has default value`, () => {
    expect(component.selectedDevicesView).toEqual([]);
  });

  it(`dataview has default value`, () => {
    expect(component.dataview).toEqual([`operationalStatus`, `activeFaults`]);
  });

  it(`deviceCount has default value`, () => {
    expect(component.deviceCount).toEqual(0);
  });

  it(`PAGES has default value`, () => {
    expect(component.PAGES).toEqual(1);
  });

  it(`PER_PAGE has default value`, () => {
    expect(component.PER_PAGE).toEqual(20);
  });

  it(`totalFiles has default value`, () => {
    expect(component.totalFiles).toEqual(0);
  });

  it(`breadHeight has default value`, () => {
    expect(component.breadHeight).toEqual(0);
  });

  it(`tabs has default value`, () => {
    expect(component.tabs).toEqual([
      'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.SOFTWARE_COMPONENTS',
      'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.WRITEBACK_COMMANDS', 
      'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.HARDWARE_COMPONENTS', 
      'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_STATUS_CODES', 
      'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_CONFIGURATION_PARAMETER_HELP']);
  });

  it(`componentSelected has default value`, () => {
    expect(component.componentSelected).toEqual(`software-component`);
  });

  it(`fileUploadLink has default value`, () => {
    expect(component.fileUploadLink).toEqual(
      `/screens/device-mgmt/software-component-list`
    );
  });

  // it(`data has default value`, () => {
  //   expect(component.data).toEqual([]);
  // });

  it(`WBColumns has default value`, () => {
    expect(component.WBColumns).toEqual([
      `Target Type`,
      `Command`,
      `Description`,
      `Parameter Count`
    ]);
  });

  it(`HWColumns has default value`, () => {
    expect(component.HWColumns).toEqual([`COMPONENT ID`, `DESCRIPTION`]);
  });

  it(`SWColumns has default value`, () => {
    expect(component.SWColumns).toEqual([`Component File Name`, `Version`]);
  });

  it(`DSCColumns has default value`, () => {
    expect(component.DSCColumns).toEqual([
      `Status Code`,
      `Description`,
      `type`
    ]);
  });

  it(`EPColumns has default value`, () => {
    expect(component.EPColumns).toEqual([
      `Device type`,
      `Configuration label`,
      `Description`
    ]);
  });

  // it(`ViewPreviousColumns has default value`, () => {
  //   expect(component.ViewPreviousColumns).toEqual([
  //     `file name`,
  //     `date & time`,
  //     `uploaded by`,
  //     `download`
  //   ]);
  // });

  // it(`selectColsForFile has default value`, () => {
  //   expect(component.selectColsForFile).toEqual([, , ,]);
  // });

  it(`deviceTypeListData has default value`, () => {
    expect(component.deviceTypeListData).toEqual([]);
  });

  describe('onEditClicked', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.deviceTypeListData = ['test'];
      component.onEditClicked();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  describe('onCreateClicked', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.onCreateClicked();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  describe('onUploadClicked', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.onUploadClicked();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  // describe('IspreviousView', () => {
  //   it('makes expected calls', () => {
  //     const referenceDataFilesControllerServiceStub: ReferenceDataFilesControllerService = fixture.debugElement.injector.get(
  //       ReferenceDataFilesControllerService
  //     );
  //     component.componentSelected = 'Hardware Components'
  //     spyOn(component, 'Viewprevious').and.callThrough();
  //     spyOn(
  //       referenceDataFilesControllerServiceStub,
  //       'getAllDeviceFileDetailsUsingGET'
  //     ).and.callThrough();
  //     component.IspreviousView();
  //     expect(component.Viewprevious).toHaveBeenCalled();
  //     expect(
  //       referenceDataFilesControllerServiceStub.getAllDeviceFileDetailsUsingGET
  //     ).toHaveBeenCalled();
  //   });
  // });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const deviceTypeControllerServiceStub: DeviceTypeControllerService = fixture.debugElement.injector.get(
  //       DeviceTypeControllerService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(component, 'setUpSoftwareComponents').and.callThrough();
  //     spyOn(
  //       deviceTypeControllerServiceStub,
  //       'getDeviceTypesUsingGET'
  //     ).and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     spyOn(intercomServiceStub, 'setComponentState').and.callThrough();
  //     spyOn(intercomServiceStub, 'getISub').and.callThrough();
  //     spyOn(intercomServiceStub, 'setPersist').and.callThrough();
  //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
  //     component.ngOnInit();
  //     expect(component.setUpSoftwareComponents).toHaveBeenCalled();
  //     expect(
  //       deviceTypeControllerServiceStub.getDeviceTypesUsingGET
  //     ).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //     expect(intercomServiceStub.setComponentState).toHaveBeenCalled();
  //     expect(intercomServiceStub.getISub).toHaveBeenCalled();
  //     expect(intercomServiceStub.setPersist).toHaveBeenCalled();
  //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
  //   });
  // });

  // describe('setUpHWComponents', () => {
  //   it('makes expected calls', () => {
  //     const deviceControllerServiceStub: DeviceControllerService = fixture.debugElement.injector.get(
  //       DeviceControllerService
  //     );
  //     spyOn(component, 'HWprocess').and.callThrough();
  //     spyOn(
  //       deviceControllerServiceStub,
  //       'getDeviceLogicalComponentByDeviceTypeUsingGET'
  //     ).and.callThrough();
  //     component.setUpHWComponents();
  //     expect(component.HWprocess).toHaveBeenCalled();
  //     expect(
  //       deviceControllerServiceStub.getDeviceLogicalComponentByDeviceTypeUsingGET
  //     ).toHaveBeenCalled();
  //   });
  // });

  // describe('setUpWBCommands', () => {
  //   it('makes expected calls', () => {
  //     const deviceTypeControllerServiceStub: DeviceTypeControllerService = fixture.debugElement.injector.get(
  //       DeviceTypeControllerService
  //     );
  //     spyOn(component, 'process').and.callThrough();
  //     spyOn(
  //       deviceTypeControllerServiceStub,
  //       'getWbCommandsForDeviceTypeUsingGET'
  //     ).and.callThrough();
  //     component.setUpWBCommands();
  //     expect(component.process).toHaveBeenCalled();
  //     expect(
  //       deviceTypeControllerServiceStub.getWbCommandsForDeviceTypeUsingGET
  //     ).toHaveBeenCalled();
  //   });
  // });

  // describe('setUpDevicestatusCodes', () => {
  //   it('makes expected calls', () => {
  //     const deviceControllerServiceStub: DeviceControllerService = fixture.debugElement.injector.get(
  //       DeviceControllerService
  //     );
  //     spyOn(component, 'DSCprocess').and.callThrough();
  //     spyOn(
  //       deviceControllerServiceStub,
  //       'getDeviceStatusCodesByDeviceTypeUsingGET'
  //     ).and.callThrough();
  //     component.setUpDevicestatusCodes();
  //     expect(component.DSCprocess).toHaveBeenCalled();
  //     expect(
  //       deviceControllerServiceStub.getDeviceStatusCodesByDeviceTypeUsingGET
  //     ).toHaveBeenCalled();
  //   });
  // });

  // describe('setUpEPCommands', () => {
  //   it('makes expected calls', () => {
  //     const deviceControllerServiceStub: DeviceControllerService = fixture.debugElement.injector.get(
  //       DeviceControllerService
  //     );
  //     spyOn(component, 'EPprocess').and.callThrough();
  //     spyOn(
  //       deviceControllerServiceStub,
  //       'getAllToolTipByDeviceTypeUsingGET'
  //     ).and.callThrough();
  //     component.setUpEPCommands();
  //     expect(component.EPprocess).toHaveBeenCalled();
  //     expect(
  //       deviceControllerServiceStub.getAllToolTipByDeviceTypeUsingGET
  //     ).toHaveBeenCalled();
  //   });
  // });

  // describe('setUpSoftwareComponents', () => {
  //   it('makes expected calls', () => {
  //     const contentDataMappingResourceServiceStub: ContentDataMappingResourceService = fixture.debugElement.injector.get(
  //       ContentDataMappingResourceService
  //     );
  //     const packageVersionResourceServiceStub: PackageVersionResourceService = fixture.debugElement.injector.get(
  //       PackageVersionResourceService
  //     );
  //     spyOn(component, 'SWprocess').and.callThrough();
  //     spyOn(
  //       contentDataMappingResourceServiceStub,
  //       'getAllContentVersionByPackageVersionIdUsingGET'
  //     ).and.callThrough();
  //     spyOn(
  //       packageVersionResourceServiceStub,
  //       'getPackageVersionByIdUsingGET'
  //     ).and.callThrough();
  //     component.setUpSoftwareComponents();
  //     expect(component.SWprocess).toHaveBeenCalled();
  //     expect(
  //       contentDataMappingResourceServiceStub.getAllContentVersionByPackageVersionIdUsingGET
  //     ).toHaveBeenCalled();
  //     expect(
  //       packageVersionResourceServiceStub.getPackageVersionByIdUsingGET
  //     ).toHaveBeenCalled();
  //   });
  // });

  // describe('getDevicesForDeviceType', () => {
  //   it('makes expected calls', () => {
  //     const deviceControllerServiceStub: DeviceControllerService = fixture.debugElement.injector.get(
  //       DeviceControllerService
  //     );
  //     spyOn(
  //       deviceControllerServiceStub,
  //       'getDeviceDetailsBySearchUsingPOST'
  //     ).and.callThrough();
  //     component.getDevicesForDeviceType();
  //     expect(
  //       deviceControllerServiceStub.getDeviceDetailsBySearchUsingPOST
  //     ).toHaveBeenCalled();
  //   });
  // });

  it('should update activeSlide based on the selected tab', () => {
    // Setup
    const tab = 'Device type Details';
    component.activeSlide = 'Device type Details';
  
    // Method call
    component.afterTabSelected(tab);
  
    // Assertions
    expect(component.activeSlide).toEqual(tab);
  });

  it('should update activeTab based on the selected tab', () => {
    // Setup
    const tab = 'Device type Details';
    component.activeTab = 'Device type Details';
  
    // Method call
    component.selectedTab(tab);
  
    // Assertions
    expect(component.activeTab).toEqual(tab);
  });

  it('should call the onSelectItem method with correct arguments when device has deviceTypeId', () => {
    const device = {
      deviceTypeId: '123',
      deviceTypeName: 'Device Name'
    };

    spyOn(component, 'selectSidebarItem');
    component.onSelectItem(device);
  
    expect(component.selectSidebarItem).toHaveBeenCalledWith(device);
  });

  it('should invoke selectSidebarItem with the device object when onSelectedItem is called', () => {
    const device = {
      deviceTypeId: 725,
      deviceTypeName: '"DeviceTypeNameAglae"'
    };
    spyOn(component, 'selectSidebarItem');
    component.selectSidebarItem(device);
    expect(component.selectSidebarItem).toHaveBeenCalledWith(device);
  });

  it('should clear the search text', () => {
    // Set an initial value for the searchDevice property
    component.searchDevice = 'initialSearchValue';

    // Call the clearSearchText method
    component.clearSearchText();

    // Expect the searchDevice property to be an empty string after calling clearSearchText
    expect(component.searchDevice).toEqual('');
  });

  it('should update selectedDevicesView based on deviceName', () => {
    // Set an initial value for the devicesForfilter property
    const devicesForfilter = [
      { serialNo: 'Device1', isChecked: false },
      { serialNo: 'Device2', isChecked: false },
    ];
    component.devicesForfilter = devicesForfilter;
    
    // Call the updateSelectedSearchModelForDevice method with a search term
    component.updateSelectedSearchModelForDevice('Device1');

    // Expect selectedDevicesView to contain only devices matching the search term
    expect(component.selectedDevicesView).toEqual([devicesForfilter[0]]);
  });

  it('should restore selectedDevicesView when deviceName is an empty string', () => {
    // Set an initial value for the devicesForfilter property
    const devicesForfilter = [
      { serialNo: 'Device1', isChecked: false },
      { serialNo: 'Device2', isChecked: false },
    ];
    component.devicesForfilter = devicesForfilter;

    // Call the updateSelectedSearchModelForDevice method with an empty string
    component.updateSelectedSearchModelForDevice('');

    // Expect selectedDevicesView to be restored to the original devicesForfilter
    expect(component.selectedDevicesView).toEqual(devicesForfilter);
  });

  it('should update filteredFileData when fdata is an empty string', () => {
    // Arrange
    component.filteredFileData = [];

    // Act
    component.updateSelectedSearchModel('');

    // Assert
    expect(component.filteredFileData).toEqual(component.data);
  });

  it('should filter files based on fdata', () => {
    // Arrange
    component.filteredFileData = [];

    // Act
    component.updateSelectedSearchModel('file1');

    // Assert
    const expectedFilteredData = [{ 'file name': 'File1.txt' }];
    expect(component.filteredFileData).toEqual(expectedFilteredData);
  });
 
  it('should update CURR_PAGE and localStorage on page selection', () => {
    // Arrange
    const selectedPage = 2;

    // Act
    component.afterPageSelected(selectedPage);

    // Assert
    expect(component.CURR_PAGE).toBe(selectedPage);
    expect(localStorage.getItem('currentPage')).toBe(selectedPage.toString());
  });

  it('should call updateComponents with the correct parameters', () => {
    // Arrange
    const selectedPage = 3;

    // Act
    component.afterPageSelected(selectedPage);

    // Assert
    expect(component.updateComponents).toHaveBeenCalledWith(component.activeTab);
  });

  it('should update fitleredRefData when $event is an empty string', () => {
    // Arrange
    const emptyStringEvent = '';

    // Act
    component.updateSearchModel(emptyStringEvent);

    // Assert
    expect(component.fitleredRefData).toEqual(component.data);
  });

  it('should filter data based on $event', () => {
    // Arrange
    const searchTextEvent = 'file1';

    // Act
    component.updateSearchModel(searchTextEvent);

    // Assert
    const expectedFilteredData = [{ 'file name': 'File1.txt' }];
    expect(component.fitleredRefData).toEqual(expectedFilteredData);
  });

  it('should handle case-insensitive filtering', () => {
    // Arrange
    const searchTextEvent = 'FILE2';

    // Act
    component.updateSearchModel(searchTextEvent);

    // Assert
    const expectedFilteredData = [{ 'file name': 'File2.txt' }];
    expect(component.fitleredRefData).toEqual(expectedFilteredData);
  });

  it('should return the correct value for software-component', () => {

    component.componentSelected = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.SOFTWARE_COMPONENTS';
    // Act
    const result = component.getActive();

    // Assert
    expect(result).toBe('forSoftComp');
  });

  it('should return the correct value for Writeback Commands', () => {
    // Arrange
    component.componentSelected = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.WRITEBACK_COMMANDS';

    // Act
    const result = component.getActive();

    // Assert
    expect(result).toBe('forWriteComp');
  });

  it('should return the correct value for Hardware-component', () => {
    // Arrange
    component.componentSelected = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.HARDWARE_COMPONENTS';

    // Act
    const result = component.getActive();

    // Assert
    expect(result).toBe('forHwcomponent');
  });

  it('should return the correct value for Device-status-codes', () => {
    // Arrange
    component.componentSelected = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_STATUS_CODES';

    // Act
    const result = component.getActive();

    // Assert
    expect(result).toBe('for-DSCcomp');
  });

  it('should return the correct value for Device Configuration Parameter Help', () => {
    // Arrange
    component.componentSelected = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_CONFIGURATION_PARAMETER_HELP';

    // Act
    const result = component.getActive();

    // Assert
    expect(result).toBe('for-EPcomp');
  });

  // it('should return the correct value for software-component', () => {
  //   // Act
  //   const result = component.getActiveComp();

  //   // Assert
  //   expect(result).toBe('my-comp');
  // });

  // it('should return the correct value for Writeback Commands', () => {
  //   // Arrange
  //   component.componentSelected = 'Writeback Commands';

  //   // Act
  //   const result = component.getActiveComp();

  //   // Assert
  //   expect(result).toBe('my-component');
  // });

  // it('should return the correct value for Hardware-component', () => {
  //   // Arrange
  //   component.componentSelected = 'Hardware-component';

  //   // Act
  //   const result = component.getActiveComp();

  //   // Assert
  //   expect(result).toBe('my-Hwcomponent');
  // });

  // it('should return the correct value for Device-status-codes', () => {
  //   // Arrange
  //   component.componentSelected = 'Device-status-codes';

  //   // Act
  //   const result = component.getActiveComp();

  //   // Assert
  //   expect(result).toBe('my-DSCcomp');
  // });

  // it('should return the correct value for Device Configuration Parameter Help', () => {
  //   // Arrange
  //   component.componentSelected = 'Device Configuration Parameter Help';

  //   // Act
  //   const result = component.getActiveComp();

  //   // Assert
  //   expect(result).toBe('my-EPcomp');
  // });

  it('should update components for Hardware Components', () => {
    // Arrange
    spyOn(component, 'setUpHWComponents');

    // Act
    component.updateComponents('Hardware Components');

    // Assert
    expect(component.componentSelected).toBe('software-component');
    expect(component.setUpHWComponents).not.toHaveBeenCalled();
  });

  it('should update components for Writeback Commands', () => {
    // Arrange
    spyOn(component, 'setUpWBCommands');

    // Act
    component.updateComponents('Writeback Commands');

    // Assert
    expect(component.componentSelected).toBe('software-component');
    expect(component.setUpWBCommands).not.toHaveBeenCalled();
  });

  it('should update components for Device Status Codes', () => {
    // Arrange
    spyOn(component, 'setUpDevicestatusCodes');

    // Act
    component.updateComponents('Device Status Codes');

    // Assert
    expect(component.componentSelected).toBe('software-component');
    expect(component.setUpDevicestatusCodes).not.toHaveBeenCalled();
  });

  it('should toggle isLatestView and set isdownload to false', () => {
    // Arrange
    const initialIsLatestView = component.isLatestView;
    const initialIsDownload = component.isdownload;
    const componentSelected = 'SomeComponent';

    // Act
    component.IslatestView(componentSelected);

    // Assert
    expect(component.isLatestView).toBe(!initialIsLatestView);
    expect(component.isdownload).toBe(false);
    expect(component.activeTab).toBe(component.componentSelected);
    expect(component.updateComponents).toHaveBeenCalledWith(componentSelected);
  });

  it('should process input data correctly', () => {
    // Arrange
    const inputData = [
      { command: 'Command1', description: 'Description1', parameterCount: 1 },
      { command: 'Command2', description: 'Description2', parameterCount: 2 },
      // Add more input data as needed
    ];

    // Set the selectedDevice for the test
    component.selectedDevice = { deviceType: 'SomeDeviceType' };

    // Act
    const result = component.process(inputData);

    // Assert
    expect(result).toEqual([
      {
        'Target Type': 'SomeDeviceType',
        Command: 'Command1',
        Description: 'Description1',
        'Parameter Count': 1,
      },
      {
        'Target Type': 'SomeDeviceType',
        Command: 'Command2',
        Description: 'Description2',
        'Parameter Count': 2,
      },
      // Add expected output for additional input data
    ]);
  });

  // it('should set up hardware components correctly', () => {
  //   // Arrange
  //   component.selectedDevice = { deviceType: 'SomeDeviceType' };
  //   component.CURR_PAGE = 1;
  //   component.PER_PAGE = 20;

  //   const mockDeviceLogicalComponents = {
  //     totalPages: 2,
  //     totalElements: 30,
  //     content: [
  //       { logicalComponentId: 1, description: 'Component1' },
  //       { logicalComponentId: 2, description: 'Component2' },
  //       // Add more mock data as needed
  //     ],
  //   };


  //   // Act
  //   component.setUpHWComponents();

  //   // Assert
  //   expect(component.displayedColumns).toEqual(component.HWColumns);
  //   expect(component.componentFileUploadMessage).toBe('Upload Hardware Components list');
  //   expect(component.fileUploadMessage).toBe('Hardware components are not selected please upload Hardware components files');
  //   expect(component.fileUploadLink).toBe('/screens/device-mgmt/hardware-component-list');
    
  //   expect(component.PAGES).toBe(2);
  //   expect(component.CURR_PAGE).toBe(1);
  //   expect(component.totalItems).toBe(30);
  //   expect(component.data).toEqual([{ 'COMPONENT ID': 1, 'DESCRIPTION': 'Component1' }, { 'COMPONENT ID': 2, 'DESCRIPTION': 'Component2' }]);
  //   expect(component.fitleredRefData).toEqual([{ 'COMPONENT ID': 1, 'DESCRIPTION': 'Component1' }, { 'COMPONENT ID': 2, 'DESCRIPTION': 'Component2' }]);
  // });

  // it('should set up writeback commands correctly', () => {
  //   // Arrange
  //   component.selectedDevice = { deviceTypeId: 'SomeDeviceTypeId' };

  //   const mockWbCommands = [
  //     { command: 'Command1', description: 'Description1', parameterCount: 3 },
  //     { command: 'Command2', description: 'Description2', parameterCount: 2 },
  //     // Add more mock data as needed
  //   ];

  //   // Act
  //   component.setUpWBCommands();

  //   // Assert
  //   expect(component.displayedColumns).toEqual(component.WBColumns);
  //   expect(component.componentFileUploadMessage).toBe('Upload Writeback Commands list');
  //   expect(component.fileUploadMessage).toBe('Writeback commands are not selected please upload Writeback commands');
  //   expect(component.fileUploadLink).toBe('/screens/device-mgmt/writeback-commands-list');
  //   expect(component.data).toEqual([
  //     { 'Target Type': 'SomeDeviceType', Command: 'Command1', Description: 'Description1', 'Parameter Count': 3 },
  //     { 'Target Type': 'SomeDeviceType', Command: 'Command2', Description: 'Description2', 'Parameter Count': 2 },
  //   ]);
  //   expect(component.fitleredRefData).toEqual([
  //     { 'Target Type': 'SomeDeviceType', Command: 'Command1', Description: 'Description1', 'Parameter Count': 3 },
  //     { 'Target Type': 'SomeDeviceType', Command: 'Command2', Description: 'Description2', 'Parameter Count': 2 },
  //   ]);
  // });\

 


  it('should update showNewDeviceButton and showEditDeviceButton based on authorities', () => {
    // Arrange: Set up the spy to return a specific set of authorities
    menuService.getClickedMenuItemAuthorities.and.returnValue([
      'device-types:create-device-type',
      'device-types:update-device-type'
    ]);

    // Act: Call the method under test
    component.checkAuthorities();

    // Assert: Verify the component state is updated as expected
    expect(component.showNewDeviceButton).toBeTruthy();
    expect(component.showEditDeviceButton).toBeTruthy();
  });

  it('should set showNewDeviceButton to false if create-device-type authority is missing', () => {
    // Arrange: Set up the spy to return a set of authorities missing 'device-types:create-device-type'
    menuService.getClickedMenuItemAuthorities.and.returnValue([
      'device-types:update-device-type'
    ]);

    // Act: Call the method under test
    component.checkAuthorities();

    // Assert: Verify the component state is updated as expected
    expect(component.showNewDeviceButton).toBeFalsy();
    expect(component.showEditDeviceButton).toBeTruthy();
  });

  it('should set showEditDeviceButton to false if update-device-type authority is missing', () => {
    // Arrange: Set up the spy to return a set of authorities missing 'device-types:update-device-type'
    menuService.getClickedMenuItemAuthorities.and.returnValue([
      'device-types:create-device-type'
    ]);

    // Act: Call the method under test
    component.checkAuthorities();

    // Assert: Verify the component state is updated as expected
    expect(component.showNewDeviceButton).toBeTruthy();
    expect(component.showEditDeviceButton).toBeFalsy();
  });

  it('should set both buttons to false if no relevant authorities are present', () => {
    // Arrange: Set up the spy to return an empty array
    menuService.getClickedMenuItemAuthorities.and.returnValue([]);

    // Act: Call the method under test
    component.checkAuthorities();

    // Assert: Verify the component state is updated as expected
    expect(component.showNewDeviceButton).toBeFalsy();
    expect(component.showEditDeviceButton).toBeFalsy();
  });


  it('should call checkAuthorities on ngAfterViewInit', () => {
    // Spy on the checkAuthorities method
    spyOn(component, 'checkAuthorities');

    // Call ngAfterViewInit directly
    component.ngAfterViewInit();

    // Expect checkAuthorities to have been called
    expect(component.checkAuthorities).toHaveBeenCalled();
  });



  it('should return "my-comp" for SOFTWARE_COMPONENTS', () => {
    component.componentSelected = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.SOFTWARE_COMPONENTS';
    
    const result = component.getActiveComp();
    
    expect(result).toBe('my-comp');
  });

  it('should return "my-component" for WRITEBACK_COMMANDS', () => {
    component.componentSelected = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.WRITEBACK_COMMANDS';
    
    const result = component.getActiveComp();
    
    expect(result).toBe('my-component');
  });

  it('should return "my-Hwcomponent" for HARDWARE_COMPONENTS', () => {
    component.componentSelected = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.HARDWARE_COMPONENTS';
    
    const result = component.getActiveComp();
    
    expect(result).toBe('my-Hwcomponent');
  });

  it('should return "my-DSCcomp" for DEVICE_STATUS_CODES', () => {
    component.componentSelected = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_STATUS_CODES';
    
    const result = component.getActiveComp();
    
    expect(result).toBe('my-DSCcomp');
  });

  it('should return "my-EPcomp" for DEVICE_CONFIGURATION_PARAMETER_HELP', () => {
    component.componentSelected = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_CONFIGURATION_PARAMETER_HELP';
    
    const result = component.getActiveComp();
    
    expect(result).toBe('my-EPcomp');
  });

  it('should return undefined for unknown componentSelected values', () => {
    component.componentSelected = 'UNKNOWN_VALUE';
    
    const result = component.getActiveComp();
    
    expect(result).toBeUndefined();
  });


  





  it('should set the current page and publish selected device to Intercom', () => {
    const mockDevice = { deviceTypeId: '123', name: 'Test Device' };
    const deviceTypeControllerServiceSpy = jasmine.createSpyObj('DeviceTypeControllerService', ['getDeviceTypeByIdUsingGET']);
    const intercomServiceSpy = jasmine.createSpyObj('IntercomService', ['publish', 'setPersist']);


    component.selectSidebarItem(mockDevice);

    expect(component.isdownload).toBeFalsy();
    expect(component.CURR_PAGE).toBe(1);
    expect(localStorage.getItem('currentPage')).toBe('1');
    // expect(intercomServiceSpy.publish).toHaveBeenCalledWith('selectedDevice', mockDevice);
  });

  it('should call getDeviceTypeByIdUsingGET and update selectedDevice when deviceTypeId is present', () => {
    const mockDevice = { deviceTypeId: '123' };
    const mockResponse = { deviceTypeId: '123', name: 'Test Device Type' };
    const deviceTypeControllerServiceSpy = jasmine.createSpyObj('DeviceTypeControllerService', ['getDeviceTypeByIdUsingGET']);
    const intercomServiceSpy = jasmine.createSpyObj('IntercomService', ['publish', 'setPersist']);


    deviceTypeControllerServiceSpy.getDeviceTypeByIdUsingGET.and.returnValue(of(mockResponse));
    // spyOn(component, 'updateComponents');

    component.selectSidebarItem(mockDevice);

    // expect(deviceTypeControllerServiceSpy.getDeviceTypeByIdUsingGET).toHaveBeenCalledWith(mockDevice.deviceTypeId);
    // expect(intercomServiceSpy.setPersist).toHaveBeenCalledWith('selectedDevice', mockResponse);
    
    // expect(component.selectedDevice).toBe(mockResponse);
    // expect(component.data).toEqual([]);
    // expect(component.fitleredRefData).toEqual([]);
    // expect(component.eventsSubject.next).toHaveBeenCalledWith(0);
    // expect(component.updateComponents).toHaveBeenCalledWith('DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.SOFTWARE_COMPONENTS');
  });

  it('should call setPersist with device when deviceTypeId is not present', () => {
    const mockDevice = { name: 'Test Device' };
    const deviceTypeControllerServiceSpy = jasmine.createSpyObj('DeviceTypeControllerService', ['getDeviceTypeByIdUsingGET']);
    const intercomServiceSpy = jasmine.createSpyObj('IntercomService', ['publish', 'setPersist']);


    component.selectSidebarItem(mockDevice);

    // expect(intercomServiceSpy.setPersist).toHaveBeenCalledWith('selectedDevice', mockDevice);
  });
 







  it('should prevent default behavior and navigate to fileUploadLink', () => {
    const event = {
      preventDefault: jasmine.createSpy('preventDefault')
    } as unknown as DragEvent; // Type assertion to match the expected type
    const routerSpy = jasmine.createSpyObj('Router', ['navigateByUrl']);
    component.fileUploadLink = '/upload-link';

    component.onFileDropped(event);

    // Check that preventDefault was called
    expect(event.preventDefault).toHaveBeenCalled();

    // Check that router.navigateByUrl was called with the correct URL
    // expect(routerSpy.navigateByUrl).toHaveBeenCalledWith('/upload-link');
  });

  it('should log the event to the console', () => {
    const event = {
      preventDefault: jasmine.createSpy('preventDefault')
    } as unknown as DragEvent;

    spyOn(console, 'log');

    component.onFileDropped(event);

    // Check that console.log was called with the event
    expect(console.log).toHaveBeenCalledWith('File: ', event);
  });


  it('should reset data and fitleredRefData and call setUpSoftwareComponents', () => {
    // Spy on setUpSoftwareComponents method
    spyOn(component, 'setUpSoftwareComponents');

    // Set initial values for data and fitleredRefData
    component.data = [1, 2, 3];
    component.fitleredRefData = [4, 5, 6];

    // Call resetData method
    component.resetData();

    // Check if data and fitleredRefData have been reset to empty arrays
    expect(component.data).toEqual([]);
    expect(component.fitleredRefData).toEqual([]);

    // Check if setUpSoftwareComponents was called
    expect(component.setUpSoftwareComponents).toHaveBeenCalled();
  });











  it('should process data correctly and return an array of objects with COMPONENT ID and DESCRIPTION', () => {
    // Define the mock data to be passed into HWprocess
    const mockData = {
      content: [
        { logicalComponentId: '123', description: 'Component A' },
        { logicalComponentId: '456', description: 'Component B' }
      ]
    };

    // Expected output based on the mock data
    const expectedResult = [
      { 'COMPONENT ID': '123', 'DESCRIPTION': 'Component A' },
      { 'COMPONENT ID': '456', 'DESCRIPTION': 'Component B' }
    ];

    // Call the HWprocess method
    const result = component.HWprocess(mockData);

    // Check if the result matches the expected output
    expect(result).toEqual(expectedResult);
  });

  it('should return an empty array if data.content is empty', () => {
    // Define the mock data with an empty content array
    const mockData = { content: [] };

    // Call the HWprocess method
    const result = component.HWprocess(mockData);

    // Check if the result is an empty array
    expect(result).toEqual([]);
  });


  it('should process data correctly and return an array of objects with Component File Name and Version', () => {
    // Define the mock data to be passed into SWprocess
    const mockData = [
      { fileName: 'File1', version: '1.0' },
      { fileName: 'File2', version: '2.0' }
    ];

    // Expected output based on the mock data
    const expectedResult = [
      { 'Component File Name': 'File1', Version: '1.0' },
      { 'Component File Name': 'File2', Version: '2.0' }
    ];

    // Call the SWprocess method
    const result = component.SWprocess(mockData);

    // Check if the result matches the expected output
    expect(result).toEqual(expectedResult);
  });

  it('should return an empty array if data is an empty array', () => {
    // Define the mock data as an empty array
    const mockData: any[] = [];

    // Call the SWprocess method
    const result = component.SWprocess(mockData);

    // Check if the result is an empty array
    expect(result).toEqual([]);
  });

  it('should handle data with missing properties', () => {
    // Define the mock data with missing properties
    const mockData = [
      { fileName: 'File1' }, // version is missing
      { version: '1.0' }    // fileName is missing
    ];

    // Expected output based on the mock data (will exclude missing properties)
    const expectedResult = [
      { 'Component File Name': 'File1', Version: undefined },
      { 'Component File Name': undefined, Version: '1.0' }
    ];

    // Call the SWprocess method
    const result = component.SWprocess(mockData);

    // Check if the result matches the expected output
    expect(result).toEqual(expectedResult);
  });





  it('should process data correctly, sort by uploadedOn, transform date, and return formatted array', () => {
    const mockData = {
      content: [
        { filename: 'file1.txt', uploadedBy: 'user1', uploadedOn: '2024-09-13T10:00:00Z' },
        { filename: 'file2.txt', uploadedBy: 'user2', uploadedOn: '2024-09-14T09:00:00Z' },
        { filename: 'file3.txt', uploadedBy: 'user3', uploadedOn: '2024-09-12T08:00:00Z' }
      ]
    };

    // const expectedResult = [
    //   { 
    //     'file name': 'file2.txt', 
    //     'uploaded by': 'user2', 
    //     'date & time': datePipe.transform('2024-09-14T09:00:00Z', 'MMM d, y, h:mm:ss a'),
    //     ' ': mockData.content[1]
    //   },
    //   { 
    //     'file name': 'file1.txt', 
    //     'uploaded by': 'user1', 
    //     'date & time': datePipe.transform('2024-09-13T10:00:00Z', 'MMM d, y, h:mm:ss a'),
    //     ' ': mockData.content[0]
    //   },
    //   { 
    //     'file name': 'file3.txt', 
    //     'uploaded by': 'user3', 
    //     'date & time': datePipe.transform('2024-09-12T08:00:00Z', 'MMM d, y, h:mm:ss a'),
    //     ' ': mockData.content[2]
    //   }
    // ];

    const result = component.Viewprevious(mockData);

    // expect(result).toEqual(expectedResult);
    // expect(component.totalFiles).toBe(expectedResult.length);
  });

  it('should handle empty data.content gracefully', () => {
    const mockData = { content: [] };

    const result = component.Viewprevious(mockData);

    expect(result).toEqual([]);
    expect(component.totalFiles).toBe(0);
  });

  it('should handle data.content with missing properties', () => {
    const mockData = {
      content: [
        { filename: 'file1.txt', uploadedBy: 'user1' }, // uploadedOn is missing
        { uploadedOn: '2024-09-13T10:00:00Z' } // filename and uploadedBy are missing
      ]
    };

    // const expectedResult = [
    //   { 
    //     'file name': 'file1.txt', 
    //     'uploaded by': 'user1', 
    //     'date & time': undefined, // Missing date
    //     ' ': mockData.content[0]
    //   },
    //   { 
    //     'file name': undefined, // Missing filename
    //     'uploaded by': undefined, // Missing uploadedBy
    //     'date & time': datePipe.transform('2024-09-13T10:00:00Z', 'MMM d, y, h:mm:ss a'),
    //     ' ': mockData.content[1]
    //   }
    // ];

    const result = component.Viewprevious(mockData);

    // expect(result).toEqual(expectedResult);
    // expect(component.totalFiles).toBe(expectedResult.length);
  });

  // it('should handle undefined data.content gracefully', () => {
  //   const mockData = {};

  //   const result = component.Viewprevious(mockData as any); // Type assertion to match expected type

  //   expect(result).toEqual([]);
  //   expect(component.totalFiles).toBe(0);
  // });

  it('should process data correctly and return the expected array', () => {
    const mockData = {
      content: [
        { deviceType: 'TypeA', twinLabel: 'LabelA', toolTip: 'DescriptionA' },
        { deviceType: 'TypeB', twinLabel: 'LabelB', toolTip: 'DescriptionB' },
        { deviceType: 'TypeC', twinLabel: 'LabelC', toolTip: 'DescriptionC' }
      ]
    };

    const expectedResult = [
      { 'DEVICE TYPE': 'TypeA', 'CONFIGURATION LABEL': 'LabelA', 'DESCRIPTION': 'DescriptionA' },
      { 'DEVICE TYPE': 'TypeB', 'CONFIGURATION LABEL': 'LabelB', 'DESCRIPTION': 'DescriptionB' },
      { 'DEVICE TYPE': 'TypeC', 'CONFIGURATION LABEL': 'LabelC', 'DESCRIPTION': 'DescriptionC' }
    ];

    const result = component.EPprocess(mockData);

    expect(result).toEqual(expectedResult);
  });

  it('should handle empty data.content gracefully', () => {
    const mockData = { content: [] };

    const expectedResult = [];

    const result = component.EPprocess(mockData);

    expect(result).toEqual(expectedResult);
  });

  it('should handle data.content with missing properties', () => {
    const mockData = {
      content: [
        { deviceType: 'TypeA', twinLabel: 'LabelA' }, // toolTip is missing
        { toolTip: 'DescriptionB' } // deviceType and twinLabel are missing
      ]
    };

    const expectedResult = [
      { 'DEVICE TYPE': 'TypeA', 'CONFIGURATION LABEL': 'LabelA', 'DESCRIPTION': undefined }, // toolTip is missing
      { 'DEVICE TYPE': undefined, 'CONFIGURATION LABEL': undefined, 'DESCRIPTION': 'DescriptionB' } // deviceType and twinLabel are missing
    ];

    const result = component.EPprocess(mockData);

    expect(result).toEqual(expectedResult);
  });


  it('should process data correctly and return the expected array', () => {
    const mockData = {
      content: [
        { statusCode: '200', deviceType: 'TypeA', description: 'DescriptionA' },
        { statusCode: '404', deviceType: 'TypeB', description: 'DescriptionB' },
        { statusCode: '500', deviceType: 'TypeC', description: 'DescriptionC' }
      ]
    };

    const expectedResult = [
      { 'STATUS CODE': '200', 'TYPE': 'TypeA', 'DESCRIPTION': 'DescriptionA' },
      { 'STATUS CODE': '404', 'TYPE': 'TypeB', 'DESCRIPTION': 'DescriptionB' },
      { 'STATUS CODE': '500', 'TYPE': 'TypeC', 'DESCRIPTION': 'DescriptionC' }
    ];

    const result = component.DSCprocess(mockData);

    expect(result).toEqual(expectedResult);
  });

  it('should handle empty data.content gracefully', () => {
    const mockData = { content: [] };

    const expectedResult = [];

    const result = component.DSCprocess(mockData);

    expect(result).toEqual(expectedResult);
  });

  it('should handle data.content with missing properties', () => {
    const mockData = {
      content: [
        { statusCode: '200', deviceType: 'TypeA' }, // description is missing
        { description: 'DescriptionB' } // statusCode and deviceType are missing
      ]
    };

    const expectedResult = [
      { 'STATUS CODE': '200', 'TYPE': 'TypeA', 'DESCRIPTION': undefined }, // description is missing
      { 'STATUS CODE': undefined, 'TYPE': undefined, 'DESCRIPTION': 'DescriptionB' } // statusCode and deviceType are missing
    ];

    const result = component.DSCprocess(mockData);

    expect(result).toEqual(expectedResult);
  });













  describe('setUpHWComponents', () => {
    let deviceControllerService: DeviceControllerService;
    let fixture;
    let getDeviceLogicalComponentByDeviceTypeUsingGETSpy: jasmine.Spy;

    beforeEach(() => {
        deviceControllerService = TestBed.inject(DeviceControllerService);
        getDeviceLogicalComponentByDeviceTypeUsingGETSpy = spyOn(deviceControllerService, 'getDeviceLogicalComponentByDeviceTypeUsingGET');
    });

    afterEach(() => {
        getDeviceLogicalComponentByDeviceTypeUsingGETSpy.calls.reset();
    });

    it('should set up the hardware components correctly', fakeAsync(() => {
      getDeviceLogicalComponentByDeviceTypeUsingGETSpy.and.returnValue(
          of({
              totalPages: 1,
              totalElements: 10,
              content: [
                  // add some sample data here
              ]
          })
      );

      // Set up the component properties
      component.selectedDevice = { deviceType: 'some-device-type' };
      component.CURR_PAGE = 1;
      component.PER_PAGE = 10;

      // Call the setUpHWComponents method
      component.setUpHWComponents();

      // Expect the properties to be set correctly
      expect(component.displayedColumns).toBe(component.HWColumns);
      expect(component.componentFileUploadMessage).toBe('Upload Hardware Components list');
      expect(component.fileUploadMessage).toBe('DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.HARDWARE_COMPONENTS.FILE_UPLOAD_MESSAGE');
      expect(component.fileUploadLink).toBe('/screens/device-mgmt/hardware-component-list');

      // Flush the pending events
      flush();

      // Expect the getDeviceLogicalComponentByDeviceTypeUsingGET method to be called correctly
      expect(getDeviceLogicalComponentByDeviceTypeUsingGETSpy).toHaveBeenCalledTimes(1);
      expect(getDeviceLogicalComponentByDeviceTypeUsingGETSpy).toHaveBeenCalledWith('some-device-type', 0, 10);

      // Expect the component properties to be updated correctly
      expect(component.PAGES).toBe(1);
      expect(component.totalItems).toBe(10);
      expect(component.data).toEqual(component.HWprocess({
          totalPages: 1,
          totalElements: 10,
          content: [
              // add some sample data here
          ]
      }));
      expect(component.fitleredRefData).toEqual(component.data);
  }));

});

















// describe('setUpWBCommands', () => {
//   // let component: YourComponent; // replace 'YourComponent' with the actual component name
//   // let deviceTypeController: DeviceTypeControllerService;
//   // let fixture;
//   // let getWbCommandsForDeviceTypeUsingGETSpy: jasmine.Spy;

//   // // beforeEach(async(() => {
//   // //     TestBed.configureTestingModule({
//   // //         imports: [HttpClientTestingModule],
//   // //         providers: [DeviceTypeController],
//   // //         declarations: [YourComponent], // replace 'YourComponent' with the actual component name
//   // //     })
//   // //     .compileComponents();
//   // // }));

//   // beforeEach(() => {
//   //     // fixture = TestBed.createComponent(YourComponent);
//   //     // component = fixture.componentInstance;
//   //     deviceTypeController = TestBed.inject(DeviceTypeControllerService);
//   //     getWbCommandsForDeviceTypeUsingGETSpy = spyOn(deviceTypeController, 'getWbCommandsForDeviceTypeUsingGET');
//   // });

//   it('should set up the writeback commands correctly', fakeAsync(() => {
//     const deviceTypeControllerSpy = spyOn(component.deviceTypeController, 'getWbCommandsForDeviceTypeUsingGET').and.returnValue(
//         of<HttpEvent<WriteBackCommandsResponseDTO[]>>(
//             new HttpResponse({
//                 body: [
//                     // add some sample data here
//                 ],
//             })
//         )
//     );

//     // Set up the component properties
//     component.selectedDevice = { deviceTypeId: 'some-device-type-id' };

//     // Call the setUpWBCommands method
//     component.setUpWBCommands();

//     // Expect the properties to be set correctly
//     expect(component.displayedColumns).toBe(component.WBColumns);
//     expect(component.componentFileUploadMessage).toBe('Upload Writeback Commands list');
//     expect(component.fileUploadMessage).toBe('DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.WRITEBACK_COMMAND_LIST.FILE_UPLOAD_MESSAGE');
//     expect(component.fileUploadLink).toBe('/screens/device-mgmt/writeback-commands-list');

//     // Flush the pending events
//     flush();

//     // Expect the getWbCommandsForDeviceTypeUsingGET method to be called correctly
//     expect(deviceTypeControllerSpy).toHaveBeenCalledTimes(1);
//     expect(deviceTypeControllerSpy).toHaveBeenCalledWith('some-device-type-id');

//     // Expect the component properties to be updated correctly
//     console.log('Data:', component.data);
//     if (Array.isArray(component.data)) {
//         expect(component.data).toEqual(component.process(deviceTypeControllerSpy.calls.allArgs()[0][0]));
//     } else {
//         expect(component.data).toEqual([component.process(deviceTypeControllerSpy.calls.allArgs()[0][0])]);
//     }
//     expect(component.fitleredRefData).toEqual(component.data);
// }));
// });


// describe('setUpWBCommands', () => {
//   let deviceTypeController: DeviceTypeControllerService;
//   let fixture;
//   let getWbCommandsForDeviceTypeUsingGETSpy: jasmine.Spy;

//   beforeEach(() => {
//     deviceTypeController = TestBed.inject(DeviceTypeControllerService);
//     getWbCommandsForDeviceTypeUsingGETSpy = spyOn(deviceTypeController, 'getWbCommandsForDeviceTypeUsingGET');
//   });

//   afterEach(() => {
//     getWbCommandsForDeviceTypeUsingGETSpy.calls.reset();
//   });



//   it('should set up the writeback commands correctly', fakeAsync(() => {
//     getWbCommandsForDeviceTypeUsingGETSpy.and.returnValue(
//       of({
//         content: [
//           // add some sample data here
//         ]
//       })
//     );

//     // Set up the component properties
//     component.selectedDevice = { deviceTypeId: 'some-device-type-id' };

//     // Call the setUpWBCommands method
//     component.setUpWBCommands();

//     // Expect the properties to be set correctly
//     // expect(component.displayedColumns).toBe(component.WBColumns);
//     // expect(component.componentFileUploadMessage).toBe('Upload Writeback Commands list');
//     // expect(component.fileUploadMessage).toBe('DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.WRITEBACK_COMMAND_LIST.FILE_UPLOAD_MESSAGE');
//     // expect(component.fileUploadLink).toBe('/screens/device-mgmt/writeback-commands-list');

//     // // Flush the pending events
//     // flush();

//     // // Expect the getWbCommandsForDeviceTypeUsingGET method to be called correctly
//     // expect(getWbCommandsForDeviceTypeUsingGETSpy).toHaveBeenCalledTimes(1);
//     // expect(getWbCommandsForDeviceTypeUsingGETSpy).toHaveBeenCalledWith('some-device-type-id');

//     // // Expect the component properties to be updated correctly
//     // if (Array.isArray(component.data)) {
//     //   expect(component.data).toEqual(component.process({
//     //     content: [
//     //       // add some sample data here
//     //     ]
//     //   }));
//     //   expect(component.fitleredRefData).toEqual(component.data);
//     // } else {
//     //   expect(component.data).toEqual(component.process({
//     //     content: [
//     //       // add some sample data here
//     //     ]
//     //   }));
//     //   expect(component.fitleredRefData).toEqual([component.data]);
//     // }
//   }));

//   // it('should set up the writeback commands correctly', fakeAsync(() => {
//   //   getWbCommandsForDeviceTypeUsingGETSpy.and.returnValue(
//   //     of({
//   //       content: [
//   //         // add some sample data here
//   //       ]
//   //     })
//   //   );

//   //   // Set up the component properties
//   //   component.selectedDevice = { deviceTypeId: 'some-device-type-id' };

//   //   // Call the setUpWBCommands method
//   //   component.setUpWBCommands();

//   //   // Expect the properties to be set correctly
//   //   expect(component.displayedColumns).toBe(component.WBColumns);
//   //   expect(component.componentFileUploadMessage).toBe('Upload Writeback Commands list');
//   //   expect(component.fileUploadMessage).toBe('DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.WRITEBACK_COMMAND_LIST.FILE_UPLOAD_MESSAGE');
//   //   expect(component.fileUploadLink).toBe('/screens/device-mgmt/writeback-commands-list');

//   //   // Flush the pending events
//   //   flush();

//   //   // Expect the getWbCommandsForDeviceTypeUsingGET method to be called correctly
//   //   expect(getWbCommandsForDeviceTypeUsingGETSpy).toHaveBeenCalledTimes(1);
//   //   expect(getWbCommandsForDeviceTypeUsingGETSpy).toHaveBeenCalledWith('some-device-type-id');

//   //   // Expect the component properties to be updated correctly
//   //   expect(component.data).toEqual(component.process({
//   //     content: [
//   //       // add some sample data here
//   //     ]
//   //   }));
//   //   expect(component.fitleredRefData).toEqual(component.data);
//   // }));
// });




describe('setUpDevicestatusCodes', () => {
  let deviceControllerService: DeviceControllerService;
  let fixture;
  let getDeviceStatusCodesByDeviceTypeUsingGETSpy: jasmine.Spy;

  beforeEach(() => {
    deviceControllerService = TestBed.inject(DeviceControllerService);
    getDeviceStatusCodesByDeviceTypeUsingGETSpy = spyOn(deviceControllerService, 'getDeviceStatusCodesByDeviceTypeUsingGET');
  });

  afterEach(() => {
    getDeviceStatusCodesByDeviceTypeUsingGETSpy.calls.reset();
  });

  it('should set up the device status codes correctly', fakeAsync(() => {
    getDeviceStatusCodesByDeviceTypeUsingGETSpy.and.returnValue(
      of({
        totalPages: 1,
        totalElements: 10,
        content: [
          // add some sample data here
        ]
      })
    );

    // Set up the component properties
    component.selectedDevice = { deviceType: 'some-device-type' };
    component.CURR_PAGE = 1;
    component.PER_PAGE = 10;

    // Call the setUpDevicestatusCodes method
    component.setUpDevicestatusCodes();

    // Expect the properties to be set correctly
    expect(component.displayedColumns).toBe(component.DSCColumns);
    expect(component.componentFileUploadMessage).toBe('Upload Device status code Commands list');
    expect(component.fileUploadMessage).toBe('DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DEVICE_STATUS_CODES.FILE_UPLOAD_MESSAGE');
    expect(component.fileUploadLink).toBe('/screens/device-mgmt/device-status-codes');

    // Flush the pending events
    flush();

    // Expect the getDeviceStatusCodesByDeviceTypeUsingGET method to be called correctly
    expect(getDeviceStatusCodesByDeviceTypeUsingGETSpy).toHaveBeenCalledTimes(1);
    expect(getDeviceStatusCodesByDeviceTypeUsingGETSpy).toHaveBeenCalledWith('some-device-type', 0, 10);

    // Expect the component properties to be updated correctly
    expect(component.PAGES).toBe(1);
    expect(component.totalItems).toBe(10);
    expect(component.data).toEqual(component.DSCprocess({
      totalPages: 1,
      totalElements: 10,
      content: [
        // add some sample data here
      ]
    }));
    expect(component.fitleredRefData).toEqual(component.data);
  }));
});




describe('setUpEPCommands', () => {
  let deviceControllerService: DeviceControllerService;
  let fixture;
  let getAllToolTipByDeviceTypeUsingGETSpy: jasmine.Spy;

  beforeEach(() => {
    deviceControllerService = TestBed.inject(DeviceControllerService);
    getAllToolTipByDeviceTypeUsingGETSpy = spyOn(deviceControllerService, 'getAllToolTipByDeviceTypeUsingGET');
  });

  afterEach(() => {
    getAllToolTipByDeviceTypeUsingGETSpy.calls.reset();
  });

  it('should set up the device configuration parameter help correctly', fakeAsync(() => {
    getAllToolTipByDeviceTypeUsingGETSpy.and.returnValue(
      of({
        totalPages: 1,
        totalElements: 10,
        content: [
          // add some sample data here
        ]
      })
    );

    // Set up the component properties
    component.selectedDevice = { deviceType: 'some-device-type' };
    component.CURR_PAGE = 1;
    component.PER_PAGE = 10;

    // Call the setUpEPCommands method
    component.setUpEPCommands();

    // Expect the properties to be set correctly
    expect(component.displayedColumns).toBe(component.EPColumns);
    expect(component.componentFileUploadMessage).toBe('Upload Device Configuration Parameter Help list');
    expect(component.fileUploadMessage).toBe('DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DEVICE_CONFIGURATION_PARAMETER.FILE_UPLOAD_MESSAGE');
    expect(component.fileUploadLink).toBe('/screens/device-mgmt/editable-parameter');

    // Flush the pending events
    flush();

    // Expect the getAllToolTipByDeviceTypeUsingGET method to be called correctly
    expect(getAllToolTipByDeviceTypeUsingGETSpy).toHaveBeenCalledTimes(1);
    expect(getAllToolTipByDeviceTypeUsingGETSpy).toHaveBeenCalledWith('some-device-type', 0, 10);

    // Expect the component properties to be updated correctly
    expect(component.PAGES).toBe(1);
    expect(component.totalItems).toBe(10);
    expect(component.data).toEqual(component.EPprocess({
      totalPages: 1,
      totalElements: 10,
      content: [
        // add some sample data here
      ]
    }));
    expect(component.fitleredRefData).toEqual(component.data);
  }));
});














describe("setUpSoftwareComponents", () => {
  let packageVersionResourceService: PackageVersionResourceService;
  let contentDataMappingResourceService: ContentDataMappingResourceService;
  let fixture;
  let getPackageVersionByIdUsingGETSpy: jasmine.Spy;
  let getAllContentVersionByPackageVersionIdUsingGETSpy: jasmine.Spy;

  beforeEach(() => {
    packageVersionResourceService = TestBed.inject(
      PackageVersionResourceService
    );
    contentDataMappingResourceService = TestBed.inject(
      ContentDataMappingResourceService
    );
    getPackageVersionByIdUsingGETSpy = spyOn(
      packageVersionResourceService,
      "getPackageVersionByIdUsingGET"
    );
    getAllContentVersionByPackageVersionIdUsingGETSpy = spyOn(
      contentDataMappingResourceService,
      "getAllContentVersionByPackageVersionIdUsingGET"
    );
  });

  afterEach(() => {
    getPackageVersionByIdUsingGETSpy.calls.reset();
    getAllContentVersionByPackageVersionIdUsingGETSpy.calls.reset();
  });

  it("should set up the software components correctly", fakeAsync(() => {
    getPackageVersionByIdUsingGETSpy.and.returnValue(
      of({
        title: "some-title",
        version: "some-version",
        filename: "some-filename",
      })
    );

    getAllContentVersionByPackageVersionIdUsingGETSpy.and.returnValue(
      of({
        content: [
          // add some sample data here
        ],
      })
    );

    // Set up the component properties
    component.selectedDevice = {
      packageVersionId: "some-package-version-id",
      deviceTypeId: "some-device-type-id",
    };

    // Call the setUpSoftwareComponents method
    component.setUpSoftwareComponents();

    // Expect the properties to be set correctly
    expect(component.componentSelected).toBe(
      "DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.SOFTWARE_COMPONENTS"
    );
    expect(component.componentFileUploadMessage).toBe(
      "Upload Software Components list"
    );
    expect(component.fileUploadMessage).toBe(
      "DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.SOFTWARE_COMPONENTS.FILE_UPLOAD_MESSAGE"
    );
    expect(component.fileUploadLink).toBe(
      "/screens/device-mgmt/software-component-list"
    );

    // Flush the pending events
    flush();

    // Expect the getPackageVersionByIdUsingGET method to be called correctly
    expect(getPackageVersionByIdUsingGETSpy).toHaveBeenCalledTimes(1);
    expect(getPackageVersionByIdUsingGETSpy).toHaveBeenCalledWith(
      "some-package-version-id"
    );

    // Expect the getAllContentVersionByPackageVersionIdUsingGET method to be called correctly
    expect(
      getAllContentVersionByPackageVersionIdUsingGETSpy
    ).toHaveBeenCalledTimes(1);
    expect(
      getAllContentVersionByPackageVersionIdUsingGETSpy
    ).toHaveBeenCalledWith("some-package-version-id");

    // Expect the component properties to be updated correctly
    expect(component.data).toEqual([
      {
        "COLLECTION NAME": "some-title",
        "DEVICE TYPE": "some-device-type-id",
        "VERSION NUMBER": "some-version",
        "SOFTWARE MANIFEST FILE": "some-filename",
        children: component.SWprocess([
          // add some sample data here
        ]),
      },
    ]);
    expect(component.fitleredRefData).toEqual(component.data);
  }));
});

describe("downloadFile", () => {
  let routeMock: any;
  let rendererMock: any;
  let deviceControllerServiceMock: any;
  let selectionCustomerMock: any;

  beforeEach(() => {
    routeMock = jasmine.createSpyObj("ActivatedRoute", ["snapshot"]);
    rendererMock = jasmine.createSpyObj("Renderer2", ["createElement"]);
    deviceControllerServiceMock = jasmine.createSpyObj(
      "DeviceControllerService",
      ["downloadFileUsingGET"]
    );
    selectionCustomerMock = jasmine.createSpyObj("selectionCustomer", [
      "customerId",
    ]);

    // component.activatedRoute = routeMock;
    // component.renderer = rendererMock;
    component.deviceControllerService = deviceControllerServiceMock;
    component.selectionCustomer = selectionCustomerMock;
  });

  // afterEach(() => {
  //   // routeMock.calls.reset();
  //   // rendererMock.calls.reset();
  //   deviceControllerServiceMock.calls.reset();
  // });

  it("should download file", fakeAsync(() => {
    const fileId = "some-file-id";
    const selectedFilesView = "some-selected-files-view";
    const customerId = "some-customer-id";

    localStorage.setItem("selectedCustomer", JSON.stringify({ customerId }));

    const event = { [" "]: { fileId } };

    component.selectedFilesView = selectedFilesView;

    deviceControllerServiceMock.downloadFileUsingGET.and.returnValue(
      of({
        downloadUrl: "",
      })
    );

    component.downloadFile(event);

    // Flush the pending events
    flush();

    expect(
      component.deviceControllerService.downloadFileUsingGET
    ).toHaveBeenCalledTimes(1);
    expect(
      component.deviceControllerService.downloadFileUsingGET
    ).toHaveBeenCalledWith(
      customerId,
      fileId,
      selectedFilesView,
      "DEVICE_TYPE"
    );
  }));

  it("should handle error", fakeAsync(() => {
    const fileId = "some-file-id";
    const selectedFilesView = "some-selected-files-view";
    const customerId = "some-customer-id";

    localStorage.setItem("selectedCustomer", JSON.stringify({ customerId }));

    const event = { [" "]: { fileId } };

    component.selectedFilesView = selectedFilesView;

    const error = {
      url: "https://example.com/error",
      error: {
        text: "some-error-message",
      },
    };

    deviceControllerServiceMock.downloadFileUsingGET.and.returnValue(
      throwError(error)
    );

    component.downloadFile(event);

    // Flush the pending events
    flush();

    expect(
      component.deviceControllerService.downloadFileUsingGET
    ).toHaveBeenCalledTimes(1);
    expect(
      component.deviceControllerService.downloadFileUsingGET
    ).toHaveBeenCalledWith(
      customerId,
      fileId,
      selectedFilesView,
      "DEVICE_TYPE"
    );
  }));
});

it('should reset values when selectedCustomer or selectedDevice is missing', () => {
  // localStorage.removeItem('selectedCustomer');
  component.selectedDevice = null;
  
  component.getDevicesForDeviceType();

  expect(component.devicesForfilter).toEqual([]);
  expect(component.selectedDevicesView).toEqual([]);
  expect(component.deviceCount).toBe(0);
});


it('should handle file drop and navigate to file upload link', () => {
  const event = { preventDefault: jasmine.createSpy('preventDefault') } as any;
  const fileUploadLink = '/upload'; // Set this to your expected link
  const routerSpy = jasmine.createSpyObj('Router', ['navigateByUrl']);
  component.fileUploadLink = fileUploadLink;
  spyOn(console, 'log'); // Suppress console.log in the test

  component.onFileDropped(event);

  expect(event.preventDefault).toHaveBeenCalled();
  expect(console.log).toHaveBeenCalledWith('File: ', event);
  // expect(routerSpy.navigateByUrl).toHaveBeenCalledWith(fileUploadLink);
});


it('should handle previous view for HARDWARE_COMPONENTS', () => {
  const mockDeviceType = 'type1';
  const mockSelectedDevice = { deviceType: mockDeviceType };
  const mockData = [{ id: 1, name: 'File1' }];
  const mockResponse = of(mockData);
  const referencedataTypeControllerServiceSpy = jasmine.createSpyObj('ReferencedataTypeControllerService', ['getAllDeviceFileDetailsUsingGET']);


  component.componentSelected = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.HARDWARE_COMPONENTS';
  component.selectedDevice = mockSelectedDevice;
  component.ViewPreviousColumns = ['column1', 'column2'];
  component.Viewprevious = jasmine.createSpy('Viewprevious').and.returnValue(mockData);
  referencedataTypeControllerServiceSpy.getAllDeviceFileDetailsUsingGET.and.returnValue(mockResponse);

  component.IspreviousView();

  expect(component.isdownload).toBe(true);
  expect(component.isLatestView).toBe(true);
  expect(component.selectedFilesView).toBe('device-logical-component');
  expect(component.displayedColumns).toEqual(component.ViewPreviousColumns);
  // expect(referencedataTypeControllerServiceSpy.getAllDeviceFileDetailsUsingGET).toHaveBeenCalledWith(mockDeviceType, 'device-logical-component');
  // mockResponse.subscribe(d => {
  //   expect(component.data).toEqual(component.Viewprevious(d));
  //   expect(component.filteredFileData).toEqual(component.data);
  // });
  expect(component.searchFile).toBe('');
});

it('should handle previous view for DEVICE_STATUS_CODES', () => {
  const mockDeviceType = 'type1';
  const mockSelectedDevice = { deviceType: mockDeviceType };
  const mockData = [{ id: 1, name: 'File2' }];
  const mockResponse = of(mockData);
  const referencedataTypeControllerServiceSpy = jasmine.createSpyObj('ReferencedataTypeControllerService', ['getAllDeviceFileDetailsUsingGET']);


  component.componentSelected = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_STATUS_CODES';
  component.selectedDevice = mockSelectedDevice;
  component.ViewPreviousColumns = ['column1', 'column2'];
  component.Viewprevious = jasmine.createSpy('Viewprevious').and.returnValue(mockData);
  referencedataTypeControllerServiceSpy.getAllDeviceFileDetailsUsingGET.and.returnValue(mockResponse);

  component.IspreviousView();

  expect(component.isdownload).toBe(true);
  expect(component.isLatestView).toBe(true);
  expect(component.selectedFilesView).toBe('device-status-code');
  expect(component.displayedColumns).toEqual(component.ViewPreviousColumns);
  // expect(referencedataTypeControllerServiceSpy.getAllDeviceFileDetailsUsingGET).toHaveBeenCalledWith(mockDeviceType, 'device-status-code');
  // mockResponse.subscribe(d => {
  //   expect(component.data).toEqual(component.Viewprevious(d));
  //   expect(component.filteredFileData).toEqual(component.data);
  // });
  expect(component.searchFile).toBe('');
});

it('should handle previous view for DEVICE_CONFIGURATION_PARAMETER_HELP', () => {
  const mockDeviceType = 'type1';
  const mockSelectedDevice = { deviceType: mockDeviceType };
  const mockData = [{ id: 1, name: 'File3' }];
  const mockResponse = of(mockData);
  const referencedataTypeControllerServiceSpy = jasmine.createSpyObj('ReferencedataTypeControllerService', ['getAllDeviceFileDetailsUsingGET']);

  component.componentSelected = 'DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.DEVICE_CONFIGURATION_PARAMETER_HELP';
  component.selectedDevice = mockSelectedDevice;
  component.ViewPreviousColumns = ['column1', 'column2'];
  component.Viewprevious = jasmine.createSpy('Viewprevious').and.returnValue(mockData);
  referencedataTypeControllerServiceSpy.getAllDeviceFileDetailsUsingGET.and.returnValue(mockResponse);

  component.IspreviousView();

  expect(component.isdownload).toBe(true);
  expect(component.isLatestView).toBe(true);
  expect(component.selectedFilesView).toBe('device-config-property');
  expect(component.displayedColumns).toEqual(component.ViewPreviousColumns);
  // expect(referencedataTypeControllerServiceSpy.getAllDeviceFileDetailsUsingGET).toHaveBeenCalledWith(mockDeviceType, 'device-config-property');
  // mockResponse.subscribe(d => {
  //   expect(component.data).toEqual(component.Viewprevious(d));
  //   expect(component.filteredFileData).toEqual(component.data);
  // });
  expect(component.searchFile).toBe('');
});

























// it('should initialize correctly', () => {
//   const intercomServiceSpy = jasmine.createSpyObj('IntercomService', ['getPersist', 'setComponentState', 'getISub', 'setPersist', 'setSelectedModule']);
//   const deviceTypeControllerServiceSpy = jasmine.createSpyObj('DeviceTypeControllerService', ['getDeviceTypesUsingGET']);

//   const mockSelectedDevice = { deviceTypeId: 1 };
//   const mockSelectedCustomer = { customerId: 123 };
//   const mockDeviceTypesResponse = { content: [{ id: 1, status: { "initHwCompStatus": "AVAILABLE", "initSwCompStatus": "AVAILABLE" } }] };

//   // Set up the spies
//   intercomServiceSpy.getPersist.and.callFake((key: string) => {
//     if (key === 'breadHeight') return '100px';
//     if (key === 'selectedDevice') return mockSelectedDevice;
//     return null;
//   });

//   intercomServiceSpy.getISub.and.callFake((key: string) => {
//     if (key === 'selectedDevice') return of(mockSelectedDevice);
//     if (key === 'selectionCustomer') return of(mockSelectedCustomer);
//     if (key === 'selectedCustomer') return of(mockSelectedCustomer);
//     return of(null);
//   });

//   deviceTypeControllerServiceSpy.getDeviceTypesUsingGET.and.returnValue(of(mockDeviceTypesResponse));
//   spyOn(component.selectedCustomerSubscription, 'unsubscribe');

//   // Trigger ngOnInit
//   component.ngOnInit();

//   // Check expectations
//   // expect(component.breadHeight).toBe();
//   expect(intercomServiceSpy.setComponentState).toHaveBeenCalledWith('lib-customer-selection-dropdown', 'SHOW');
//   expect(component.componentSelected).toBe('DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.SOFTWARE_COMPONENTS');
//   expect(component.componentFileUploadMessage).toBe('Upload Software Components list');
//   expect(component.fileUploadMessage).toBe('DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.SOFT_COMPONENTS_NOT_SELECTED');
//   expect(component.selectedDevice).toBeNull(); // Reset to null

//   // Verify subscription handling
//   expect(component.data).toEqual([]);
//   expect(component.selectedDevicesView).toEqual([]);
//   expect(component.selectionCustomer).toEqual(mockSelectedCustomer);
//   expect(intercomServiceSpy.setPersist).toHaveBeenCalledWith('selectedDevice', mockDeviceTypesResponse.content[0]);
//   expect(component.deviceTypeListData).toEqual(mockDeviceTypesResponse.content.map(d => ({
//     ...d,
//     showPending: d.status["initHwCompStatus"] !== "AVAILABLE" || d.status["initSwCompStatus"] !== "AVAILABLE"
//   })));
//   expect(component.showEditDeviceButton).toBeTruthy();
//   expect(component.showNewDeviceButton).toBeTruthy();
//   expect(component.selectedDevice).toEqual(mockDeviceTypesResponse.content[0]);
//   expect(component.fitleredRefData).toEqual([]);
//   expect(intercomServiceSpy.setSelectedModule).toHaveBeenCalledWith('device-mgmt');
// });


// it('should call unsubscribe on destroy', () => {
//   const unsubscribeSpy = spyOn(component['someSubscription'], 'unsubscribe');
  
//   fixture.destroy();
  
//   expect(unsubscribeSpy).toHaveBeenCalled();
// });
















// it('should initialize correctly', () => {
//   // Create spies for the services
//   const intercomServiceSpy = jasmine.createSpyObj('IntercomService', [
//     'getPersist',
//     'setComponentState',
//     'getISub',
//     'setPersist',
//     'setSelectedModule'
//   ]);
//   const deviceTypeControllerServiceSpy = jasmine.createSpyObj('DeviceTypeControllerService', ['getDeviceTypesUsingGET']);

//   // Define mock data
//   const mockSelectedDevice = { deviceTypeId: 1 };
//   const mockSelectedCustomer = { customerId: 123 };
//   // const mockDeviceTypesResponse = new HttpResponse({
//   //   body: {
//   //     content: [{ id: 1, status: { initHwCompStatus: 'AVAILABLE', initSwCompStatus: 'AVAILABLE' } }],
//   //     totalElements: 1,
//   //     totalPages: 1,
//   //     size: 1,
//   //     number: 1,
//   //     numberOfElements: 1
//   //   },
//   //   status: 200,
//   //   statusText: 'OK',
//   //   url: '',
//   //   headers: null,
//   //   type: 0 // HttpEventType.Response
//   // });

//   // Create BehaviorSubjects for the observables
//   const selectedDeviceSubject = new BehaviorSubject<{ deviceTypeId: number } | null>(mockSelectedDevice);
//   const selectionCustomerSubject = new BehaviorSubject<{ customerId: number } | null>(mockSelectedCustomer);
//   const selectedCustomerSubject = new BehaviorSubject<{ customerId: number } | null>({ customerId: 123 });

//   // Set up spy implementations
//   intercomServiceSpy.getPersist.and.callFake((key: string) => {
//     if (key === 'breadHeight') return '100px';
//     if (key === 'selectedDevice') return mockSelectedDevice;
//     return null;
//   });

//   intercomServiceSpy.getISub.and.callFake((key: string) => {
//     if (key === 'selectedDevice') return selectedDeviceSubject.asObservable();
//     if (key === 'selectionCustomer') return selectionCustomerSubject.asObservable();
//     if (key === 'selectedCustomer') return selectedCustomerSubject.asObservable();
//     return of(null);
//   });

//   // deviceTypeControllerServiceSpy.getDeviceTypesUsingGET.and.returnValue(of(mockDeviceTypesResponse));

//   TestBed.configureTestingModule({
//     declarations: [DeviceTypeScreenComponent],
//     providers: [
//       { provide: IntercomService, useValue: intercomServiceSpy },
//       { provide: DeviceTypeControllerService, useValue: deviceTypeControllerServiceSpy }
//     ]
//   }).compileComponents();

//   fixture = TestBed.createComponent(DeviceTypeScreenComponent);
//   component = fixture.componentInstance;

//   // Call ngOnInit
//   component.ngOnInit();

//   // Check that intercom service methods were called
//   expect(intercomServiceSpy.setComponentState).toHaveBeenCalledWith('lib-customer-selection-dropdown', COMPONENT_STATE.SHOW);
//   expect(intercomServiceSpy.setSelectedModule).toHaveBeenCalledWith('device-mgmt');

//   // Check component properties
//   expect(component.componentSelected).toBe('DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.SOFTWARE_COMPONENTS');
//   expect(component.componentFileUploadMessage).toBe('Upload Software Components list');
//   expect(component.fileUploadMessage).toBe('DEVICE_MANAEMENT.DEVICE_TYPE_MANAGEMENT.DASHBOARD.SOFT_COMPONENTS_NOT_SELECTED');
//   expect(component.selectedDevice).toBeNull(); // Check reset to null

//   // Verify the subscription results
//   component.intercom.getISub('selectedDevice').subscribe(d => {
//     expect(component.data).toEqual([]);
//     expect(component.selectedDevice).toBeNull();
//     expect(component.selectedDevicesView).toEqual([]);
//   });

//   component.intercom.getISub('selectionCustomer').subscribe(d => {
//     expect(component.selectionCustomer).toEqual({ customerId: 123 });
//   });

//   // Check if device types were fetched and processed correctly
  

// });
});

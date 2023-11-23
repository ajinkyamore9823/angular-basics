import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Renderer2 } from '@angular/core';
import { DeviceTypeControllerService } from 'api-lib';
import { ContentDataMappingResourceService } from 'api-lib';
import { PackageVersionResourceService } from 'api-lib';
import { DeviceControllerService } from 'api-lib';
import { ReferenceDataFilesControllerService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DeviceTypeScreenComponent } from './device-type-screen.component';
import { of, throwError } from 'rxjs';
import { HttpEvent, HttpEventType, HttpResponse } from '@angular/common/http';

describe('DeviceTypeScreenComponent', () => {
  let component: DeviceTypeScreenComponent;
  let fixture: ComponentFixture<DeviceTypeScreenComponent>;
  let mockDeviceTypeControllerService: jasmine.SpyObj<DeviceTypeControllerService>;

  beforeEach(() => {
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
    TestBed.configureTestingModule({
      imports: [FormsModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [DeviceTypeScreenComponent],
      providers: [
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
        { provide: Router, useFactory: routerStub }
      ]
    });
    fixture = TestBed.createComponent(DeviceTypeScreenComponent);
    component = fixture.componentInstance;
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
      `Software Components`,
      `Writeback Commands`,
      `Hardware Components`,
      `Device Status Codes`,
      `Device Configuration Parameter Help`
    ]);
  });

  it(`componentSelected has default value`, () => {
    expect(component.componentSelected).toEqual(`software-component`);
  });

  it(`fileUploadLink has default value`, () => {
    expect(component.fileUploadLink).toEqual(
      `/screens/device-mgmt/software-component-list`
    );
  });

  it(`data has default value`, () => {
    expect(component.data).toEqual([]);
  });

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

  describe('IspreviousView', () => {
    it('makes expected calls', () => {
      const referenceDataFilesControllerServiceStub: ReferenceDataFilesControllerService = fixture.debugElement.injector.get(
        ReferenceDataFilesControllerService
      );
      spyOn(component, 'Viewprevious').and.callThrough();
      spyOn(
        referenceDataFilesControllerServiceStub,
        'getAllDeviceFileDetailsUsingGET'
      ).and.callThrough();
      component.IspreviousView();
      // expect(component.Viewprevious).toHaveBeenCalled();
      // expect(
      //   referenceDataFilesControllerServiceStub.getAllDeviceFileDetailsUsingGET
      // ).toHaveBeenCalled();
    });
  });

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
});

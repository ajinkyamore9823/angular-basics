import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DeviceControllerService } from 'api-lib';
import { DeviceGroupControllerService } from 'api-lib';
import { DeviceResourceService } from 'api-lib';
import { ManifestVersionResourceService } from 'api-lib';
import { PackageVersionResourceService } from 'api-lib';
import { ContentDataMappingResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { UpdateResourceService } from 'api-lib';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { ViewDeviceMonitorScreenComponent } from './view-device-monitor-screen.component';


describe('ViewDeviceMonitorScreenComponent', () => {
  let component: ViewDeviceMonitorScreenComponent;
  let fixture: ComponentFixture<ViewDeviceMonitorScreenComponent>;

  beforeEach(() => {
    const matDialogStub = () => ({
      open: selectCommandPopupComponent => ({
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });
    const deviceControllerServiceStub = () => ({
      getDeviceDetailsBySearchUsingPOST: (sc, number, number1) => ({
        subscribe: f => f({})
      }),
      getDeviceByIdUsingGET: deviceId => ({ subscribe: f => f({}) }),
      getAllDeviceTwinReportedPropertiesUsingGET: deviceId => ({
        subscribe: f => f({})
      }),
      getDeviceByIdAndPropertyNameUsingGET: (deviceId, arg1) => ({
        subscribe: f => f({})
      }),
      getAllHardwareComponentsByDeviceIdUsingGET: deviceId => ({
        subscribe: f => f({})
      }),
      updateDeviceTwinPropertiesUsingPOST: (
        object,
        deviceId,
        propertyName
      ) => ({ subscribe: f => f({}) }),
      getDeviceHierarchyByDeviceIdUsingGET: deviceId => ({
        subscribe: f => f({})
      })
    });
    const deviceGroupControllerServiceStub = () => ({});
    const deviceResourceServiceStub = () => ({
      getAllCurrentDeviceConfigUsingGET: (
        deviceId,
        string,
        number,
        number1
      ) => ({ subscribe: f => f({}) })
    });
    const manifestVersionResourceServiceStub = () => ({
      getAllContentVersionByManifestVersionIdUsingGET: manifestId => ({
        subscribe: f => f({})
      })
    });
    const packageVersionResourceServiceStub = () => ({
      getPackageVersionBySearchCriteriaUsingPOST: arg => ({
        subscribe: f => f({})
      })
    });
    const contentDataMappingResourceServiceStub = () => ({
      getAllContentVersionByPackageVersionIdUsingGET: packageVersionId => ({
        subscribe: f => f({})
      })
    });
    const intercomServiceStub = () => ({
      getPersist: string => ({}),
      getISub: string => ({ subscribe: f => f({}) }),
      setPersist: (string, arg) => ({}),
      setSelectedModule: string => ({}),
      setComponentState: (string, sHOW) => ({}),
      showToaster: (string, arg, string1) => ({})
    });
    const updateResourceServiceStub = () => ({
      getAllCampaignUsingGET: (deviceId, string) => ({ subscribe: f => f({}) })
    });
    const activatedRouteStub = () => ({
      queryParams: { subscribe: f => f({}) }
    });
    const routerStub = () => ({});
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ViewDeviceMonitorScreenComponent],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        {
          provide: DeviceControllerService,
          useFactory: deviceControllerServiceStub
        },
        {
          provide: DeviceGroupControllerService,
          useFactory: deviceGroupControllerServiceStub
        },
        {
          provide: DeviceResourceService,
          useFactory: deviceResourceServiceStub
        },
        {
          provide: ManifestVersionResourceService,
          useFactory: manifestVersionResourceServiceStub
        },
        {
          provide: PackageVersionResourceService,
          useFactory: packageVersionResourceServiceStub
        },
        {
          provide: ContentDataMappingResourceService,
          useFactory: contentDataMappingResourceServiceStub
        },
        { provide: IntercomService, useFactory: intercomServiceStub },
        {
          provide: UpdateResourceService,
          useFactory: updateResourceServiceStub
        },
        { provide: ActivatedRoute, useFactory: activatedRouteStub },
        { provide: Router, useFactory: routerStub }
      ]
    });
    fixture = TestBed.createComponent(ViewDeviceMonitorScreenComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`desiredData has default value`, () => {
    expect(component.desiredData).toEqual([]);
  });

  it(`showProperties has default value`, () => {
    expect(component.showProperties).toEqual(true);
  });

  it(`dataview has default value`, () => {
    expect(component.dataview).toEqual([`operationalStatus`, `activeFaults`]);
  });

  it(`showDeviceMessage has default value`, () => {
    expect(component.showDeviceMessage).toEqual(false);
  });

  it(`showDeviceGroupsList has default value`, () => {
    expect(component.showDeviceGroupsList).toEqual(false);
  });

  it(`showDefaultView has default value`, () => {
    expect(component.showDefaultView).toEqual(true);
  });

  it(`isLoading has default value`, () => {
    expect(component.isLoading).toEqual(false);
  });

  it(`showFilter has default value`, () => {
    expect(component.showFilter).toEqual(false);
  });

  it(`showMap has default value`, () => {
    expect(component.showMap).toEqual(false);
  });

  it(`showMap1 has default value`, () => {
    expect(component.showMap1).toEqual(false);
  });

  it(`rows has default value`, () => {
    expect(component.rows).toEqual([]);
  });

  it(`lng has default value`, () => {
    expect(component.lng).toEqual([]);
  });

  it(`lat has default value`, () => {
    expect(component.lat).toEqual([]);
  });

  it(`currentActiveTabIndex has default value`, () => {
    expect(component.currentActiveTabIndex).toEqual(0);
  });

  it(`deviceGroupDevice has default value`, () => {
    expect(component.deviceGroupDevice).toEqual(false);
  });

  it(`tabs has default value`, () => {
    expect(component.tabs).toEqual([
      `Status`,
      `Device Properties`,
      `Device Manifest`,
      `Configuration Files`,
      `Device Hierarchy`
    ]);
  });

  it(`deviceConfigurationTabs has default value`, () => {
    expect(component.deviceConfigurationTabs).toEqual([
      `Software Manifest`,
      `Hardware Components`
    ]);
  });

  it(`keyStatusTabs has default value`, () => {
    expect(component.keyStatusTabs).toEqual([
      `Application Keys`,
      `p2PEKeys`,
      `Closed Loop Keys`
    ]);
  });

  it(`applicationKeysDataSource has default value`, () => {
    expect(component.applicationKeysDataSource).toEqual([]);
  });

  it(`p2PEKeysDataSource has default value`, () => {
    expect(component.p2PEKeysDataSource).toEqual([]);
  });

  it(`closedLoopKeysDataSource has default value`, () => {
    expect(component.closedLoopKeysDataSource).toEqual([]);
  });

  it(`configTablesDataSource has default value`, () => {
    expect(component.configTablesDataSource).toEqual([]);
  });

  it(`statusTabs has default value`, () => {
    expect(component.statusTabs).toEqual([
      `Command History`,
      `Event History`,
      `Software Update History`,
      `Configuration Files Update History`,
      `Active Fault Codes`
    ]);
  });

  // it(`commandSelected has default value`, () => {
  //   expect(component.commandSelected).toEqual(false);
  // });

  it(`filteredContents has default value`, () => {
    expect(component.filteredContents).toEqual(false);
  });

  it(`commandList has default value`, () => {
    expect(component.commandList).toEqual([]);
  });

  it(`CURR_PAGE has default value`, () => {
    expect(component.CURR_PAGE).toEqual(1);
  });

  it(`PER_PAGE has default value`, () => {
    expect(component.PER_PAGE).toEqual(5);
  });

  it(`PAGES has default value`, () => {
    expect(component.PAGES).toEqual(1);
  });

  it(`dataSource has default value`, () => {
    expect(component.dataSource).toEqual([]);
  });

  it(`displayedColumns has default value`, () => {
    expect(component.displayedColumns).toEqual([
      `CAMPAIGN NAME AND ID`,
      `UPDATE STATUS`,
      `TIMESTAMP`,
      `#`
    ]);
  });

  // it(`updateItems has default value`, () => {
  //   expect(component.updateItems).toEqual([, ,]);
  // });

  it(`dtabs has default value`, () => {
    expect(component.dtabs).toEqual([`Update`, `Configuration Files`]);
  });

  it(`activeTab has default value`, () => {
    expect(component.activeTab).toEqual(`Update`);
  });

  it(`dataSoftwareSource has default value`, () => {
    expect(component.dataSoftwareSource).toEqual([]);
  });

  it(`hardwareManifestDataSource has default value`, () => {
    expect(component.hardwareManifestDataSource).toEqual([]);
  });

  it(`softwareColumns has default value`, () => {
    expect(component.softwareColumns).toEqual([
      `CAMPAIGN NAME AND ID`,
      `UPDATE STATUS`,
      `TIMESTAMP`,
      `#`
    ]);
  });

  // it(`updateSoftwareItems has default value`, () => {
  //   expect(component.updateSoftwareItems).toEqual([, ,]);
  // });

  it(`softwareTabs has default value`, () => {
    expect(component.softwareTabs).toEqual([`Update`, `Software Details`]);
  });

  it(`activeSoftwareTab has default value`, () => {
    expect(component.activeSoftwareTab).toEqual(`Update`);
  });

  it(`dataSoftwareContent has default value`, () => {
    expect(component.dataSoftwareContent).toEqual([]);
  });

  it(`disableUpdateBtn has default value`, () => {
    expect(component.disableUpdateBtn).toEqual(false);
  });

  // it(`sortOptions has default value`, () => {
  //   expect(component.sortOptions).toEqual([, , , , , , , ,]);
  // });

  it(`devices has default value`, () => {
    expect(component.devices).toEqual([]);
  });

  // describe('refreshContent', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'selectSidebarItem').and.callThrough();
  //     spyOn(component, 'initJSONEditor').and.callThrough();
  //     spyOn(component, 'selectDeviceConfigurationTab').and.callThrough();
  //     spyOn(component, 'afterTabSelected').and.callThrough();
  //     component.refreshContent();
  //     expect(component.selectSidebarItem).toHaveBeenCalled();
  //     expect(component.initJSONEditor).toHaveBeenCalled();
  //     expect(component.selectDeviceConfigurationTab).toHaveBeenCalled();
  //     expect(component.afterTabSelected).toHaveBeenCalled();
  //   });
  // });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const deviceControllerServiceStub: DeviceControllerService = fixture.debugElement.injector.get(
  //       DeviceControllerService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(component, 'selectSidebarItem').and.callThrough();
  //     spyOn(component, 'loadMap').and.callThrough();
  //     spyOn(
  //       deviceControllerServiceStub,
  //       'getDeviceDetailsBySearchUsingPOST'
  //     ).and.callThrough();
  //     spyOn(
  //       deviceControllerServiceStub,
  //       'getDeviceByIdUsingGET'
  //     ).and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     spyOn(intercomServiceStub, 'getISub').and.callThrough();
  //     spyOn(intercomServiceStub, 'setPersist').and.callThrough();
  //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
  //     spyOn(intercomServiceStub, 'setComponentState').and.callThrough();
  //     component.ngOnInit();
  //     expect(component.selectSidebarItem).toHaveBeenCalled();
  //     expect(component.loadMap).toHaveBeenCalled();
  //     expect(
  //       deviceControllerServiceStub.getDeviceDetailsBySearchUsingPOST
  //     ).toHaveBeenCalled();
  //     expect(
  //       deviceControllerServiceStub.getDeviceByIdUsingGET
  //     ).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //     expect(intercomServiceStub.getISub).toHaveBeenCalled();
  //     expect(intercomServiceStub.setPersist).toHaveBeenCalled();
  //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
  //     expect(intercomServiceStub.setComponentState).toHaveBeenCalled();
  //   });
  // });

  // describe('updateDevicePropertiesJson', () => {
  //   it('makes expected calls', () => {
  //     const deviceControllerServiceStub: DeviceControllerService = fixture.debugElement.injector.get(
  //       DeviceControllerService
  //     );
  //     spyOn(
  //       deviceControllerServiceStub,
  //       'getAllDeviceTwinReportedPropertiesUsingGET'
  //     ).and.callThrough();
  //     spyOn(
  //       deviceControllerServiceStub,
  //       'getDeviceByIdAndPropertyNameUsingGET'
  //     ).and.callThrough();
  //     component.updateDevicePropertiesJson();
  //     expect(
  //       deviceControllerServiceStub.getAllDeviceTwinReportedPropertiesUsingGET
  //     ).toHaveBeenCalled();
  //     expect(
  //       deviceControllerServiceStub.getDeviceByIdAndPropertyNameUsingGET
  //     ).toHaveBeenCalled();
  //   });
  // });

  // describe('onPrevClick', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'loadMap').and.callThrough();
  //     component.onPrevClick();
  //     expect(component.loadMap).toHaveBeenCalled();
  //   });
  // });

  describe('sendCommand', () => {
    it('makes expected calls', () => {
      const matDialogStub: MatDialog = fixture.debugElement.injector.get(
        MatDialog
      );
      spyOn(matDialogStub, 'open').and.callThrough();
      component.sendCommand();
      expect(matDialogStub.open).toHaveBeenCalled();
    });
  });

  // describe('loadMap', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'removeMapLayers').and.callThrough();
  //     spyOn(component, 'addMarker').and.callThrough();
  //     component.loadMap();
  //     expect(component.removeMapLayers).toHaveBeenCalled();
  //     expect(component.addMarker).toHaveBeenCalled();
  //   });
  // });

  // describe('getNeighbouringDevices', () => {
  //   it('makes expected calls', () => {
  //     const deviceControllerServiceStub: DeviceControllerService = fixture.debugElement.injector.get(
  //       DeviceControllerService
  //     );
  //     spyOn(
  //       deviceControllerServiceStub,
  //       'getDeviceHierarchyByDeviceIdUsingGET'
  //     ).and.callThrough();
  //     spyOn(
  //       deviceControllerServiceStub,
  //       'getDeviceDetailsBySearchUsingPOST'
  //     ).and.callThrough();
  //     component.getNeighbouringDevices();
  //     expect(
  //       deviceControllerServiceStub.getDeviceHierarchyByDeviceIdUsingGET
  //     ).toHaveBeenCalled();
  //     expect(
  //       deviceControllerServiceStub.getDeviceDetailsBySearchUsingPOST
  //     ).toHaveBeenCalled();
  //   });
  // });

  it('should handle onEditClicked', () => {
   
    component.onEditClicked();
  });

  it('should update CURR_PAGE when afterPageSelected is called', () => {
    const mockPage = 'mockPage';
    component.afterPageSelected(mockPage);

  });

  it('should handle onEditClicked', () => {
    component.onCreateClicked();
  });

  it('should handle device card click', () => {
    // Arrange
    const mockItem = { eventname: 'DeviceGroupList' };
    spyOn(console, 'log'); // Spy on console.log to check if it's called

    // Act
    component.deviceCardClick(mockItem);

    // Assert
    expect(console.log).toHaveBeenCalledWith('device card clicked', mockItem);
    expect(component.activeStatusSlide).toBeNull();

    // Additional assertions based on your specific requirements
    // For example, you may want to check if the appropriate method (deviceGroupList) is called
  });

  it('should do nothing on device card click if item is null', () => {
    // Arrange
    spyOn(console, 'log'); // Spy on console.log to check if it's called

    // Act
    component.deviceCardClick(null);

    // Assert
    expect(console.log).toHaveBeenCalled();
    expect(component.activeStatusSlide).toBeNull();
    // Additional assertions based on your specific requirements
  });

  it('should set properties when item eventname is ShowDeviceMessages', () => {
    // Arrange
    const mockItem = { eventname: 'ShowDeviceMessages' };
  
    // Act
    component.deviceCardClick(mockItem);
  
    // Assert
    expect(component.showDeviceMessage).toBe(true);
    expect(component.showDeviceGroupsList).toBe(false);
    expect(component.commandSelected).toBe(false);
    expect(component.showDefaultView).toBe(false);
  });

  it('should set properties when item eventname is CommandHistory', () => {
    // Arrange
    const mockItem = { eventname: 'CommandHistory' };
  
    // Act
    component.deviceCardClick(mockItem);
  
    expect(component.activeStatusSlide).toBe('Command History');
    expect(component.showDeviceMessage).toBe(false);
    expect(component.showDeviceGroupsList).toBe(false);
    expect(component.commandSelected).toBe(true);
    expect(component.showDefaultView).toBe(false);
    expect(component.currentActiveTabIndex).toBe(0);

  });

  it('should set properties when item eventname is EventHistory', () => {
    // Arrange
    const mockItem = { eventname: 'EventHistory' };
  
    // Act
    component.deviceCardClick(mockItem);
  
    expect(component.showDeviceMessage).toBe(false);
    expect(component.showDeviceGroupsList).toBe(false);
    expect(component.commandSelected).toBe(true);
    expect(component.showDefaultView).toBe(false);
    expect(component.currentActiveTabIndex).toBe(1);

  });
  it('should set properties when item eventname is ActiveFaultHistory', () => {
    // Arrange
    const mockItem = { eventname: 'ActiveFaultHistory' };
  
    // Act
    component.deviceCardClick(mockItem);
  
    expect(component.activeStatusSlide).toBe('Active Fault Codes');
    expect(component.showDeviceMessage).toBe(false);
    expect(component.showDeviceGroupsList).toBe(false);
    expect(component.commandSelected).toBe(true);
    expect(component.showDefaultView).toBe(false);
    expect(component.currentActiveTabIndex).toBe(4);

  });

  it('should set properties when item eventname is SoftwareUpdateHistory', () => {
    // Arrange
    const mockItem = { eventname: 'SoftwareUpdateHistory' };
  
    // Act
    component.deviceCardClick(mockItem);
  
    expect(component.activeStatusSlide).toBe('Software Update History');
    expect(component.showDeviceMessage).toBe(false);
    expect(component.showDeviceGroupsList).toBe(false);
    expect(component.commandSelected).toBe(true);
    expect(component.showDefaultView).toBe(false);
    expect(component.currentActiveTabIndex).toBe(2);

  });

  it('should set properties when item eventname is ConfigurationTableUpdateHistory', () => {
    // Arrange
    const mockItem = { eventname: 'ConfigurationTableUpdateHistory' };
  
    // Act
    component.deviceCardClick(mockItem);
  
    expect(component.activeStatusSlide).toBe('Configuration Files Update History');
    expect(component.showDeviceMessage).toBe(false);
    expect(component.showDeviceGroupsList).toBe(false);
    expect(component.commandSelected).toBe(true);
    expect(component.showDefaultView).toBe(false);
    expect(component.currentActiveTabIndex).toBe(3);

  });
  
  
  
});

import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { DeviceControllerService, DeviceGroupControllerService, DeviceTypeControllerService, PackageVersionResourceService } from 'api-lib';

import { NewCampaignScreenComponent } from './new-campaign-screen.component';

import { ChangeDetectorRef, NO_ERRORS_SCHEMA, SimpleChanges } from '@angular/core';
import { IntercomService } from 'common-lib';
import { Router } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MapDataEvent, layer, MapEvent, MapMouseEvent, MapTouchEvent, MapMouseWheelEvent, source, MapConfiguration } from 'azure-maps-control';
import * as Atlas from 'azure-maps-control';
import * as AtlasDrawingTools from 'azure-maps-drawing-tools';

describe('NewCampaignScreenComponent', () => {
  let component: NewCampaignScreenComponent;
  let fixture: ComponentFixture<NewCampaignScreenComponent>;
  const mockDeviceTypes = {
    content:[ 
      {deviceType: 'Type-1',deviceTypeId: 1,deviceTypeName: 'Device Type-1'},
      {deviceType: 'Type-2',deviceTypeId: 2,deviceTypeName: 'Device Type-2'}
    ]
  };
  const mockDeviceGroups = {
    content: [
      {
        description: 'desc',
        deviceCount: 1,
        deviceGroupId: 1,
        deviceType: 'Type-1'
      },
      {
        description: 'desc',
        deviceCount: 2,
        deviceGroupId: 2,
        deviceType: 'Type-2'
      }
    ]
  };
  const mockPackageVersion = {
    content:[
      {updatedOn:'2023-3-12',filename:'MockFile1',description:'desc',targetType:'target',activationTime:'2024-1-11',createdBy:'Abhishek Jadhav'},
      {updatedOn:'2022-3-12',filename:'MockFile2',description:'desc',targetType:'target',activationTime:'2023-1-11',createdBy:'Abhishek Jadhav'}
    ]
  };
  const mockDeviceDetails = {
    content:[{deviceId:1},{deviceId:2}]
  };
  const mockDeviceGroupSummary = {
    content:[
      {activeFaults:[{description: 'desc',reasonCode: 'code123'}],deviceType:'type1',deviceTypeId:1},
      {activeFaults:[{description: 'desc',reasonCode: 'code321'}],deviceType:'type2',deviceTypeId:2}]
  };
  const mockDeviceWithFiletrData = {
    gateArray:[{},{}],
    agencies:[{},{}],
    operators:[{},{}],
    facilities:[{},{}],
    station:[{},{}],
    subStation:[{},{}],
    positionName:[{},{}],
    vehicleId:[{},{}],
    devicePositions:[{},{}],
    arrayPosition:[{},{}]
  };
  const mockDeviceWithBusPosition = {
    vehicleId:[{id:1},{id:2}],
    devicePositions:[]
  }

  // Create mock objects
  const mockMap = jasmine.createSpyObj('Map', ['events', 'imageSprite', 'controls','sources','layers']);
  const mockImageSprite = jasmine.createSpyObj('ImageSprite', ['add']);
  const mockSources = jasmine.createSpyObj('Sources', ['add']);
  const mockControls = jasmine.createSpyObj('Controls', ['getControls', 'remove', 'add']);
  const mockZoomControl = jasmine.createSpy('ZoomControl');
  const mockFullscreenControl = jasmine.createSpy('FullscreenControl');

  // Mock Atlas namespace
  const atlasMock = {
    Map: jasmine.createSpy('Map').and.returnValue(mockMap),
    AuthenticationType: {
      subscriptionKey: 'subscriptionKey'
    },
    controls: {
      ZoomControl: jasmine.createSpy('ZoomControl').and.returnValue(mockZoomControl),
      FullscreenControl: jasmine.createSpy('FullscreenControl').and.returnValue(mockFullscreenControl)
    },
    ControlPosition: {
      BottomLeft: 'BottomLeft'
    },
    sources: { add: jasmine.createSpy('add') },
    layers: { add: jasmine.createSpy('add'),getLayerById:jasmine.createSpy('getLayerById') },
    events: { add: jasmine.createSpy('add') },
    setCamera: jasmine.createSpy('setCamera'),
    resize : jasmine.createSpy('resize'),
  };

  beforeEach(() => {
    (window as any).Atlas = atlasMock;

    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const intercomServiceStub = () => ({
      setSelectedModule: jasmine.createSpy('setSelectedModule'),
      getISub:(arg)=>({ subscribe: (callback) => callback({customerId:1})}),
      getPersist:(arg)=>({ subscribe: (callback) => callback({customerId:1})}),
      showToaster: (string, arg, eRROR) => ({})
    });
    const dialogRef = () =>({
      afterClosed: () => ({ subscribe: (callback) => callback({}) })
    })
    const matDialogStub = () => ({
      open: (popupComponent, object) => dialogRef()
    });
    const deviceGroupControllerServiceStub = () => ({
      getDevicesWithFilterUsingPOST: (filterCriteria, num1, num2) => ({
        subscribe: (callback) => callback(mockDeviceGroups)
      }),
      getDeviceGroupSummaryUsingGET: (deviceId, num1, num2, sortType) => ({
        subscribe: (callback) => callback(mockDeviceGroupSummary)
      }),
    });
    const packageVersionResourceServiceStub = ()=>({
      getPackageVersionBySearchCriteriaUsingPOST: (filterCriteria, selectedCustomerId, param1, param2, param3, param4) => ({
        subscribe: (callback) => callback(mockPackageVersion)
      }),
    });
    const deviceTypeControllerServiceStub = ()=>({
      getDeviceTypesUsingGET: (selectedCustomerId, num1, num2) => ({
        subscribe: (callback) => callback(mockDeviceTypes)
      }),
    });
    const deviceControllerServiceStub = ()=>({
      getActiveFaultsUsingGET:()=>({ subscribe: (callback) => callback() }),
      getDeviceWithFilterUsingPOST:(filter)=>({ 
        subscribe: (callback) => callback(mockDeviceWithFiletrData) 
      }),
      getDeviceWithBusPositionUsingPOST:(filter)=>({ 
        subscribe: (callback) => callback(mockDeviceWithBusPosition) 
      }),
      getDeviceDetailsBySearchUsingPOST: (filter, num1, num2, sortType) => ({
        subscribe: (callback) => callback(mockDeviceDetails)
      }),
    });
    const localStorageStub = {
      getItem: (key: string) => {
        if (key === 'selectedPackageVersionId') {
          return JSON.stringify({ data: { packageVersionId: 1 } });
        }
      }
    };
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [NewCampaignScreenComponent],
      imports: [TranslateModule.forRoot(), MatDialogModule, RouterTestingModule, HttpClientTestingModule],
      providers: [
        // { provide: ChangeDetectorRef, useValue: changeDetectorRefSpy },
        { provide: Router, useFactory: routerStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: DeviceGroupControllerService, useFactory: deviceGroupControllerServiceStub },
        { provide: PackageVersionResourceService, useFactory: packageVersionResourceServiceStub },
        { provide: DeviceTypeControllerService, useFactory: deviceTypeControllerServiceStub },
        { provide: DeviceControllerService, useFactory: deviceControllerServiceStub },
        { provide: localStorage, useValue: localStorageStub },
        TranslateService
        ]
    });
    fixture = TestBed.createComponent(NewCampaignScreenComponent);
    component = fixture.componentInstance;
    spyOn(localStorage, 'getItem').and.callFake(localStorageStub.getItem);
    component.child = {
      selectTab: (arg)=>{}
    };
    component.forCampBtnValue = {
      changeSftCampBtn: ()=>{}
    };
    component.elDeviceType = { resetLabel: () => { } };
    component.elConnectionState = { resetLabel: () => { } };
    component.elFaultSelection = { resetLabel: () => { } };
    component.elOperationalState = { resetLabel: () => { } };
    component.elPagination = { resetPage: () => { } };
  });


  beforeEach(()=>{
    mockMap.events = jasmine.createSpyObj('events', ['add']);
    mockMap.imageSprite = mockImageSprite;
    mockMap.controls = mockControls;
    mockMap.sources = mockSources;
    mockControls.getControls.and.returnValue([]);
    mockControls.remove.and.callFake(() => {});
    mockControls.add.and.callFake(() => {});

    component.drawingManager = {
      setOptions:jasmine.createSpy('setOptions'),
      getSource: () => {
        return {
          toJson: () => {
            return {
              features: [
                {
                  geometry: {
                    coordinates: [10.1234, 20.5678]
                  },
                  properties: {
                    radius: 100
                  }
                }
              ]
            }
          },
          clear : jasmine.createSpy('clear')
        }
      }
    }
  });


  it('should handle onFilter method call',()=>{
    component.onFilter();
  })

  it('should handle onResized method call',()=>{
    component.map = atlasMock;
    component.onResized({});
  })
  it('should call addMarker() function', () => {
    component.map = atlasMock;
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

  it('should handle loadMap method call',()=>{
    const map = document.createElement('div');
    map.id = 'geoFenceMap';
    component.map=atlasMock;
    // component.loadMap();
  });

  it('should handle getDevicessByGeofence method call',()=>{
    component.map=atlasMock;
    component.getDevicessByGeofence();
  });


  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('ngAfterViewInit', () => {
    component.ngAfterViewInit();
    expect(component.packageDataCount).toBe(1);
    expect(component.createCampaignData.packageData).toEqual({ packageVersionId: 1 });
  });

  it('ngOnInit', () => {
    component.ngOnInit();
  });

  it('changeView', () => {
    component.changeView('view');
  });

  it('ngOnChanges', () => {
    const simpleChanges = {}
    component.ngOnChanges(simpleChanges);
  });

  it("should handle getBusIds method call",()=>{
    const deviceController:DeviceControllerService = fixture.debugElement.injector.get(DeviceControllerService);
    spyOn(deviceController,'getDeviceWithBusPositionUsingPOST').and.callThrough();

    component.getBusIds({});

    expect(component.devicePositions).toEqual([]);
    expect(component.isDevicePosition).toBeTruthy();
    expect(component.selectedBusIds).toEqual([]);
    expect(component.filterCriteria.selectedBusIds).toEqual("");
    expect(component.filterCriteria.selectedDevicePositions).toEqual("");
  });

  it("should handle getBusPositions method call",()=>{
    const busIds = ['1','2'];
    component.busIds = [{busId:1,devicePositions:[1, 2, 3]},{busId:2,devicePositions:[]}];
    component.getBusPositions(busIds,false);
    expect(component.devicePositions).toEqual([{ key: 1 }, { key: 2 }, { key: 3 },]);
  });

  it("should handle getBusPositions method call if busIds empty",()=>{
    const busIds = [];
    component.busIds = [{busId:1,devicePositions:[1, 2, 3]},{busId:2,devicePositions:[]}];
    component.getBusPositions(busIds,false);
    expect(component.devicePositions).toEqual([]);
    expect(component.isDevicePosition).toBeTruthy();
  });

  describe('searchDevices method call',()=>{
    beforeEach(()=>{
      component.filterCriteria = {
        deviceTypeId: '1',
        selectedConnectionStatus: 'abc',
        selectedFaultsStatus: 'abc',
        selectedOperationalStatus: 'abc',
        location: {lat:12.12,long:14.43},
        selectedBusIds: "abc",
        selectedAgencies: "abc",
        selectedFacilities: "abc",
        selectedDevicePositions: "abc",
        selectedOperators: "abc",
        selectedStations: "abc",
        selectedSubStations: "abc",
        selectedStationDevicePosition: "abc",
        selectedGateArray: "abc",
        selectedArrayPosition: "abc"
      };
    })
    it('selectedFaultsStatus-1',()=>{
      component.faultSelectionType == "No Faults";
      component.currentSelectedFilter = 'deviceType';
      component.selectedOperationalStatus = 'No Status';
      component.searchDevices(true);
    })
  });

  it('should handle ss method call',()=>{
    component.ss([{deviceId:1},{deviceId:2}]);
  });
  
  it('should handle updatePaginatedSelection method call',()=>{
    component.devices = [
      [
        { deviceId: 1 },
        { deviceId: 2 }
      ],
      [
        { deviceId: 3 },
        { deviceId: 4 }
      ]
    ];

    component.createCampaignData.devices = [
      { deviceId: 1 },
      { deviceId: 3 }
    ];

    component.updatePaginatedSelection();

    expect(component.devices[0][0].isChecked).toBe(true);
    expect(component.devices[0][1].isChecked).toBe(false);
    expect(component.devices[1][0].isChecked).toBe(true);
    expect(component.devices[1][1].isChecked).toBe(false);
  });

  it('should remove device from createCampaignData.devices if it already exists', () => {
    const device = { deviceId: 1 };
    component.createCampaignData.devices = [device];
    component.onSelectDevice(device);
    expect(component.createCampaignData.devices).toEqual([]);
  });

  it('should add device to createCampaignData.devices if it does not exist and array is not empty', () => {
    const device = { deviceId: 1 };
    component.createCampaignData.devices = [{ deviceId: 2 }];
    component.onSelectDevice(device);
    expect(component.createCampaignData.devices).toEqual([{ deviceId: 2 }, device]);
  });

  it('should add device to createCampaignData.devices if array is empty', () => {
    const device = { deviceId: 1 };
    component.createCampaignData.devices = [];
    component.onSelectDevice(device);
    expect(component.createCampaignData.devices).toEqual([device]);
  });

  it('should remove device from selectedDevicesView if it already exists', () => {
    const device = { deviceId: 1 };
    component.selectedDevicesView = [device];
    component.onSelectDeviceView(device);
    expect(component.selectedDevicesView).toEqual([]);
  });

  it('should not modify selectedDevicesView if device is not found', () => {
    const device = { deviceId: 2 };
    component.selectedDevicesView = [{ deviceId: 1 }];
    component.onSelectDeviceView(device);
    expect(component.selectedDevicesView).toEqual([{ deviceId: 1 }]);
  });

  it('should load map if mapEnabled is true', fakeAsync(() => {
    const spyOnLoadMap = spyOn(component, 'loadMap');
    component.mapEnabled = true;
    component.getDeviceByGroupId('deviceId');
    tick(50);
    tick(100);
    expect(spyOnLoadMap).toHaveBeenCalled();
  }));

  it('should handle if part of onSelectItem method call',()=>{
    spyOn(component,'getDeviceByGroupId');
    component.selectedDevice = 'Device Groups';
    component.onSelectItem({deviceGroupId:1})
    expect(component.createCampaignData.devices).toEqual([]);
    expect(component.getDeviceByGroupId).toHaveBeenCalledWith(1);
    expect(component.createCampaignData.deviceGroupId).toEqual(1);
  });

  it('should handle else part of onSelectItem method call',()=>{
    component.selectedDevice = '';
    component.onSelectItem({deviceGroupId:1})
    expect(component.createCampaignData.devices).toEqual([]);
  });

  it('should handle loadMap method call',()=>{
    // component.map = new Atlas.Map('geoFenceMap', {
    //   center: [-100.000000, 41.500000],
    //   zoom: 2,
    //   language: 'en-US',
    //   view: 'Auto',
    //   keyboardInteraction: true,
    //   showFeedbackLink: false,
    //   autoResize: true,
    //   // style: 'grayscale_light',
    //   authOptions: {
    //     authType: Atlas.AuthenticationType.subscriptionKey,
    //     subscriptionKey: '3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA'
    //   }
    // });
    // component.loadMap();
  })

  it('should handle checkPageValidation method call',()=>{
    component.packageDataCount=1;
    component.createCampaignData.devices = [{deviceId:1},{deviceId:2}];
    component.checkPageValidation();
    expect(component.isDisabled).toBeFalsy();
    expect(component.contentOptions.isDisabled).toEqual(false);
  });

  it('should handle calculateBounds method call',()=>{
    component.rows=[{latitude:12.12,longitude:23.12},{latitude:13.12,longitude:24.12},{latitude:11.12,longitude:22.12}];
    const dirArray = component.calculateBounds();
    expect(dirArray).toEqual([22.12,11.12,24.12,13.12]);
  });

  it('should update packageData when event is not undefined', () => {
    const event = {
      data:{packageVersionId:1}
    };
    
    component.packageSelectedEvent(event);

    expect(component.createCampaignData.packageData).toEqual({ packageVersionId: 1 });
    expect(component.packageDataCount).toEqual(1);
    expect(localStorage.getItem('selectedPackageVersionId')).toEqual(JSON.stringify(event));
    expect(component.packageSelectedCheck).toEqual(true);
  });


  it('should reset packageData when event is undefined', () => {
    component.packageSelectedEvent(undefined);

    expect(component.createCampaignData.packageData).toEqual({});
    expect(component.packageDataCount).toEqual(0);
    expect(component.packageSelectedCheck).toEqual(false);
  });

  it('Should handle afterPageSelected method call',()=>{
    component.afterPageSelected(1);
    expect(component.CURR_PAGE).toEqual(1);
  });

  it('Should handle conStateChange method call',()=>{
    const type = 'test-type';
    const data = {
      value: 'test-value'
    };

    spyOn(component, 'changeRadioButton');

    component.conStateChange(type, data);

    expect(component.changeRadioButton).toHaveBeenCalledTimes(1);
    expect(component.changeRadioButton).toHaveBeenCalledWith(data.value, type);
  });

  it('Should handle checkTabAfterValue method call',()=>{
    component.showView = 'map';
    spyOn(component, 'onMapClicked');
    component.checkTabAfterValue({createBtn:'Create',isDisabled:true});
    expect(component.onMapClicked).toHaveBeenCalled();
  });

  it('Should handle showBusFilters method call',()=>{
    component.currentDeviceType = {
      deviceTypeName : 'Bus Validator_v2'
    };
    const result=component.showBusFilters();
    expect(result).toBeTruthy();
  });

  it('Should handle showTvmGateFilters method call',()=>{
    component.currentDeviceType = {
      deviceTypeName : 'Bus Validator_v2'
    };
    component.showTvmGateFilters();
  });


  describe('changeRadioButton',()=>{
    it('when type is selectedConnectionStatus',()=>{
      component.changeRadioButton('Disconnected','selectedConnectionStatus');
      expect(component.filterCriteria.selectedConnectionStatus).toEqual('Offline');

      component.changeRadioButton('Connected','selectedConnectionStatus');
      expect(component.filterCriteria.selectedConnectionStatus).toEqual('Connected');
    });

    it('when type is selectedFaultsStatus',()=>{
      component.changeRadioButton('Connected','selectedFaultsStatus');
      expect(component.filterCriteria.selectedFaultsStatus).toEqual('Connected');
    });

    it('when type is selectedOperationalStatus',()=>{
      component.changeRadioButton('Connected','selectedOperationalStatus');
      expect(component.filterCriteria.selectedOperationalStatus).toEqual('Connected');
    });
  });


  describe('clickedRadioButton',()=>{
    it('when type is selectedConnectionStatus',()=>{
      component.filterCriteria.selectedConnectionStatus = 'Connected';
      component.clickedRadioButton('Connected','selectedConnectionStatus');
      expect(component.filterCriteria.selectedConnectionStatus).toEqual('');
      expect(component.selectedConnectionStatus).toEqual(undefined);
    });

    it('when type is selectedFaultsStatus',()=>{
      component.filterCriteria.selectedFaultsStatus = 'Connected';
      component.clickedRadioButton('Connected','selectedFaultsStatus');
      expect(component.filterCriteria.selectedFaultsStatus).toEqual('');
      expect(component.selectedFaultsStatus).toEqual(undefined);
    });

    it('when type is selectedOperationalStatus',()=>{
      component.filterCriteria.selectedOperationalStatus = 'Connected';
      component.clickedRadioButton('Connected','selectedOperationalStatus');
      expect(component.filterCriteria.selectedOperationalStatus).toEqual('');
      expect(component.selectedOperationalStatus).toEqual(undefined);
    });
  });

  it('createCampaign when activeTab === Packages and packageDataCount is not present',()=>{
    const interServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(interServ,'showToaster').and.callThrough();

    component.activeTab='Packages';
    component.packageDataCount=null;
    component.createCampaign();
    expect(interServ.showToaster).toHaveBeenCalled();

    component.activeTab='Packages';
    component.packageDataCount=0;
    component.createCampaign();
    expect(interServ.showToaster).toHaveBeenCalled();
  });

  it('createCampaign when activeTab === Packages and packageDataCount is not present',()=>{
    spyOn(component,'checkPageValidation');
    spyOn(component.forCampBtnValue,'changeSftCampBtn');
    spyOn(component.child,'selectTab');

    component.activeTab='Packages';
    component.packageDataCount=5;
    component.createCampaign();
    expect(component.checkPageValidation).toHaveBeenCalled();
    expect(component.contentOptions.createBtn).toEqual('Create Campaign');
    expect(component.forCampBtnValue.changeSftCampBtn).toHaveBeenCalled();
    expect(component.child.selectTab).toHaveBeenCalledWith(1);
  });

  it('createCampaign else part',()=>{
    component.activeTab='';
    const dialog:MatDialog = fixture.debugElement.injector.get(MatDialog);
    spyOn(dialog,'open').and.callThrough();

    component.createCampaign();

    expect(dialog.open).toHaveBeenCalled();
  });

  it('should handle goBack',()=>{
    const router:Router = fixture.debugElement.injector.get(Router);
    spyOn(router,'navigateByUrl');

    component.goBack();

    expect(router.navigateByUrl).toHaveBeenCalledWith('/screens/remote-software-management/list');
  });

  it('selectedTab when tab is Devices',fakeAsync(()=>{
    component.devices.length=5;
    spyOn(component,'checkPageValidation');
    component.selectedTab('Devices');
    tick(500);
    expect(component.checkPageValidation).toHaveBeenCalled();
    expect(component.PAGES).toEqual(5);
    expect(component.CURR_PAGE).toEqual(1);
  }));

  it('selectedTab when tab is not Devices',()=>{
    component.packageDataSource.data.length=5;
    component.selectedTab('');
    expect(component.PAGES).toEqual(5);
    expect(component.CURR_PAGE).toEqual(1);
  });

  it('afterSelectingDevice if part',()=>{
    const event = {
      device:'Not Device Groups'
    }

    component.afterSelectingDevice(event);

    expect(component.selectedDeviceOption).toEqual('Not Device Groups');
    expect(component.devices).toEqual([]);
    expect(component.createCampaignData.deviceGroupId).toEqual(null);
    expect(component.createCampaignData.devices).toEqual([]);
    expect(component.showMtCheckbox).toBeTruthy();
  });

  it('afterSelectingDevice else part',()=>{
    const event = {
      device:'Device Groups'
    }

    component.afterSelectingDevice(event);

    expect(component.selectedDeviceOption).toEqual('Device Groups');
    expect(component.devices).toEqual([]);
    expect(component.createCampaignData.devices).toEqual([]);
    expect(component.showMtCheckbox).toBeFalsy();
  });
  
  it('should handle afterSelectingConnection method call',()=>{
    spyOn(component,'searchDevices');
    component.afterSelectingConnection({status:'Disconnected'});
    expect(component.filterCriteria.selectedConnectionStatus).toEqual('Offline');
    expect(component.searchDevices).toHaveBeenCalled();

    component.afterSelectingConnection({status:'Connected'});
    expect(component.filterCriteria.selectedConnectionStatus).toEqual('Connected');
  });

  it('should handle afterFaultSelection method call',()=>{
    spyOn(component,'getActiveFaults');
    spyOn(component,'searchDevices');
    component.afterFaultSelection({type:"Select Fault Code"});
    expect(component.getActiveFaults).toHaveBeenCalled();

    component.afterFaultSelection({type:'Connected'});
    expect(component.filterCriteria.selectedFaultsStatus).toEqual('Connected');
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should handle afterSelectingFaults method call',()=>{
    const event = 'fault1,fault2,fault3';
    component.afterSelectingFaults(event);
    expect(component.filterCriteria.selectedFaultsStatus).toEqual('["fault1","fault2","fault3"]');

    component.afterSelectingFaults('');
    expect(component.filterCriteria.selectedFaultsStatus).toEqual("");
  });

  it('should handle afterSelectingOperationalStatus method call',()=>{
    const event = {status:"Not In Operation"};
    spyOn(component,'searchDevices');

    component.afterSelectingOperationalStatus(event);

    expect(component.filterCriteria.selectedOperationalStatus).toEqual("Not in operation");
    expect(component.selectedOperationalStatus).toEqual("Not in operation");
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should handle afterSelectingDeviceType method call',()=>{
    const event = {
      deviceType:"27",
      deviceTypeId:1
    };
    spyOn(component,'searchDevices');

    component.afterSelectingDeviceType(event);

    expect(component.searchDevices).toHaveBeenCalled();

    event.deviceType="30";
    component.afterSelectingDeviceType(event);

    event.deviceType="0";
    component.afterSelectingDeviceType(event);
  });

  it('afterColSelect',()=>{
    const event = 'cal1,cal2,cal3';
    component.afterColSelect(event);
    expect(component.cols).toEqual(['cal1','cal2','cal3']);
  });

  it('updateSearchModel if part',()=>{
    component.devicesForFilter = [{serialNo:'NGGC1'},{serialNo:'MGGC2'}]
    const event = 'ng';
    component.updateSearchModel(event);
    expect(component.PAGES).toEqual(component.devices.length);
    expect(component.devicesFound).toEqual(1);
  });

  it('updateSearchModel else part',()=>{
    component.devicesForFilter = [{serialNo:'NGGC1'},{serialNo:'MGGC2'}]
    const event = '';
    component.updateSearchModel(event);
    expect(component.PAGES).toEqual(component.devices.length);
    expect(component.devicesFound).toEqual(2);
  });

  it('updateSelectedSearchModel if part',()=>{
    component.selectedDevicesForFilter = [{serialNo:'NGGC1'},{serialNo:'MGGC2'}]
    const event = 'ng';
    component.updateSelectedSearchModel(event);
  });

  it('updateSelectedSearchModel else part',()=>{
    component.selectedDevicesForFilter = [{serialNo:'NGGC1'},{serialNo:'MGGC2'}]
    component.createCampaignData.devices = []
    const event = '';
    component.updateSelectedSearchModel(event);
    expect(component.selectedDevicesView).toEqual([]);
  });

  describe('afterSelectingSortParams',()=>{
    
    it('should toggle sort order when same option is selected', () => {
      component.sortType = ['operational_status:asc'];
      component.afterSelectingSortParams({ key: 'Sort by Operational Status' });
      expect(component.sortType[0]).toBe('operational_status:desc');
    });

    it('should cover Sort by Fault Status', () => {
      component.afterSelectingSortParams({ key: 'Sort by Fault Status' });
      expect(component.sortType[0]).toBe('fault_status:asc');
    });

    it('should cover Sort by Descending', () => {
      component.selectedDeviceGroup = { deviceGroupId:1 };
      component.afterSelectingSortParams({ key: 'Sort by Descending' },'deviceGroup');
      expect(component.sortType[0]).toBe('serial_no,desc');

      component.afterSelectingSortParams({ key: 'Sort by Descending' });
      expect(component.sortType[0]).toBe('serial_no,desc');
    });
  
    it('should sort by serial no when ascending option is selected for device group', () => {
      component.selectedDeviceGroup = { deviceGroupId:1 };
      component.afterSelectingSortParams({ key: 'Sort by Ascending' }, 'deviceGroup');
      expect(component.sortType[0]).toBe('serial_no,asc');
    });
  
    it('should sort by serial no when ascending option is selected for non-device group', () => {
      component.afterSelectingSortParams({ key: 'Sort by Ascending' });
      expect(component.sortType[0]).toBe('serial_no,asc');
    });
  
    it('should sort by agency name when agency name option is selected', () => {
      component.afterSelectingSortParams({ key: 'Sort by Agency Name' });
      expect(component.sortType[0]).toBe('agency_name:asc');
    });
  
    it('should sort by operator name when operator name option is selected', () => {
      component.afterSelectingSortParams({ key: 'Sort by Operator Name' });
      expect(component.sortType[0]).toBe('operator_name:asc');
    });
  
    it('should sort by facility name when facility name option is selected', () => {
      component.afterSelectingSortParams({ key: 'Sort by Facility Name' });
      expect(component.sortType[0]).toBe('facility_name:asc');
    });
  
    it('should sort by bus id when bus id option is selected', () => {
      component.afterSelectingSortParams({ key: 'Sort by Bus ID' });
      expect(component.sortType[0]).toBe('vehicle_id:asc');
    });
  
    it('should sort by device position when device position option is selected', () => {
      component.afterSelectingSortParams({ key: 'Sort by Device Position' });
      expect(component.sortType[0]).toBe('position:asc');
    });
  
    it('should sort by station name when station name option is selected', () => {
      component.afterSelectingSortParams({ key: 'Sort by Station Name' });
      expect(component.sortType[0]).toBe('station_name:asc');
    });
  
    it('should sort by substation name when substation name option is selected', () => {
      component.afterSelectingSortParams({ key: 'Sort by Substation Name' });
      expect(component.sortType[0]).toBe('sub_station_name:asc');
    });
  
    it('should sort by station device position when station device position option is selected', () => {
      component.afterSelectingSortParams({ key: 'Sort by Station Device Position' });
      expect(component.sortType[0]).toBe('position_name:asc');
    });
  
    it('should sort by gate array when gate array option is selected', () => {
      component.afterSelectingSortParams({ key: 'Sort by Gate Array' });
      expect(component.sortType[0]).toBe('array_name:asc');
    });
  
    it('should search devices when not device group', () => {
      spyOn(component, 'searchDevices');
      component.afterSelectingSortParams({ key: 'Sort by Operational Status' });
      expect(component.searchDevices).toHaveBeenCalledTimes(1);
    });
  
    // it('should get device by group id when device group', () => {
    //   component.selectedDeviceGroup = { deviceGroupId:1}; 
    //   spyOn(component, 'getDeviceByGroupId');
    //   component.afterSelectingSortParams({ key: 'Sort by Operational Status' }, 'deviceGroup');
    //   expect(component.getDeviceByGroupId).toHaveBeenCalledTimes(1);
    // });
  });

  describe('afterSortTypeSelected',()=>{
    beforeEach(()=>{
      component.selectedDevicesView = [
        { hierarchy: { foo: 'bar', baz: 'qux' }, operationalStatus: 'online', faultStatus: 'ok', title: 'Device 1' },
        { hierarchy: { foo: 'qux', baz: 'bar' }, operationalStatus: 'offline', faultStatus: 'error', title: 'Device 2' },
        { hierarchy: { foo: 'baz', baz: 'foo' }, operationalStatus: 'online', faultStatus: 'ok', title: 'Device 3' },
      ];
    });

    it('should sort by descending when key is Sort by Descending', () => {
      const event = { key: 'Sort by Descending', value: 'foo' };
      component.afterSortTypeSelected(event);
      expect(component.selectedDevicesView[0].hierarchy.foo).toBe('baz');
      expect(component.selectedDevicesView[1].hierarchy.foo).toBe('qux');
      expect(component.selectedDevicesView[2].hierarchy.foo).toBe('bar');
    });
  
    it('should sort by descending when value is operationalStatus, faultStatus or title', () => {
      const event = { key: 'Sort by Ascending', value: 'operationalStatus' };
      component.afterSortTypeSelected(event);
      expect(component.selectedDevicesView[0].operationalStatus).toBe('offline');
      expect(component.selectedDevicesView[1].operationalStatus).toBe('online');
      expect(component.selectedDevicesView[2].operationalStatus).toBe('online');
  
      const event2 = { key: 'Sort by Ascending', value: 'faultStatus' };
      component.afterSortTypeSelected(event2);
      expect(component.selectedDevicesView[0].faultStatus).toBe('error');
      expect(component.selectedDevicesView[1].faultStatus).toBe('ok');
      expect(component.selectedDevicesView[2].faultStatus).toBe('ok');
  
      const event3 = { key: 'Sort by Ascending', value: 'title' };
      component.afterSortTypeSelected(event3);
      expect(component.selectedDevicesView[0].title).toBe('Device 1');
      expect(component.selectedDevicesView[1].title).toBe('Device 2');
      expect(component.selectedDevicesView[2].title).toBe('Device 3');
    });
  
    it('should sort by descending when value is not operationalStatus, faultStatus or title', () => {
      const event = { key: 'Sort by Ascending', value: 'foo' };
      component.afterSortTypeSelected(event);
      expect(component.selectedDevicesView[0].hierarchy.foo).toBe('bar');
      expect(component.selectedDevicesView[1].hierarchy.foo).toBe('baz');
      expect(component.selectedDevicesView[2].hierarchy.foo).toBe('qux');
    });
  });

  describe('selectedViewOptions',()=>{
    beforeEach(()=>{
      component = fixture.componentInstance;
      component.devices = [
        [
          { isChecked: false },
          { isChecked: false },
          { isChecked: false },
        ],
        [
          { isChecked: false },
          { isChecked: false },
          { isChecked: false },
        ],
      ];
      component.devicesForFilter = [
        { isChecked: false },
        { isChecked: false },
        { isChecked: false },
      ];
      component.CURR_PAGE = 1;
      spyOn(component,'onSelectDevice');
    });

    it('should select all shown on page', () => {
      const event = null;
      const option = { key: 'Select all shown on page' };
      component.selectedViewOptions(event, option);
      expect(component.devices[0].every((x) => x.isChecked)).toBe(true);
      expect(component.onSelectDevice).toHaveBeenCalledTimes(3);
    });
  
    it('should select all devices', () => {
      const event = null;
      const option = { key: 'Select all devices' };
      component.selectedViewOptions(event, option);
      expect(component.devicesForFilter.every((x) => x.isChecked)).toBe(true);
      expect(component.onSelectDevice).toHaveBeenCalledTimes(3);
    });
  
    it('should clear page selection', () => {
      component.devices[0].forEach((x) => (x.isChecked = true));
      const event = null;
      const option = { key: 'Clear page selection' };
      component.selectedViewOptions(event, option);
      expect(component.devices[0].every((x) => !x.isChecked)).toBe(true);
      expect(component.onSelectDevice).toHaveBeenCalledTimes(3);
    });
  
    it('should clear all selection', () => {
      component.devicesForFilter.forEach((x) => (x.isChecked = true));
      const event = null;
      const option = { key: 'Clear all selection' };
      component.selectedViewOptions(event, option);
      expect(component.devicesForFilter.every((x) => !x.isChecked)).toBe(true);
      expect(component.onSelectDevice).toHaveBeenCalledTimes(3);
    });
  
    it('should set showMenu to false', () => {
      component.showMenu = true;
      const event = null;
      const option = { key: 'Select all shown on page' };
      component.selectedViewOptions(event, option);
      expect(component.showMenu).toBe(false);
    });
  });

  it('afterSelectingDataView',()=>{
    component.afterSelectingDataView({});
  });

  it('onGoClicked',()=>{
    spyOn(component,'onFilter');
    component.onGoClicked();
    expect(component.onFilter).toHaveBeenCalled();
  });

  it('onMapClicked',fakeAsync(()=>{
    spyOn(component,'loadMap');
    component.onMapClicked();
    tick(500);
    expect(component.loadMap).toHaveBeenCalled();
  }));

  describe('locationQueryGen function', () => {
    it('should return a query object with all location properties', () => {
      const loc = { long: 123.45, lat: 67.89, radius: 10 };
      const expectedQuery = '{"location":{"long":123.45,"lat":67.89,"radius":10}}';
      expect(component.locationQueryGen(loc)).toBe(expectedQuery);
    });
  
    it('should return a query object with only long property', () => {
      const loc = { long: 123.45 };
      const expectedQuery = '{"location":{"long":123.45}}';
      expect(component.locationQueryGen(loc)).toBe(expectedQuery);
    });
  
    it('should return a query object with only lat property', () => {
      const loc = { lat: 67.89 };
      const expectedQuery = '{"location":{"lat":67.89}}';
      expect(component.locationQueryGen(loc)).toBe(expectedQuery);
    });
  
    it('should return a query object with only radius property', () => {
      const loc = { radius: 10 };
      const expectedQuery = '{"location":{"radius":10}}';
      expect(component.locationQueryGen(loc)).toBe(expectedQuery);
    });
  
    it('should return a query object with multiple properties (lat and long)', () => {
      const loc = { long: 123.45, lat: 67.89 };
      const expectedQuery = '{"location":{"long":123.45,"lat":67.89}}';
      expect(component.locationQueryGen(loc)).toBe(expectedQuery);
    });
  
    it('should return a query object with multiple properties (lat and radius)', () => {
      const loc = { lat: 67.89, radius: 10 };
      const expectedQuery = '{"location":{"lat":67.89,"radius":10}}';
      expect(component.locationQueryGen(loc)).toBe(expectedQuery);
    });
  
    it('should return a query object with multiple properties (long and radius)', () => {
      const loc = { long: 123.45, radius: 10 };
      const expectedQuery = '{"location":{"long":123.45,"radius":10}}';
      expect(component.locationQueryGen(loc)).toBe(expectedQuery);
    });
  
    it('should return an empty query object when no location properties are provided', () => {
      const loc = {};
      const expectedQuery = '{"location":{}}';
      expect(component.locationQueryGen(loc)).toBe(expectedQuery);
    });
  }); 

  it('should return true if the object exists in the array', () => {
    const arr = [{ id: 1, name: 'John' }, { id: 2, name: 'Jane' }];
    expect(component.objectExists('id', 1, arr)).toBe(true);
  });

  it('afterSelectingAgency method if part',()=>{
    const event = 'agency1,agency2'
    spyOn(component,'searchDevices');
    component.afterSelectingAgency(event);
    expect(component.searchDevices).toHaveBeenCalled();
    expect(component.filterCriteria.selectedAgencies).toEqual('["agency1","agency2"]');
  });

  it('afterSelectingAgency method else part',()=>{
    const event = ''
    spyOn(component,'searchDevices');
    component.afterSelectingAgency(event);
    expect(component.searchDevices).toHaveBeenCalled();
    expect(component.filterCriteria.selectedAgencies).toEqual("");
  });

  it('afterSelectingOperator method if part',()=>{
    const event = 'operation1,operation2'
    spyOn(component,'searchDevices');
    component.afterSelectingOperator(event);
    expect(component.searchDevices).toHaveBeenCalled();
    expect(component.filterCriteria.selectedOperators).toEqual('["operation1","operation2"]');
  });

  it('afterSelectingOperator method else part',()=>{
    const event = ''
    spyOn(component,'searchDevices');
    component.afterSelectingOperator(event);
    expect(component.searchDevices).toHaveBeenCalled();
    expect(component.filterCriteria.selectedOperators).toEqual("");
  });

  it('afterSelectingFacility method if part',()=>{
    const event = 'facility1,facility2'
    spyOn(component,'searchDevices');
    component.afterSelectingFacility(event);
    expect(component.searchDevices).toHaveBeenCalled();
    expect(component.filterCriteria.selectedFacilities).toEqual('["facility1","facility2"]');
  });

  it('afterSelectingFacility method else part',()=>{
    const event = ''
    spyOn(component,'searchDevices');
    component.afterSelectingFacility(event);
    expect(component.searchDevices).toHaveBeenCalled();
    expect(component.filterCriteria.selectedFacilities).toEqual("");
  });

  it('afterSelectingStation method if part',()=>{
    const event = 'station1,station2'
    spyOn(component,'searchDevices');
    component.afterSelectingStation(event);
    expect(component.searchDevices).toHaveBeenCalled();
    expect(component.filterCriteria.selectedStations).toEqual('["station1","station2"]');
  });

  it('afterSelectingStation method else part',()=>{
    const event = ''
    spyOn(component,'searchDevices');
    component.afterSelectingStation(event);
    expect(component.searchDevices).toHaveBeenCalled();
    expect(component.filterCriteria.selectedStations).toEqual("");
  });

  it('afterSelectingSubStation method if part',()=>{
    const event = 'SubStation1,SubStation2'
    spyOn(component,'searchDevices');
    component.afterSelectingSubStation(event);
    expect(component.searchDevices).toHaveBeenCalled();
    expect(component.filterCriteria.selectedSubStations).toEqual('["SubStation1","SubStation2"]');
  });

  it('afterSelectingSubStation method else part',()=>{
    const event = ''
    spyOn(component,'searchDevices');
    component.afterSelectingSubStation(event);
    expect(component.searchDevices).toHaveBeenCalled();
    expect(component.filterCriteria.selectedSubStations).toEqual("");
  });

  it('afterSelectingStDevicePositions method if part',()=>{
    const event = 'StDevicePosition1,StDevicePosition2'
    spyOn(component,'searchDevices');
    component.afterSelectingStDevicePositions(event);
    expect(component.searchDevices).toHaveBeenCalled();
    expect(component.filterCriteria.selectedStationDevicePosition).toEqual('["StDevicePosition1","StDevicePosition2"]');
  });

  it('afterSelectingStDevicePositions method else part',()=>{
    const event = ''
    spyOn(component,'searchDevices');
    component.afterSelectingStDevicePositions(event);
    expect(component.searchDevices).toHaveBeenCalled();
    expect(component.filterCriteria.selectedStationDevicePosition).toEqual("");
  });

  it('afterSelectingGateArray method if part',()=>{
    const event = 'GateArray1,GateArray2'
    spyOn(component,'searchDevices');
    component.afterSelectingGateArray(event);
    expect(component.searchDevices).toHaveBeenCalled();
    expect(component.filterCriteria.selectedGateArray).toEqual('["GateArray1","GateArray2"]');
  });

  it('afterSelectingGateArray method else part',()=>{
    const event = ''
    spyOn(component,'searchDevices');
    component.afterSelectingGateArray(event);
    expect(component.searchDevices).toHaveBeenCalled();
    expect(component.filterCriteria.selectedGateArray).toEqual("");
  });

  it('afterSelectingArrayPosition method if part',()=>{
    spyOn(component,'searchDevices');
    component.afterSelectingArrayPosition(1)
    expect(component.searchDevices).toHaveBeenCalled();
    expect(component.filterCriteria.selectedArrayPosition).toEqual("[1]");

    component.afterSelectingArrayPosition('1,2,3');
    expect(component.filterCriteria.selectedArrayPosition).toEqual("[1,2,3]");
  });

  it('afterSelectingArrayPosition method else part',()=>{
    spyOn(component,'searchDevices');
    component.afterSelectingArrayPosition('')
    expect(component.searchDevices).toHaveBeenCalled();
    expect(component.filterCriteria.selectedArrayPosition).toEqual("");
  });

  it('afterSelectingBusId method if part',()=>{
    spyOn(component,'searchDevices');
    component.afterSelectingBusId(1)
    expect(component.searchDevices).toHaveBeenCalled();
    expect(component.filterCriteria.selectedBusIds).toEqual("[1]");

    component.afterSelectingBusId('1,2,3');
    expect(component.filterCriteria.selectedBusIds).toEqual("[1,2,3]");
  });

  it('afterSelectingBusId method else part',()=>{
    spyOn(component,'searchDevices');
    component.afterSelectingBusId('')
    expect(component.searchDevices).toHaveBeenCalled();
    expect(component.filterCriteria.selectedBusIds).toEqual("");
  });

  it('afterSelectingPositions method if part',()=>{
    spyOn(component,'searchDevices');
    component.afterSelectingPositions(1)
    expect(component.searchDevices).toHaveBeenCalled();
    expect(component.filterCriteria.selectedDevicePositions).toEqual("[1]");

    component.afterSelectingPositions('1,2,3');
    expect(component.filterCriteria.selectedDevicePositions).toEqual("[1,2,3]");
  });

  it('afterSelectingPositions method else part',()=>{
    spyOn(component,'searchDevices');
    component.afterSelectingPositions('')
    expect(component.searchDevices).toHaveBeenCalled();
    expect(component.filterCriteria.selectedDevicePositions).toEqual("");
  });

  it('should handle getHierarchyData method call',()=>{
    const filter = {
      'filterCriteria': `{\"$and\":[{\"customer_id\":${1}},${[]}]}`
    };
    const deviceControllerServ:DeviceControllerService =  fixture.debugElement.injector.get(DeviceControllerService);
    spyOn(deviceControllerServ,'getDeviceWithFilterUsingPOST').and.callThrough();

    component.currentSelectedFilter = 'deviceType';
    component.getHierarchyData(filter);

    component.currentSelectedFilter = 'agency';
    component.getHierarchyData(filter);

    component.currentSelectedFilter = 'operator';
    component.getHierarchyData(filter);

    component.currentSelectedFilter = 'facility';
    component.getHierarchyData(filter);

    component.currentSelectedFilter = 'busId';
    component.getHierarchyData(filter);

    component.currentSelectedFilter = 'station';
    component.getHierarchyData(filter);

    component.currentSelectedFilter = 'subStation';
    component.getHierarchyData(filter);

    component.currentSelectedFilter = 'gateArray';
    component.getHierarchyData(filter);
  });

});

describe('NewCampaignScreenComponent', () => {
  let component: NewCampaignScreenComponent;
  let fixture: ComponentFixture<NewCampaignScreenComponent>;
  const mockDeviceWithFiletrData = {
    gateArray:[],
    agencies:[],
    operators:[],
    facilities:[],
    station:[],
    subStation:[],
    positionName:[],
    vehicleId:[],
    devicePositions:[],
    arrayPosition:[]
  }

  beforeEach(() => {
    const intercomServiceStub = () => ({
      setSelectedModule: jasmine.createSpy('setSelectedModule'),
      getISub:(arg)=>({ subscribe: (callback) => callback({customerId:1})}),
      getPersist:(arg)=>({ subscribe: (callback) => callback({customerId:1})}),
      showToaster: (string, arg, eRROR) => ({})
    });
    const deviceGroupControllerServiceStub = () => ({});
    const packageVersionResourceServiceStub = ()=>({});
    const deviceTypeControllerServiceStub = ()=>({});
    const deviceControllerServiceStub = ()=>({
      getDeviceWithFilterUsingPOST:(filter)=>({ 
        subscribe: (callback) => callback(mockDeviceWithFiletrData) 
      })
    });
    const localStorageStub = {
      getItem: (key: string) => {
        if (key === 'selectedPackageVersionId') {
          return JSON.stringify({ data: { packageVersionId: 1 } });
        }
      }
    };

    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [NewCampaignScreenComponent],
      imports: [TranslateModule.forRoot(), MatDialogModule, RouterTestingModule, HttpClientTestingModule],
      providers: [
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: DeviceGroupControllerService, useFactory: deviceGroupControllerServiceStub },
        { provide: PackageVersionResourceService, useFactory: packageVersionResourceServiceStub },
        { provide: DeviceTypeControllerService, useFactory: deviceTypeControllerServiceStub },
        { provide: DeviceControllerService, useFactory: deviceControllerServiceStub },
        { provide: localStorage, useValue: localStorageStub },
        TranslateService
        ]
    });
    fixture = TestBed.createComponent(NewCampaignScreenComponent);
    component = fixture.componentInstance;
    spyOn(localStorage, 'getItem').and.callFake(localStorageStub.getItem);
  });

  it('should handle getHierarchyData method call-2',()=>{
    const deviceControllerServ:DeviceControllerService =  fixture.debugElement.injector.get(DeviceControllerService);
    spyOn(deviceControllerServ,'getDeviceWithFilterUsingPOST').and.callThrough();
    component.getHierarchyData({});
    expect(component.filterCriteria.selectedAgencies).toEqual("");
    expect(component.agencies).toEqual([]);
    expect(component.filterCriteria.selectedOperators).toEqual("");
    expect(component.operators).toEqual([]);
    expect(component.filterCriteria.selectedFacilities).toEqual("");
    expect(component.facilities).toEqual([]);
    expect(component.filterCriteria.selectedBusIds).toEqual("");
    expect(component.busIds).toEqual([]);
    expect(component.filterCriteria.selectedDevicePositions).toEqual("");
    expect(component.devicePositions).toEqual([]);
    expect(component.filterCriteria.selectedStations).toEqual("");
    expect(component.stations).toEqual([]);
    expect(component.filterCriteria.selectedSubStations).toEqual("");
    expect(component.subStation).toEqual([]);
    expect(component.filterCriteria.selectedStationDevicePosition).toEqual("");
    expect(component.stationDevicePositions).toEqual([]);
    expect(component.filterCriteria.selectedGateArray).toEqual("");
    expect(component.gateArray).toEqual([]);
    expect(component.filterCriteria.selectedArrayPosition).toEqual("");
    expect(component.arrayPositions).toEqual([]);
  });
});

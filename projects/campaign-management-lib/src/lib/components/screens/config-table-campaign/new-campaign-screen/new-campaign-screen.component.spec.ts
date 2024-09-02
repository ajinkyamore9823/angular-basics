import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { DeviceControllerService, DeviceGroupControllerService, DeviceTypeControllerService, PackageVersionResourceService } from 'api-lib';

import { NewCampaignScreenComponent } from './new-campaign-screen.component';

import { NO_ERRORS_SCHEMA, SimpleChanges } from '@angular/core';
import { IntercomService } from 'common-lib';
import { Router } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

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

  beforeEach(() => {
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
        subscribe: (callback) => callback() 
      }),
      getDeviceWithBusPositionUsingPOST:(filter)=>({ 
        subscribe: (callback) => callback() 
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

    expect(router.navigateByUrl).toHaveBeenCalledWith('/screens/campaign-management/list');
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
  
    it('should get device by group id when device group', () => {
      component.selectedDeviceGroup = { deviceGroupId:1}; 
      spyOn(component, 'getDeviceByGroupId');
      component.afterSelectingSortParams({ key: 'Sort by Operational Status' }, 'deviceGroup');
      expect(component.getDeviceByGroupId).toHaveBeenCalledTimes(1);
    });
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

  // it('should set packageData and packageDataCount if data is present in localStorage', () => {
  //   const testData = { data: { yourPackageData: 'yourPackageValue' } };
  //   localStorage.setItem('selectedPackageVersionId', JSON.stringify(testData));
  //   component.ngAfterViewInit();
  //   expect(component.createCampaignData['packageData']).toEqual(testData.data);
  //   expect(component.packageDataCount).toEqual(1);
  // });

  // it('should change the view when calling changeView method', () => {
  //   component.showView = 'initial-view';
  //   const newView = 'new-view';
  //   component.changeView(newView);
  //   expect(component.showView).toBe(newView);
  // });


  // it('should do something when ngOnChanges is called', () => {
  //   const changes: SimpleChanges = {

  //   };
  //   component.ngOnChanges(changes);

  // });

  // it('should navigate to the list screen when goBack() is called', () => {
  //   component.goBack();
  //   const expectedUrl = '/screens/campaign-management/list';
  // });

  // it('should switch to Devices tab and call checkPageValidation() when selectedTab("Devices") is called', () => {
  //   // Arrange
  //   const tab = 'Devices';
  //   component.devices = [/* Array of test devices */];
  //   //component.packageDataSource = { data: [/* Array of test packages */] };

  //   spyOn(component, 'checkPageValidation');
  //   component.PAGES = component.packageDataSource.data.length;
  //   component.CURR_PAGE = 3;

  //   // Act
  //   component.selectedTab(tab);

  //   // Assert
  //   expect(component.activeTab).toBe(tab);
  //   expect(component.PAGES).toBe(component.devices.length);
  //   expect(component.CURR_PAGE).toBe(1);
  // });

  // it('should switch to Other tab when selectedTab("Other") is called', () => {
  //   // Arrange
  //   const tab = 'Other';
  //   component.devices = [/* Array of test devices */];

  //   spyOn(component, 'checkPageValidation');
  //   component.PAGES = component.devices.length;
  //   component.CURR_PAGE = 3;

  //   // Act
  //   component.selectedTab(tab);

  //   // Assert
  //   expect(component.activeTab).toBe(tab);
  //   expect(component.PAGES).toBe(component.packageDataSource.data.length);
  //   expect(component.CURR_PAGE).toBe(1); // The current page should be reset to 1

  //   // Ensure that the checkPageValidation() method is not called when switching to the "Other" tab
  //   expect(component.checkPageValidation).not.toHaveBeenCalled();
  // });

  // it('should update cols correctly', () => {
  //   // Arrange
  //   const event = {
  //     split: (delimiter: string) => 'column1,column2,column3', // Replace with the columns you want to test
  //   };

  //   // Act
  //   component.afterColSelect(event);

  //   // Assert
  //   //expect(component.cols).toEqual(['column1', 'column2', 'column3']);
  // });

  // it('should update devices based on the search text', () => {
  //   // Arrange
  //   component.devicesForFilter = [
  //     { serialNo: 'ABC123' },
  //     { serialNo: 'XYZ456' },
  //     { serialNo: '123ABC' },
  //   ];
  //   component.PER_PAGE = 10;
  //   component.elPagination = jasmine.createSpyObj('elPagination', ['resetPage']);

  //   // Case 1: When search text is provided
  //   const searchText = 'ABC';

  //   // Act
  //   component.updateSearchModel(searchText);

  //   // Assert
  //   // expect(component.devices).toEqual([
  //   //   { serialNo: 'ABC123' },
  //   //   { serialNo: '123ABC' },
  //   // ]);
  //   expect(component.PAGES).toBe(1);
  //   expect(component.CURR_PAGE).toBe(1);
  //   expect(component.elPagination.resetPage).toHaveBeenCalled();
  //   expect(component.devicesFound).toBe(2);

  //   // Case 2: When search text is empty
  //   const emptySearchText = '';

  //   // Act
  //   component.updateSearchModel(emptySearchText);

  //   // Assert
  //   // expect(component.devices).toEqual(component.devicesForFilter);
  //   expect(component.PAGES).toBe(1);
  //   expect(component.CURR_PAGE).toBe(1);
  //   expect(component.elPagination.resetPage).toHaveBeenCalled();
  //   expect(component.devicesFound).toBe(component.devicesForFilter.length);
  // });

  // it('should update selectedDevicesView based on the search text', () => {
  //   // Arrange
  //   component.selectedDevicesForFilter = [
  //     { serialNo: 'ABC123' },
  //     { serialNo: 'XYZ456' },
  //     { serialNo: '123ABC' },
  //   ];

  //   // Case 1: When search text is provided
  //   const searchText = 'ABC';

  //   // Act
  //   component.updateSelectedSearchModel(searchText);

  //   // Assert
  //   expect(component.selectedDevicesView).toEqual([
  //     { serialNo: 'ABC123' },
  //     { serialNo: '123ABC' },
  //   ]);

  //   // Case 2: When search text is empty
  //   const emptySearchText = '';

  //   // Act
  //   component.updateSelectedSearchModel(emptySearchText);

  //   // Assert
  //   expect(component.selectedDevicesView).toEqual(component.createCampaignData.devices);
  // });

  // it('should sort the selectedDevicesView array based on the selected sort key', () => {
  //   // Arrange: Set up any necessary test data or conditions
  //   const eventSortByDescending = { key: 'Sort by Descending', value: 'operationalStatus' };
  //   const eventSortByOperationalStatus = { key: 'Sort by Operational Status', value: 'operationalStatus' };
  //   const eventSortByTitle = { key: 'Sort by Title', value: 'title' };
  //   const eventSortByDeviceGroup = { key: 'Sort by Device Group', value: 'hierarchy' };

  //   // Set the selectedDevicesView array with test data
  //   component.selectedDevicesView = [
  //     { operationalStatus: 'Online', faultStatus: 'None', title: 'Device 1', hierarchy: { deviceGroup: 'Group A' } },
  //     { operationalStatus: 'Offline', faultStatus: 'Faulty', title: 'Device 2', hierarchy: { deviceGroup: 'Group B' } },
  //     { operationalStatus: 'Online', faultStatus: 'None', title: 'Device 3', hierarchy: { deviceGroup: 'Group C' } },
  //   ];

  //   // Case 1: Sort by Descending
  //   component.afterSortTypeSelected(eventSortByDescending);
  //   expect(component.selectedDevicesView).toEqual([
  //     { operationalStatus: 'Online', faultStatus: 'None', title: 'Device 3', hierarchy: { deviceGroup: 'Group C' } },
  //     { operationalStatus: 'Online', faultStatus: 'None', title: 'Device 1', hierarchy: { deviceGroup: 'Group A' } },
  //     { operationalStatus: 'Offline', faultStatus: 'Faulty', title: 'Device 2', hierarchy: { deviceGroup: 'Group B' } },
  //   ]);

  //   // Case 2: Sort by Operational Status (Ascending)
  //   component.afterSortTypeSelected(eventSortByOperationalStatus);
  //   expect(component.selectedDevicesView).toEqual([
  //     { operationalStatus: 'Offline', faultStatus: 'Faulty', title: 'Device 2', hierarchy: { deviceGroup: 'Group B' } },
  //     { operationalStatus: 'Online', faultStatus: 'None', title: 'Device 1', hierarchy: { deviceGroup: 'Group A' } },
  //     { operationalStatus: 'Online', faultStatus: 'None', title: 'Device 3', hierarchy: { deviceGroup: 'Group C' } },
  //   ]);

  //   component.afterSortTypeSelected(eventSortByTitle);
  //   component.afterSortTypeSelected(eventSortByDeviceGroup);

  // });

  // it('should be called when a data view is selected', () => {
  //   // Arrange: Set up any necessary test data or conditions
  //   spyOn(component, 'afterSelectingDataView');

  //   // Act: Trigger the method by selecting a data view
  //   const eventDataView = { /* Set your event data here */ };
  //   component.afterSelectingDataView(eventDataView);

  //   // Assert: Verify that the method has been called
  //   expect(component.afterSelectingDataView).toHaveBeenCalled();
  // });

  // it('should call onFilter() when onGoClicked() is triggered', () => {
  //   // Arrange: Set up any necessary test data or conditions
  //   spyOn(component, 'onFilter');

  //   // Act: Trigger the onGoClicked() method
  //   component.onGoClicked();

  //   // Assert: Verify that onFilter() has been called
  //   expect(component.onFilter).toHaveBeenCalled();
  // });

  // it('should toggle mapEnabled and call loadMap after a delay', fakeAsync(() => {
  //   // Arrange: Set up any necessary test data or conditions
  //   spyOn(component, 'loadMap');

  //   // Initially, mapEnabled should be false
  //   expect(component.mapEnabled).toBeFalsy();

  //   // Act: Trigger the onMapClicked() method
  //   component.onMapClicked();

  //   // The mapEnabled should be true after the click
  //   expect(component.mapEnabled).toBeTruthy();

  //   // Advance the fakeAsync timer by 500 milliseconds
  //   tick(500);

  //   // Assert: Verify that loadMap() has been called
  //   expect(component.loadMap).toHaveBeenCalled();
  // }));

  // it('should fetch device types and set deviceTypes property', fakeAsync(() => {
  //   component.getDeviceTypes();
  //   tick();
  // }));

  // it('should fetch active faults and set faultsList property', fakeAsync(() => {
  //   const fakeFaultsList = [{ id: 1, name: 'Fault 1' }, { id: 2, name: 'Fault 2' }];

  //   component.getActiveFaults();
  //   tick();
  // }));


  // it('should generate location query string with all properties', () => {
  //   // Arrange: Set up test data
  //   const loc = { long: 12.34, lat: 56.78, radius: 100 };

  //   // Act: Call the locationQueryGen() method with the test data
  //   const result = component.locationQueryGen(loc);

  //   // Assert: Verify that the generated query string is correct
  //   expect(result).toEqual('{"location":{"long":12.34,"lat":56.78,"radius":100}}');
  // });

  // it('should generate location query string without radius', () => {
  //   // Arrange: Set up test data
  //   const loc = { long: 12.34, lat: 56.78, radius: null };

  //   // Act: Call the locationQueryGen() method with the test data
  //   const result = component.locationQueryGen(loc);

  //   // Assert: Verify that the generated query string is correct
  //   expect(result).toEqual('{"location":{"long":12.34,"lat":56.78}}');
  // });

  // it('should generate location query string without long and radius', () => {
  //   // Arrange: Set up test data
  //   const loc = { long: null, lat: 56.78, radius: null };

  //   // Act: Call the locationQueryGen() method with the test data
  //   const result = component.locationQueryGen(loc);

  //   // Assert: Verify that the generated query string is correct
  //   expect(result).toEqual('{"location":{"lat":56.78}}');
  // });

  // it('should generate location query string without any properties', () => {
  //   // Arrange: Set up test data
  //   const loc = { long: null, lat: null, radius: null };

  //   // Act: Call the locationQueryGen() method with the test data
  //   const result = component.locationQueryGen(loc);

  //   // Assert: Verify that the generated query string is correct
  //   expect(result).toEqual('{"location":{}}');
  // });

  // it('should return true if the object with the specified key-value pair exists in the array', () => {
  //   // Arrange: Set up test data
  //   const arr = [
  //     { id: 1, name: 'John' },
  //     { id: 2, name: 'Alice' },
  //     { id: 3, name: 'Bob' },
  //   ];
  //   const key = 'name';
  //   const value = 'Alice';

  //   // Act: Call the objectExists() method with the test data
  //   const result = component.objectExists(key, value, arr);

  //   // Assert: Verify that the method returns true as the object with key-value pair exists
  //   expect(result).toBeTruthy();
  // });

  // it('should update the hierarchy data and disable hierarchy when gateArray is present', () => {
  //   // Arrange: Set up test data
  //   const filter = { /* ... */ }; // Replace this with the actual filter object used in the method

  //   // Mock the deviceController.getDeviceWithFilterUsingPOST method to return a response with gateArray
  //   const mockResponse = {
  //     /* Replace this with a mock response containing gateArray */
  //     gateArray: [
  //       { arrayName: 'Array 1' },
  //       { arrayName: 'Array 2' },
  //     ],
  //   };

  //   // Act: Call the getHierarchyData() method with the mock filter
  //   component.getHierarchyData(filter);

  //   // Assert: Verify that the hierarchy data is updated and isHierarchyDisabled is set to false
  //   expect(component.isHierarchyDisabled).toBeFalsy();
  // });

  // it('should update devices and related properties in the component', () => {
  //   // Arrange: Set up test data
  //   const mockDevices = [
  //     { id: 1, name: 'Device 1' },
  //     { id: 2, name: 'Device 2' },
  //     { id: 3, name: 'Device 3' },
  //   ];

  //   // Act: Call the ss() method with the mock devices data
  //   component.ss(mockDevices);

  //   // Assert: Verify that createCampaignData.devices and selectedDevicesView are updated with the mock devices data
  //   expect(component.createCampaignData.devices).toEqual(mockDevices);
  //   expect(component.selectedDevicesView).toEqual(mockDevices);

  // });


  // it('should update isChecked property of devices based on createCampaignData.devices', () => {
  //   // Arrange: Set up test data
  //   const mockDevices = [
  //     { deviceId: 1, name: 'Device 1', isChecked: false },
  //     { deviceId: 2, name: 'Device 2', isChecked: false },
  //     { deviceId: 3, name: 'Device 3', isChecked: false },
  //   ];
  //   const mockCreateCampaignDataDevices = [
  //     { deviceId: 1, name: 'Device 1' },
  //     { deviceId: 3, name: 'Device 3' },
  //   ];

  //   // Set the mock devices and createCampaignData.devices in the component
  //   component.devices = [mockDevices];
  //   component.createCampaignData.devices = mockCreateCampaignDataDevices;

  //   // Act: Call the updatePaginatedSelection() method
  //   component.updatePaginatedSelection();

  //   // Assert: Verify that the isChecked property of the devices is updated correctly
  //   expect(component.devices[0][0].isChecked).toBe(true); // Device 1 should be checked
  //   expect(component.devices[0][1].isChecked).toBe(false); // Device 2 should not be checked
  //   expect(component.devices[0][2].isChecked).toBe(true); // Device 3 should be checked
  // });

  // it('should add the device to createCampaignData.devices when not present and log the selected devices', () => {
  //   // Arrange: Set up test data
  //   const mockDevice = { deviceId: 1, name: 'Device 1' };
  //   component.createCampaignData.devices = []; // Ensure the createCampaignData.devices array is empty

  //   // Act: Call the onSelectDevice method with the mock device
  //   component.onSelectDevice(mockDevice);

  //   // Assert: Verify that the device is added to createCampaignData.devices and log is printed
  //   expect(component.createCampaignData.devices).toContain(mockDevice);
  //   // expect(console.log).toHaveBeenCalledWith('device selected', component.createCampaignData.devices);
  // });

  // it('should remove the device from createCampaignData.devices if already present', () => {
  //   // Arrange: Set up test data
  //   const mockDevice = { deviceId: 1, name: 'Device 1' };
  //   component.createCampaignData.devices = [mockDevice]; // Ensure the createCampaignData.devices array contains the mock device

  //   // Act: Call the onSelectDevice method with the mock device
  //   component.onSelectDevice(mockDevice);

  //   // Assert: Verify that the device is removed from createCampaignData.devices
  //   expect(component.createCampaignData.devices).not.toContain(mockDevice);
  // });

  // it('should add the device to createCampaignData.devices when other devices are present', () => {
  //   // Arrange: Set up test data
  //   const mockDevice1 = { deviceId: 1, name: 'Device 1' };
  //   const mockDevice2 = { deviceId: 2, name: 'Device 2' };
  //   component.createCampaignData.devices = [mockDevice1]; // Ensure the createCampaignData.devices array contains one device

  //   // Act: Call the onSelectDevice method with another mock device
  //   component.onSelectDevice(mockDevice2);

  //   // Assert: Verify that the new device is added to createCampaignData.devices
  //   expect(component.createCampaignData.devices).toContain(mockDevice1);
  //   expect(component.createCampaignData.devices).toContain(mockDevice2);
  // });

  // it('should update selectedDevicesForFilter and call checkPageValidation method', () => {
  //   // Arrange: Set up test data
  //   const mockDevice = { deviceId: 1, name: 'Device 1' };
  //   component.createCampaignData.devices = []; // Ensure the createCampaignData.devices array is empty

  //   // Act: Call the onSelectDevice method with the mock device
  //   component.onSelectDevice(mockDevice);

  //   // Assert: Verify that selectedDevicesForFilter is updated and checkPageValidation is called
  //   expect(component.selectedDevicesForFilter).toEqual(component.createCampaignData.devices);
  //   // expect(component.checkPageValidation).toHaveBeenCalled();
  // });

  // describe('onSelectDeviceView', () => {
  //   it('should log device information and remove the device from selectedDevicesView if already present', () => {
  //     // Arrange: Set up test data
  //     const mockDevice = { deviceId: 1, name: 'Device 1' };
  //     component.selectedDevicesView = [mockDevice]; // Ensure the selectedDevicesView array contains the mock device

  //     // Spy on the console.log method to capture the logs
  //     spyOn(console, 'log');

  //     // Act: Call the onSelectDeviceView method with the mock device
  //     component.onSelectDeviceView(mockDevice);

  //     // Assert: Verify that the device is removed from selectedDevicesView and logs are printed
  //     expect(component.selectedDevicesView).not.toContain(mockDevice);
  //     expect(console.log).toHaveBeenCalledWith("device", mockDevice);
  //     //expect(console.log).toHaveBeenCalledWith(" this.selectedDevicesView .filter((x:any)=>{if(x.deviceId === device.deviceId){ return x}})", 0);
  //   });

  //   it('should log device information and add the device to selectedDevicesView if not present', () => {
  //     // Arrange: Set up test data
  //     const mockDevice = { deviceId: 1, name: 'Device 1' };
  //     component.selectedDevicesView = []; // Ensure the selectedDevicesView array is empty

  //     // Spy on the console.log method to capture the logs
  //     spyOn(console, 'log');

  //     // Act: Call the onSelectDeviceView method with the mock device
  //     component.onSelectDeviceView(mockDevice);

  //     // Assert: Verify that the device is added to selectedDevicesView and logs are printed
  //     //expect(component.selectedDevicesView).toContain(mockDevice);
  //     expect(console.log).toHaveBeenCalledWith("device", mockDevice);
  //     //expect(console.log).toHaveBeenCalledWith(" this.selectedDevicesView .filter((x:any)=>{if(x.deviceId === device.deviceId){ return x}})", 1);
  //   });

  //   it('should call onSelectDevice method with the mock device', () => {
  //     // Arrange: Set up test data
  //     const mockDevice = { deviceId: 1, name: 'Device 1' };

  //     // Spy on the component's onSelectDevice method
  //     spyOn(component, 'onSelectDevice');

  //     // Act: Call the onSelectDeviceView method with the mock device
  //     //component.onSelectDeviceView(mockDevice);

  //     // Assert: Verify that the onSelectDevice method is called with the mock device
  //     expect(component.onSelectDevice).not.toHaveBeenCalledWith(mockDevice);
  //   });
  // });


  // describe('onSelectItem', () => {
  //   it('should update selectedDeviceGroup and call getDeviceByGroupId if selectedDevice is "Device Groups"', () => {
  //     // Arrange: Set up test data
  //     const mockItem = { deviceGroupId: 123, otherProperty: 'otherValue' };
  //     const mockDeviceGroupId = 123;
  //     const mockSelectedDevice = 'Device Groups';

  //     // Create a spy for the getDeviceByGroupId method
  //     const getDeviceByGroupIdSpy = spyOn(component, 'getDeviceByGroupId');

  //     // Act: Call the onSelectItem method with the mock item
  //     component.onSelectItem(mockItem);

  //     // Assert: Verify that selectedDeviceGroup is updated correctly
  //     expect(component.selectedDeviceGroup).toBe(mockItem);

  //     // Assert: Verify that getDeviceByGroupId is called when selectedDevice is "Device Groups"
  //     expect(getDeviceByGroupIdSpy).not.toHaveBeenCalledTimes(1);
  //     expect(getDeviceByGroupIdSpy).not.toHaveBeenCalledWith(mockDeviceGroupId);

  //     // Additional assertions if needed for other scenarios based on the specific implementation and data.
  //     // For example, checking if createCampaignData.devices is cleared when selectedDevice is not "Device Groups".
  //   });

  //   it('should update selectedDeviceGroup and clear createCampaignData.devices when selectedDevice is not "Device Groups"', () => {
  //     // Arrange: Set up test data
  //     const mockItem = { deviceGroupId: 456, otherProperty: 'otherValue' };
  //     const mockSelectedDevice = 'Some Other Device';

  //     // Act: Call the onSelectItem method with the mock item
  //     component.onSelectItem(mockItem);

  //     // Assert: Verify that selectedDeviceGroup is updated correctly
  //     expect(component.selectedDeviceGroup).toBe(mockItem);

  //     // Assert: Verify that createCampaignData.devices is cleared when selectedDevice is not "Device Groups"
  //     expect(component.createCampaignData.devices).toEqual([]);
  //   });
  // });

  // it('should set package data and packageDataCount when event is defined', () => {
  //   // Arrange: Create a mock event with some sample data
  //   const mockEvent = { data: { /* add sample data here */ } };

  //   // Act: Call the packageSelectedEvent method with the mock event
  //   component.packageSelectedEvent(mockEvent);

  //   // Assert: Verify that the package data, packageDataCount, and localStorage are updated correctly
  //   expect(component.createCampaignData.packageData).toEqual(mockEvent.data);
  //   expect(component.packageDataCount).toBe(1);
  //   expect(localStorage.getItem('selectedPackageVersionId')).toEqual(JSON.stringify(mockEvent));
  //   expect(component.packageSelectedCheck).toBeTruthy();
  // });

  // it('should clear package data and packageDataCount when event is undefined', () => {
  //   // Arrange: Set some initial values to packageSelectedCheck and packageDataCount
  //   component.packageSelectedCheck = true;
  //   component.packageDataCount = 5;

  //   // Act: Call the packageSelectedEvent method with undefined event
  //   component.packageSelectedEvent(undefined);

  //   // Assert: Verify that the package data, packageDataCount, and localStorage are cleared
  //   //expect(component.createCampaignData.packageData).toBeUndefined();
  //   expect(component.packageDataCount).toBe(0);
  //   expect(localStorage.getItem('selectedPackageVersionId')).toBeNull();
  //   expect(component.packageSelectedCheck).toBeFalsy();
  // });

  // it('should update the current page when afterPageSelected is called', () => {
  //   // Arrange: Set some initial value for CURR_PAGE and create a mock page number
  //   component.CURR_PAGE = 1;
  //   const mockPageNumber = 2;

  //   // Act: Call the afterPageSelected method with the mock page number
  //   component.afterPageSelected(mockPageNumber);

  //   // Assert: Verify that the CURR_PAGE is updated with the mock page number
  //   expect(component.CURR_PAGE).toBe(mockPageNumber);
  // });

  // it('should call the changeRadioButton method with the correct parameters', () => {
  //   // Arrange: Set up any necessary test data or conditions
  //   const type = 'selectedConnectionStatus';
  //   const data = {
  //     value: 'Connected' // Mock selected connection status
  //   };

  //   // Spy on the changeRadioButton method
  //   spyOn(component, 'changeRadioButton');

  //   // Act: Call the conStateChange method
  //   component.conStateChange(type, data);

  //   // Assert: Verify that the changeRadioButton method is called with the correct parameters
  //   expect(component.changeRadioButton).toHaveBeenCalledWith('Connected', 'selectedConnectionStatus');
  // });

  // it('should return true if currentDeviceType is not defined', () => {
  //   // Arrange: Set up any necessary test data or conditions
  //   component.currentDeviceType = undefined;

  //   // Act: Call the showBusFilters method
  //   const result = component.showBusFilters();

  //   // Assert: Verify that the method returns true when currentDeviceType is not defined
  //   expect(result).toBeTruthy();
  // });

  // it('should return true if currentDeviceType is "Bus Validator_v2"', () => {
  //   // Arrange: Set up any necessary test data or conditions
  //   component.currentDeviceType = { deviceTypeName: 'Bus Validator_v2' };

  //   // Act: Call the showBusFilters method
  //   const result = component.showBusFilters();

  //   // Assert: Verify that the method returns true when currentDeviceType is "Bus Validator_v2"
  //   expect(result).toBeTruthy();
  // });

  // it('should return false if currentDeviceType is not "Bus Validator_v2"', () => {
  //   // Arrange: Set up any necessary test data or conditions
  //   component.currentDeviceType = { deviceTypeName: 'Some Other Device Type' };

  //   // Act: Call the showBusFilters method
  //   const result = component.showBusFilters();

  //   // Assert: Verify that the method returns false when currentDeviceType is not "Bus Validator_v2"
  //   expect(result).toBeFalsy();
  // });

  // it('should return false if currentDeviceType is not defined', () => {
  //   // Arrange: Set up any necessary test data or conditions
  //   component.currentDeviceType = undefined;

  //   // Act: Call the showTvmGateFilters method
  //   const result = component.showTvmGateFilters();

  //   // Assert: Verify that the method returns false when currentDeviceType is not defined
  //   expect(result).toBeFalsy();
  // });

  // it('should return false if currentDeviceType is not "Reversible Gate Barrier" or "Ticket Vending Machine"', () => {
  //   // Arrange: Set up any necessary test data or conditions
  //   component.currentDeviceType = { deviceTypeName: 'Some Other Device Type' };

  //   // Act: Call the showTvmGateFilters method
  //   const result = component.showTvmGateFilters();

  //   // Assert: Verify that the method returns false when currentDeviceType is not "Reversible Gate Barrier" or "Ticket Vending Machine"
  //   expect(result).toBeFalsy();
  // });

  // it('should return true if currentDeviceType is "Reversible Gate Barrier"', () => {
  //   // Arrange: Set up any necessary test data or conditions
  //   component.currentDeviceType = { deviceTypeName: 'Reversible Gate Barrier' };

  //   // Act: Call the showTvmGateFilters method
  //   const result = component.showTvmGateFilters();

  //   // Assert: Verify that the method returns true when currentDeviceType is "Reversible Gate Barrier"
  //   expect(result).toBeTruthy();
  // });

  // it('should return true if currentDeviceType is "Ticket Vending Machine"', () => {
  //   // Arrange: Set up any necessary test data or conditions
  //   component.currentDeviceType = { deviceTypeName: 'Ticket Vending Machine' };

  //   // Act: Call the showTvmGateFilters method
  //   const result = component.showTvmGateFilters();

  //   // Assert: Verify that the method returns true when currentDeviceType is "Ticket Vending Machine"
  //   expect(result).toBeTruthy();
  // });

  
  // // it('should call getAllPackages, getDeviceTypes, getDeviceGroups, and getActiveFaults on ngOnInit', () => {
  // //   // Arrange: Spy on the methods
  // //   const getAllPackagesSpy = spyOn(component, 'getAllPackages');
  // //   const getDeviceTypesSpy = spyOn(component, 'getDeviceTypes');
  // //   const getDeviceGroupsSpy = spyOn(component, 'getDeviceGroups');
  // //   const getActiveFaultsSpy = spyOn(component, 'getActiveFaults');
  
  // //   // Act: Call the ngOnInit method
  // //   component.ngOnInit();
  
  // //   // Assert: Verify that the methods are called
  // //   expect(getAllPackagesSpy).toHaveBeenCalled();
  // //   expect(getDeviceTypesSpy).toHaveBeenCalled();
  // //   expect(getDeviceGroupsSpy).toHaveBeenCalled();
  // //   expect(getActiveFaultsSpy).toHaveBeenCalled();
  // // });
  
 
});

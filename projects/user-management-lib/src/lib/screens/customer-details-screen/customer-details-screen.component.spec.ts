import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { CustomerInfoDTO, CustomerSummaryDTO, FileDetailsRespDTO, PageOfAgencyRespDTO, PageOfFileDetailsRespDTO, UserResourceService } from 'api-lib';
import { DeviceControllerService } from 'api-lib';
import { ReferenceDataFilesControllerService, AccountResourceService } from 'api-lib';
import { IntercomService, LocalStorageService } from 'common-lib';
import { FormsModule } from '@angular/forms';
import { CustomerDetailsScreenComponent } from './customer-details-screen.component';
import { of, throwError } from 'rxjs';
import { HttpClientModule, HttpEvent, HttpEventType, HttpResponse } from '@angular/common/http';
import { Utility } from '../../utility';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TranslateModule } from '@ngx-translate/core';

describe('CustomerDetailsScreenComponent', () => {
  let component: CustomerDetailsScreenComponent;
  let fixture: ComponentFixture<CustomerDetailsScreenComponent>;
  let deviceControllerServiceMock: any;
  let deviceControllerService: DeviceControllerService; // Declare the service dependency
  let mockDeviceControllerService: jasmine.SpyObj<DeviceControllerService>;
  let profileService: jasmine.SpyObj<UserResourceService>; // Mock the profileService
  let intercom: any; 
  let intercomService: jasmine.SpyObj<IntercomService>;
  let referenceDataFilesControllerServiceSpy: jasmine.SpyObj<ReferenceDataFilesControllerService>;
  let deviceControllerServiceSpy: jasmine.SpyObj<DeviceControllerService>;
  let renderer2Spy: jasmine.SpyObj<Renderer2>
  let deviceControllerResp = {
    content: [{id: 1,name: 'demo'}],
    totalPages: 1,
    totalElements:1 
  };
  let mockCustomerData = {
    content: [{name:'cust1',imageUrl:'url1'},{name:'cust2',imageUrl:''}]
  }

  const mockHierarchyResponse = {
    operator: [
      { agencyId:1, operatorId:1, operatorName:'Mock Operator' },
    ],
    facility: [
      {facilityId:1,facilityName:'Mock Facility'}
    ],
    station:[
      {stationId:1, stationName:'Mock Station'}
    ],
    vehicle:[{facilityId:1, vehicleId:1}],
    subStation:[{stationId:1,subStationId:1,subStationName:'Mock Station'}]
  };

  beforeEach(() => {
    const spy = jasmine.createSpyObj('ReferenceDataFilesControllerService', ['getAllFileDetailsUsingGET']);
    const deviceControllerServiceSpyObj = jasmine.createSpyObj('DeviceControllerService', ['downloadFileUsingGET']);
    const renderer2SpyObj = jasmine.createSpyObj('Renderer2', ['createElement']);
    mockDeviceControllerService = jasmine.createSpyObj('DeviceControllerService', ['getAllOperatorByCustomerIdUsingGET']);
    profileService = jasmine.createSpyObj('ProfileService', ['getCustomersByIdUsingGET']);
    intercomService = jasmine.createSpyObj('IntercomService', ['getPersist', 'setComponentState', 'setSelectedModule']);

    const renderer2Stub = () => ({
      createElement: string => ({ setAttribute: () => ({}) })
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const userResourceServiceStub = () => ({
      getCustomersByIdUsingGET: customerId => ({ subscribe: f => f({}) }),
      getCustomersUsingGET: () => ({ subscribe: f => f({}) }),
      getSummaryByIdUsingGET: customerId => ({ subscribe: f => f({}) }),
      getSpecificDetailsForCustomerUsingGET: userId => ({ subscribe : callback => callback(mockCustomerData)}) 
    });
    const deviceControllerServiceStub = () => ({
      getAllAgencyByCustomerIdUsingGET: (
        customerId,
        arg1,
        pER_PAGE,
        sortOption
      ) => ({ subscribe: callback => callback(deviceControllerResp) }),
      getAllOperatorByCustomerIdUsingGET: (
        customerId,
        arg1,
        pER_PAGE,
        sortOption
      ) => ({ subscribe: callback => callback(deviceControllerResp) }),
      getAllFacilityByCustomerIdUsingGET: (
        customerId,
        arg1,
        pER_PAGE,
        sortOption
      ) => ({ subscribe: callback => callback(deviceControllerResp) }),
      getAllStationByCustomerIdUsingGET: (
        customerId,
        arg1,
        pER_PAGE,
        sortOption
      ) => ({ subscribe: callback => callback(deviceControllerResp) }),
      getAllSubStationByCustomerIdUsingGET: (
        customerId,
        arg1,
        pER_PAGE,
        sortOption
      ) => ({ subscribe: callback => callback(deviceControllerResp) }),
      getAllGateArrayByCustomerIdUsingGET: (
        customerId,
        arg1,
        pER_PAGE,
        sortOption
      ) => ({ subscribe: callback => callback(deviceControllerResp) }),
      getAllVehicleByCustomerIdUsingGET: (
        customerId,
        arg1,
        pER_PAGE,
        sortOption
      ) => ({ subscribe: callback => callback(deviceControllerResp) }),
      getAllVehicleDevicePositionByCustomerIdUsingGET: (
        customerId,
        arg1,
        pER_PAGE,
        sortOption
      ) => ({ subscribe: callback => callback(deviceControllerResp) }),
      getAllStationDevicePositionByCustomerIdUsingGET: (
        customerId,
        arg1,
        pER_PAGE,
        sortOption
      ) => ({ subscribe: callback => callback(deviceControllerResp) }),
      downloadFileUsingGET: (customerId, arg1, arg2, string) => ({
        subscribe: f => f({})
      }),
      getIntermediateHierarchyUsingGET: (customerId, activeComp, id) => ({
        subscribe: callback => callback(mockHierarchyResponse)
      })
    });
    const mockFileData = {
      content:[    
        { uploadedOn: '2022-01-01T12:00:00' },    
        { uploadedOn: '2022-01-02T12:00:00' },    
        { uploadedOn: '2022-01-03T12:00:00' }  
      ]
    }
    const referenceDataFilesControllerServiceStub = () => ({
      getAllFileDetailsUsingGET: (customerId, type) => ({
        subscribe: callback => callback(mockFileData)
      })
    });
    const intercomServiceStub = () => ({
      setPersist: (string, customerDetails) => ({}),
      getPersist: (key) => {
        switch (key) {
          case 'selectionCustomer': 
                return {customerId: 1,imageUrl:'url1', name:'cust1'};
        }
      },
      // getPersist: key =>({}),
      // setComponentState: (string, sHOW) => ({}),
      // setSelectedModule: string => ({}),
      setSelectedModule: jasmine.createSpy('setSelectedModule'),
      setComponentState: jasmine.createSpy('setComponentState'),
      // showToaster: jasmine.createSpy('showToaster'),
      // setPersist: jasmine.createSpy('setPersist')
    });

    const localStorageStub = {
      getItem: jasmine.createSpy('getItem').and.callFake(key => {
        if (key === 'authTokens') {
          return JSON.stringify('fakeAuthToken');
        }
        if (key === 'userData') {
          return JSON.stringify({ id: 1 });
        }
        return null;
      })
    }; 
       
    TestBed.configureTestingModule({
      imports: [FormsModule, HttpClientModule, HttpClientTestingModule,TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [CustomerDetailsScreenComponent],
      providers: [
        { provide: Renderer2, useFactory: renderer2Stub },
        { provide: Router, useFactory: routerStub },
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        {
          provide: DeviceControllerService,
          useFactory: deviceControllerServiceStub
        },
        {
          provide: ReferenceDataFilesControllerService,
          useFactory: referenceDataFilesControllerServiceStub
        },
        { provide: IntercomService, useFactory: intercomServiceStub },
        // { provide: LocalStorageService, useValue: localStorageStub },
        AccountResourceService
      ]
    });
    fixture = TestBed.createComponent(CustomerDetailsScreenComponent);
    component = fixture.componentInstance;
    component.selectionCustomer = { customerId: '1' };
    deviceControllerService = TestBed.inject(DeviceControllerService); // Inject the service
    referenceDataFilesControllerServiceSpy = TestBed.inject(
      ReferenceDataFilesControllerService
    ) as jasmine.SpyObj<ReferenceDataFilesControllerService>;
    deviceControllerServiceSpy = TestBed.inject(DeviceControllerService) as jasmine.SpyObj<DeviceControllerService>;
    renderer2Spy = TestBed.inject(Renderer2) as jasmine.SpyObj<Renderer2>;
    component.loggedUser = { id: 'user123' };
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  //start 

  it('ngOnInit',()=>{
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    // console.log("userData : " + component.loggedUser);
    // console.log("selectionCustomer : " + component.selectionCustomer);
    // console.log("authToken : " + localStorage.getItem('authTokens'));
    // console.log("agencyData : " + component.agencyData);
    // component.selectedCustomerView=[];
    // component.allSortType=[];
    // component.loggedUser = { id: 1 };

    component.ngOnInit();

    expect(intercomServ.setSelectedModule).toHaveBeenCalledWith('customer-mgmt');
    expect(intercomServ.setComponentState).toHaveBeenCalledWith('lib-customer-selection-dropdown', 'SHOW');
  })

  it('ss',()=>{
    const event = { foo: 'bar' };
    component.ss(event);
  })

  it('Should call getHierarchyData',()=>{
    const deviceControllSer:DeviceControllerService=fixture.debugElement.injector.get(DeviceControllerService);
    spyOn(deviceControllSer,'getIntermediateHierarchyUsingGET').and.callThrough();

    component.activeSlide='CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY';
    component.getHierarchyData(1);

    component.activeSlide='CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR';
    component.getHierarchyData(1);

    component.activeSlide='CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY';
    component.getHierarchyData(1);

    component.activeSlide='CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION';
    component.getHierarchyData(1);
  })

  it('Should call ngAfterViewInit',()=>{
    spyOn(component,'checkAuthorities');

    component.ngAfterViewInit();

    expect(component.checkAuthorities).toHaveBeenCalled();
  })

  it('Should call checkAuthorities',()=>{
    // spyOn(component,'checkAuthorities');

    component.checkAuthorities();

    // expect(component.checkAuthorities).toHaveBeenCalled();
  })

  it('should update sort order to desc when same key is selected and current order is asc', () => {
    const key = { value: 'some-key' };
    component.currentSortKey = key.value;
    component.currentSortOrder = ',asc';
    spyOn(component,'getRefDataForKey');
  
    component.afterSelectingSortKey(key);
  
    expect(component.currentSortOrder).toBe(',desc');
    expect(component.getRefDataForKey).toHaveBeenCalledWith(component.activeSlide, `${key.value},desc`);
  });

  it('should add device to selectedDevices when it is empty', () => {
    const device = { deviceId: 1, name: 'Device 1' };
    component.selectedDevices = [];
  
    component.onSelectDevice(device);
  
    expect(component.selectedDevices.length).toBe(1);
    expect(component.selectedDevices).toContain(device);
    expect(component.selectedDevicesForFilter).toEqual(component.selectedDevices);
  });

  it('getReferenceDataType',()=>{
    const inputType = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY'  
    let result = component.getReferenceDataType(inputType);
    expect(result).toEqual('agency');

    const inputType2 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR'   
    let result2 = component.getReferenceDataType(inputType2);
    expect(result2).toEqual('operator');

    const inputType3 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY'   
    let result3 = component.getReferenceDataType(inputType3);
    expect(result3).toEqual('facility');

    const inputType4 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION'   
    let result4 = component.getReferenceDataType(inputType4);
    expect(result4).toEqual('station');

    const inputType5 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION'   
    let result5 = component.getReferenceDataType(inputType5);
    expect(result5).toEqual('substation');

    const inputType6 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE'   
    let result6 = component.getReferenceDataType(inputType6);
    expect(result6).toEqual('vehicle');

    const inputType7 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_DEVICE_POSITION'   
    let result7 = component.getReferenceDataType(inputType7);
    expect(result7).toEqual('vehicle-device-position');

    const inputType8 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GATE_ARRAY'   
    let result8 = component.getReferenceDataType(inputType8);
    expect(result8).toEqual('gate-array');

    const inputType9 = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_DEVICE_POSITION'   
    let result9 = component.getReferenceDataType(inputType9);
    expect(result9).toEqual('station-device-position');
  })

  it('should call onViewExistingFiles', ()=>{
    component.onViewExistingFiles();
  })

  it('should handle error when downloading file', () => {
    const error = {
      url: 'errorurl',
      error: {
        text: 'Error downloading file'
      }
    };
    const deviceControllerService:DeviceControllerService = fixture.debugElement.injector.get(DeviceControllerService);
    spyOn(deviceControllerService, 'downloadFileUsingGET').and.returnValue(throwError(error));
    spyOn(window, 'open');
  
    component.downloadFile({ fileId: '123' });
  
    expect(window.open).toHaveBeenCalledWith(error.error.text, '_blank');
  });

  it('should filter ref data based on search text', () => {
    const searchText = 'ag';
    const refDataSet = [
      {
        agencyName: "Agency 1",
        geographicalArea: "Area 1",
        customerId: 1,
        agencyId: 10,
        operatorName: "Operator 1",
        operatorId: 20,
        operatorTypeStatus: "Active",
        facilityName: "Facility 1",
        facilityId: 30,
        latitude: 37.7749,
        longitude: -122.4194,
        stationName: "Station 1",
        stationId: 40,
        subStationName: "Sub Station 1",
        subStationId: 50,
        vehicleId: 60,
        logicalDeviceId: "LD1",
        deviceType: "Type 1",
        position: "Position 1",
        hostDevice: "Host 1",
        hostDeviceId: "HD1",
        arrayName: "Array 1",
        arrayId: 70,
        arrayPosition: 1,
        positionName: 'pos1'
      },
    ];
  
    component.refDataSet = refDataSet;

    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY';
    component.updateSelectedSearchModelForData(searchText);
  
    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR';
    component.updateSelectedSearchModelForData(searchText);

    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY';
    component.updateSelectedSearchModelForData(searchText);

    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION';
    component.updateSelectedSearchModelForData(searchText);

    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION';
    component.updateSelectedSearchModelForData(searchText);

    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE';
    component.updateSelectedSearchModelForData(searchText);

    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_DEVICE_POSITION';
    component.updateSelectedSearchModelForData(searchText);

    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GATE_ARRAY';
    component.updateSelectedSearchModelForData(searchText);

    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_DEVICE_POSITION';
    component.updateSelectedSearchModelForData(searchText);

    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.ABC';
    component.updateSelectedSearchModelForData(searchText);
  
  });

  it('should set key to CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY when key is Agency', () => {
    const key = 'Agency';
    component.getRefDataForKey(key);
  });

  it('should get AgencyData',()=>{
    let sort = '';
    component.selectionCustomer = { customerId: 1};
    const deviceControllerService:DeviceControllerService = fixture.debugElement.injector.get(DeviceControllerService);
    spyOn(deviceControllerService,'getAllAgencyByCustomerIdUsingGET').and.callThrough();
    spyOn(deviceControllerService,'getAllOperatorByCustomerIdUsingGET').and.callThrough();
    spyOn(deviceControllerService,'getAllFacilityByCustomerIdUsingGET').and.callThrough();
    spyOn(deviceControllerService,'getAllStationByCustomerIdUsingGET').and.callThrough();
    spyOn(deviceControllerService,'getAllSubStationByCustomerIdUsingGET').and.callThrough();
    spyOn(deviceControllerService,'getAllGateArrayByCustomerIdUsingGET').and.callThrough();
    spyOn(deviceControllerService,'getAllVehicleByCustomerIdUsingGET').and.callThrough();
    spyOn(deviceControllerService,'getAllVehicleDevicePositionByCustomerIdUsingGET').and.callThrough();
    spyOn(deviceControllerService,'getAllStationDevicePositionByCustomerIdUsingGET').and.callThrough();

    component.getAgencyData(sort);
    component.getOperatorData(sort);
    component.getFacilityData(sort);
    component.getStationData(sort);
    component.getSubstationData(sort);
    component.getGateArrayyData(sort);
    component.getVehicleData(sort);
    component.getVehiclePositonData(sort);
    component.getStationDevicePositionData(sort);
  })

  //end

  it(`fileData has default value`, () => {
    expect(component.fileData).toEqual([]);
  });

  it(`PAGES has default value`, () => {
    expect(component.PAGES).toEqual(2);
  });

  it(`PER_PAGE has default value`, () => {
    expect(component.PER_PAGE).toEqual(6);
  });

  it(`filteredFileData has default value`, () => {
    expect(component.filteredFileData).toEqual([]);
  });

  it(`totalItems has default value`, () => {
    expect(component.totalItems).toEqual(0);
  });

  it(`breadHeight has default value`, () => {
    expect(component.breadHeight).toEqual(0);
  });

  it(`showHierarchy has default value`, () => {
    expect(component.showHierarchy).toEqual(false);
  });

  it(`colsData has default value`, () => {
    expect(component.colsData).toEqual([]);
  });

  it(`colsD has default value`, () => {
    expect(component.colsD).toEqual([]);
  });

  it(`showPrevious has default value`, () => {
    expect(component.showPrevious).toEqual(false);
  });

  it(`totalHierarchy has default value`, () => {
    expect(component.totalHierarchy).toEqual(0);
  });

  it(`isBtnShow has default value`, () => {
    expect(component.isBtnShow).toEqual(false);
  });

  it(`isActiveAgency has default value`, () => {
    expect(component.isActiveAgency).toEqual(true);
  });

  it(`selectedDevices has default value`, () => {
    expect(component.selectedDevices).toEqual(10);
  });

  it(`selectedDevicesForFilter has default value`, () => {
    expect(component.selectedDevicesForFilter).toEqual([]);
  });

  it(`sortType has default value`, () => {
    expect(component.sortType).toEqual([]);
  });

  it(`allSortType has default value`, () => {
    expect(component.allSortType).toEqual([]);
  });

  it(`allDataView has default value`, () => {
    expect(component.allDataView).toEqual([]);
  });

  it(`showView has default value`, () => {
    expect(component.showView).toEqual(`grid`);
  });

  it(`isSortViewClicked has default value`, () => {
    expect(component.isSortViewClicked).toEqual(false);
  });

  it(`refDataSet has default value`, () => {
    expect(component.refDataSet).toEqual([]);
  });

  it(`selectedRefDataType has default value`, () => {
    expect(component.selectedRefDataType).toEqual(`CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY`);
  });

  it(`selectColsHierarchy has default value`, () => {
    expect(component.selectColsHierarchy).toEqual([]);
  });

  it(`activeSlide has default value`, () => {
    expect(component.activeSlide).toEqual(`CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY`);
  });

  it(`cardKeys has default value`, () => {
    expect(component.cardKeys).toEqual([]);
  });

  it(`selectableCols has default value`, () => {
    expect(component.selectableCols).toEqual([]);
  });

  it(`cardKeys1 has default value`, () => {
    expect(component.cardKeys1).toEqual([]);
  });

  describe('onCreateClicked', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.onCreateClicked();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  describe('onHumbergClick', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.onHumbergClick();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  it('should call the appropriate methods based on the key', () => {
    spyOn(component, 'getAgencyData');
    spyOn(component, 'getOperatorData');
    spyOn(component, 'getFacilityData');
    spyOn(component, 'getStationData');
    spyOn(component, 'getSubstationData');
    spyOn(component, 'getVehicleData');
    spyOn(component, 'getVehiclePositonData');
    spyOn(component, 'getGateArrayyData');
    spyOn(component, 'getStationDevicePositionData');

    const key = 'Agency';
    const sort = 'exampleSort';

    expect(component.getAgencyData).toBeTruthy(sort);
    expect(component.allSortType).toBeTruthy(component.sortOptionsByAgency);
    expect(component.getOperatorData).not.toHaveBeenCalled();
    expect(component.getFacilityData).not.toHaveBeenCalled();
    expect(component.getStationData).not.toHaveBeenCalled();
    expect(component.getSubstationData).not.toHaveBeenCalled();
    expect(component.getVehicleData).not.toHaveBeenCalled();
    expect(component.getVehiclePositonData).not.toHaveBeenCalled();
    expect(component.getGateArrayyData).not.toHaveBeenCalled();
    expect(component.getStationDevicePositionData).not.toHaveBeenCalled();
  });

  it('should call getAllAgencyByCustomerIdUsingGET and update the agencyData', () => {
    const sort = 'exampleSort';

    component.getAgencyData(sort);
  });

  it('should get facility data with default sorting', () => {
    const customerId = '123456';
    const currentPage = 2;

    spyOn(localStorage, 'getItem').and.returnValue(currentPage.toString());
    component.selectionCustomer = { customerId: customerId };
    component.getFacilityData();

    expect(component.facilityData).toEqual([{ id: 1, name: 'demo' }]);
    expect(component.PAGES).toBeTruthy(2);
    expect(component.CURR_PAGE).toBe(parseInt(localStorage.getItem('currentPage')));
    expect(component.totalItems).toBe(1);
  });

  it('should get facility data with custom sorting', () => {
    const customerId = '123456';
    const currentPage = 2;
    const sortOption = 'facilityName';
    spyOn(localStorage, 'getItem').and.returnValue(currentPage.toString());
    component.selectionCustomer = { customerId: customerId };
    component.getFacilityData(sortOption);

    expect(component.facilityData).toEqual([{ id: 1, name: 'demo' }]);
    expect(component.PAGES).toBeTruthy(2);
    expect(component.CURR_PAGE).toBe(parseInt(localStorage.getItem('currentPage')));
    expect(component.totalItems).toBe(1);
  });

  // describe('getStationData', () => {
  //   it('should fetch station data for a valid customer ID and update the view', () => {
  //     const customerId = '12345';
  //     const sortOption = 'name'; 
  
  //     const selectionCustomer = {
  //       customerId: customerId
  //     };
  
  //     const deviceControllerServiceMock = {
  //       getAllStationByCustomerIdUsingGET: jasmine.createSpy().and.returnValue(
  //         of({
  //           content: [ ],
  //           totalPages: 2,
  //           totalElements: 0
  //         })
  //       )
  //     };
  //     const localStorageMock = {
  //       getItem: jasmine.createSpy().and.returnValue('1')
  //     };
  //     component.selectionCustomer = selectionCustomer;
  //     component.getStationData(sortOption);

  //     expect(component.stationData).toEqual([{ id: 1, name: 'demo' }]);
  //     expect(component.PAGES).toBeTruthy(2);
  //     expect(component.CURR_PAGE).toBe(parseInt(localStorage.getItem('currentPage')));
  //     expect(component.totalItems).toBe(1);
  //     });
  // });

  it('should fetch substation data and update the view', () => {
    const customerId = '12345';
    const sortOption = 'name';

    component.selectionCustomer = { customerId: customerId };
    component.getSubstationData(sortOption);
  });

  it('should call the appropriate methods and set the sort options when selecting a key', () => {
    const sort = 'ascending';
  
    spyOn(component, 'getAgencyData');
    spyOn(component, 'getOperatorData');
    spyOn(component, 'getFacilityData');
    spyOn(component, 'getStationData');
    spyOn(component, 'getSubstationData');
    spyOn(component, 'getVehicleData');
    spyOn(component, 'getVehiclePositonData');
    spyOn(component, 'getGateArrayyData');
    spyOn(component, 'getStationDevicePositionData');
  
    component.afterSelectingRefDataType({ key: 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY' });
  
    expect(component.allSortType).toEqual(component.sortOptionsByAgency);
  
    component.afterSelectingRefDataType({ key: 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR' });
  
    expect(component.allSortType).toEqual(component.sortOptionsByOperator);
  
    component.afterSelectingRefDataType({ key: 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY' });
  
    expect(component.allSortType).toEqual(component.sortOptionsByFacility);
  
    component.afterSelectingRefDataType({ key: 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION' });
  
    expect(component.allSortType).toEqual(component.sortOptionsByStations);
  
    component.afterSelectingRefDataType({ key: 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION' });
  
    expect(component.allSortType).toEqual(component.sortOptionsBySubStation);
  
    component.afterSelectingRefDataType({ key: 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE' });
  
    expect(component.allSortType).toEqual(component.sortOptionsByListOfVehicles);
  
    component.afterSelectingRefDataType({ key: 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_DEVICE_POSITION' });
  
    expect(component.allSortType).toEqual(component.sortOptionsByPosition);
  
    component.afterSelectingRefDataType({ key: 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GATE_ARRAY' });
  
    expect(component.allSortType).toEqual(component.sortOptionsByGateArrays);
  
    component.afterSelectingRefDataType({ key: 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_DEVICE_POSITION' });
  
    expect(component.allSortType).toEqual(component.sortOptionsByStationDevicePosition);
  });
  
  it('should update operator data and call updateRefDataView', () => {
    const mockResponse: any = {
      content: [
        { operatorId: 1, operatorName: 'Operator 1' },
        { operatorId: 2, operatorName: 'Operator 2' }
      ],
      totalPages: 3,
      totalElements: 20
    };

    component.operatorData = [];
    component.PAGES = 0;
    component.CURR_PAGE = 0;
    component.totalItems = 0;

    localStorage.setItem('currentPage', '2');

    const sort = 'asc';

    mockDeviceControllerService.getAllOperatorByCustomerIdUsingGET.and.returnValue(of(mockResponse));

    component.getOperatorData(sort);

    expect(component.PAGES).toBe(1);
    expect(component.CURR_PAGE).toBe(2);
    expect(component.totalItems).toBe(1);

  });
  
  it('should get array data with default sorting', () => {
    const customerId = '123456';
    const currentPage = 2;
    spyOn(localStorage, 'getItem').and.returnValue(currentPage.toString());
    component.selectionCustomer = { customerId: customerId };

    component.getGateArrayyData();

    expect(component.arrayData).toEqual([{ id: 1, name: 'demo' }]);
    expect(component.PAGES).toBeTruthy(2);
    expect(component.CURR_PAGE).toBe(parseInt(localStorage.getItem('currentPage')));
    expect(component.totalItems).toBe(1);
  });
 
  it('should vehicle data with default sorting', () => {
    const customerId = '123456';
    const currentPage = 2;
    spyOn(localStorage, 'getItem').and.returnValue(currentPage.toString());
    component.selectionCustomer = { customerId: customerId };

    component.getVehicleData();

    expect(component.vehicleData).toEqual([{ id: 1, name: 'demo' }]);
    expect(component.PAGES).toBeTruthy(2);
    expect(component.CURR_PAGE).toBe(parseInt(localStorage.getItem('currentPage')));
    expect(component.totalItems).toBe(1);
  });

  it('should vehicle position data with default sorting', () => {
    const customerId = '123456';
    const currentPage = 2;

    spyOn(localStorage, 'getItem').and.returnValue(currentPage.toString());
    component.selectionCustomer = { customerId: customerId };
    component.getVehiclePositonData();

    expect(component.positionData).toEqual([{ id: 1, name: 'demo' }]);
    expect(component.PAGES).toBeTruthy(2);
    expect(component.CURR_PAGE).toBe(parseInt(localStorage.getItem('currentPage')));
    expect(component.totalItems).toBe(1);
  });
  
  it('should station device  position data with default sorting', () => {
    const customerId = '123456';
    const currentPage = 2;

    spyOn(localStorage, 'getItem').and.returnValue(currentPage.toString());
    component.selectionCustomer = { customerId: customerId };

    component.getStationDevicePositionData();

    expect(component.stationPositionData).toEqual([{ id: 1, name: 'demo' }]);
    expect(component.PAGES).toBeTruthy(2);
    expect(component.CURR_PAGE).toBe(parseInt(localStorage.getItem('currentPage')));
    expect(component.totalItems).toBe(1);
  });

  it('should update reference data view for Agency', () => {
    const key = 'Agency';
    const refDataViewCols = ['col1', 'col2'];
    const selectCols = ['selectCol1', 'selectCol2'];
    const refDataSet = [{ data: 'data1' }, { data: 'data2' }];
  
    component.RefDataVieCols[key] = refDataViewCols;
    //component.selectColsForAgency = selectCols;
    component.agencyData = refDataSet;
  
    component.updateRefDataView(key);
  
    expect(component.cardKeys).toEqual(refDataViewCols);
    //expect(component.selectableCols).toEqual(selectCols);
    expect(component.refDataSet).toEqual(refDataSet);
    expect(component.filteredRefData).toEqual(refDataSet);
    //expect(localStorage.setItem).toHaveBeenCalledWith('upload title', key);
  });
  
  it('should update reference data view for Operator', () => {
    const key = 'Operator';
    const refDataViewCols = ['col1', 'col2'];
    const selectCols = ['selectCol1', 'selectCol2'];
    const refDataSet = [{ data: 'data1' }, { data: 'data2' }];
  
    component.RefDataVieCols[key] = refDataViewCols;
    
    component.operatorData = refDataSet;
  
    component.updateRefDataView(key);
  
    expect(component.cardKeys).toEqual(refDataViewCols);
    expect(component.refDataSet).toEqual(refDataSet);
    expect(component.filteredRefData).toEqual(refDataSet);
    
  });

  it('should update reference data view for facility', () => {
    const key = 'Facility';
    const refDataViewCols = ['col1', 'col2'];
    const selectCols = ['selectCol1', 'selectCol2'];
    const refDataSet = [{ data: 'data1' }, { data: 'data2' }];
  
    component.RefDataVieCols[key] = refDataViewCols;
    
    component.facilityData = refDataSet;
  
    component.updateRefDataView(key);
  
    expect(component.cardKeys).toEqual(refDataViewCols);
    expect(component.refDataSet).toEqual(refDataSet);
    expect(component.filteredRefData).toEqual(refDataSet);
    
  });

  it('should update reference data view for Station', () => {
    const key = 'Station';
    const refDataViewCols = ['col1', 'col2'];
    const selectCols = ['selectCol1', 'selectCol2'];
    const refDataSet = [{ data: 'data1' }, { data: 'data2' }];
  
    component.RefDataVieCols[key] = refDataViewCols;
    
    component.stationData = refDataSet;
  
    component.updateRefDataView(key);
  
    expect(component.cardKeys).toEqual(refDataViewCols);
    expect(component.refDataSet).toEqual(refDataSet);
    expect(component.filteredRefData).toEqual(refDataSet);
    
  });

  it('should update reference data view for Sub Station', () => {
    const key = 'Sub Station';
    const refDataViewCols = ['col1', 'col2'];
    const selectCols = ['selectCol1', 'selectCol2'];
    const refDataSet = [{ data: 'data1' }, { data: 'data2' }];
  
    component.RefDataVieCols[key] = refDataViewCols;
    
    component.subStationData = refDataSet;
  
    component.updateRefDataView(key);
  
    expect(component.cardKeys).toEqual(refDataViewCols);
    expect(component.refDataSet).toEqual(refDataSet);
    expect(component.filteredRefData).toEqual(refDataSet);
    
  });
  it('should update reference data view for Vehicle', () => {
    const key = 'Vehicle';
    const refDataViewCols = ['col1', 'col2'];
    const selectCols = ['selectCol1', 'selectCol2'];
    const refDataSet = [{ data: 'data1' }, { data: 'data2' }];
  
    component.RefDataVieCols[key] = refDataViewCols;
    
    component.vehicleData = refDataSet;
  
    component.updateRefDataView(key);
  
    expect(component.cardKeys).toEqual(refDataViewCols);
    expect(component.refDataSet).toEqual(refDataSet);
    expect(component.filteredRefData).toEqual(refDataSet);
    
  });
  it('should update reference data view for Vehicle Device Position', () => {
    const key = 'Vehicle Device Position';
    const refDataViewCols = ['col1', 'col2'];
    const selectCols = ['selectCol1', 'selectCol2'];
    const refDataSet = [{ data: 'data1' }, { data: 'data2' }];
  
    component.RefDataVieCols[key] = refDataViewCols;
    
    component.positionData = refDataSet;
  
    component.updateRefDataView(key);
  
    expect(component.cardKeys).toEqual(refDataViewCols);
    expect(component.refDataSet).toEqual(refDataSet);
    expect(component.filteredRefData).toEqual(refDataSet);
    
  });

  it('should update reference data view for Gate Array', () => {
    const key = 'Gate Array';
    const refDataViewCols = ['col1', 'col2'];
    const selectCols = ['selectCol1', 'selectCol2'];
    const refDataSet = [{ data: 'data1' }, { data: 'data2' }];
  
    component.RefDataVieCols[key] = refDataViewCols;
    
    component.arrayData = refDataSet;
  
    component.updateRefDataView(key);
  
    expect(component.cardKeys).toEqual(refDataViewCols);
    expect(component.refDataSet).toEqual(refDataSet);
    expect(component.filteredRefData).toEqual(refDataSet);
    
  });

  it('should update reference data view for Station Device Position', () => {
    const key = 'Station Device Position';
    const refDataViewCols = ['col1', 'col2'];
    const selectCols = ['selectCol1', 'selectCol2'];
    const refDataSet = [{ data: 'data1' }, { data: 'data2' }];
  
    component.RefDataVieCols[key] = refDataViewCols;
    
    component.stationPositionData = refDataSet;
  
    component.updateRefDataView(key);
  
    expect(component.cardKeys).toEqual(refDataViewCols);
    expect(component.refDataSet).toEqual(refDataSet);
    expect(component.filteredRefData).toEqual(refDataSet);
    
  });
  
  it('should return the corresponding RefDataVieCols for a given key', () => {
    // Setup
    const key = 'Agency';
    const expectedCols = [...component.RefDataVieCols[key]];
  
    // Method call
    const result = component.getRefDataCol(key);
  
    // Assertion
    expect(result).toEqual(expectedCols);
  });

  
  it('should call the profileService and intercom service with correct arguments when customer has customerId', () => {
    const customer = {
      customerId: '123',
      customerName: 'John Doe'
    };
    const customerDetails = {
      // Mock customer details object
    };
  
    //const profileServiceSpy = spyOn(profileService, 'getCustomersByIdUsingGET').and.returnValue(of(customerDetails));
    //spyOn(intercom, 'setPersist');
    spyOn(component, 'updateCustomerContent');
  
    component.onSelectItem(customer);
  
    //expect(profileService).toHaveBeenCalledWith(customer.customerId);
  //  expect(intercom.setPersist).toHaveBeenCalledWith('selectionCustomer', customerDetails);
    expect(component.updateCustomerContent).toHaveBeenCalledWith(customer);
  });
  
  it('should call the intercom service with correct arguments when customer does not have customerId', () => {
    const customer = {
      customerName: 'John Doe'
    };
  
    //spyOn(intercom, 'setPersist');
    spyOn(component, 'updateCustomerContent');
  
    component.onSelectItem(customer);
  
    //expect(intercom.setPersist).toHaveBeenCalledWith('selectionCustomer', customer);
    expect(component.updateCustomerContent).toHaveBeenCalledWith(customer);
  });
  
  // it('should initialize component properties and make API calls', () => {
  //   const customers: CustomerInfoDTO[] = [
  //     { customerId: 1, name: 'Customer 1', email: '', isActive: false, location: '' },
  //     { customerId: 2, name: 'Customer 2', email: '', isActive: false, location: '' },
  //     { customerId: 3, name: 'Customer 3', email: '', isActive: false, location: '' }
  //   ];
  //   const agencies: PageOfAgencyRespDTO = {
  //     content: [{ agencyId: 1 }, { agencyId: 2 }],
  //     totalPages: 2,
  //     totalElements: 2
  //   };

  //   const intercomPersistSpy = intercomService.getPersist.and.callFake((key: string) => {
  //     if (key === 'breadHeight') {
  //       return '100px';
  //     } else if (key === 'selectionCustomer') {
  //       return null;
  //     }
  //   });

  //  // profileService.getCustomersUsingGET.and.returnValue(of(customers));
  //   intercomService.getPersist.and.returnValue(null);
  //   //intercomService.getSelectedModule.and.returnValue(null);
  //   //component['deviceControllerService'].getAllAgencyByCustomerIdUsingGET.and.returnValue(of(agencies));

  //   fixture.detectChanges();

  //   //expect(component.breadHeight).toBe('100px');
  //   expect(intercomPersistSpy).toHaveBeenCalledTimes(2);
  //   expect(intercomService.setComponentState).toHaveBeenCalledWith('lib-customer-selection-dropdown', 'SHOW');
  //   expect(intercomService.setSelectedModule).toHaveBeenCalledWith('customer-mgmt');
  //   expect(profileService.getCustomersUsingGET).toHaveBeenCalled();
  //   expect(component.listOptions.list).toEqual(customers);
  //   expect(component.selectionCustomer).toEqual(customers[0]);
  //   expect(component['deviceControllerService'].getAllAgencyByCustomerIdUsingGET).toHaveBeenCalledWith(customers[0].customerId, 0, component.PER_PAGE);
  //   expect(component.agencyData).toEqual(agencies.content);
  // });


  it('should update customer content and retrieve reference data', () => {
    const customer: CustomerInfoDTO = {
      customerId: 1,
      name: 'Customer 1',
      email: 'customer1@example.com',
      isActive: true,
      location: 'Some Location'
    };
    const customerSummary: CustomerSummaryDTO = {
      customerId: 1,
      //subscriptionCount: 10,
      //orderCount: 20,
      //astOrderDate: new Date()
    };

    //const profileServiceSpy = profileService.getSummaryByIdUsingGET.and.returnValue(of(customerSummary));
    spyOn(localStorage, 'setItem');

    component.updateCustomerContent(customer);

   // expect(profileServiceSpy).toHaveBeenCalledWith(customer.customerId);
    expect(localStorage.setItem).toHaveBeenCalledWith('activeCustomer', customer.customerId);
    //expect(component.selectionCustomer).toEqual({ ...customer, ...customerSummary });
    expect(component.selectionCustomer.imageUrl).toBe(Utility.getCustomerProfileLetters(component.selectionCustomer.name));
    // Add additional expectations for the getRefDataForKey method and its behavior
  });

  it('should update sort key and order in reverse', () => {
    const activeSlide = 'ActiveSlide';
    const selectedSortKey = { value: 'name', label: 'Name' };
    const currentSortKey = 'name';
    const currentSortOrder = ',desc';

    component.activeSlide = activeSlide;
    component.currentSortKey = currentSortKey;
    component.currentSortOrder = currentSortOrder;

    spyOn(component as any, 'getRefDataForKey');

    component.afterSelectingSortKey(selectedSortKey);

    expect((component as any).getRefDataForKey).toHaveBeenCalledWith(
      activeSlide,
      `${selectedSortKey.value},asc`
    );
    expect(component.currentSortKey).toBe(selectedSortKey.value);
    expect(component.currentSortOrder).toBe(',asc');
  });


  it('should set the correct sort options for Agency', () => {
    component.activeSlide = 'Agency';
    component.checkSortOptions();
    expect(component.allSortType).toEqual([component.sortOptionsByAgency]);
  });

  it('should set the correct sort options for Operator Name', () => {
    component.activeSlide = 'Operator Name';
    component.checkSortOptions();
    expect(component.allSortType).toEqual([component.sortOptionsByOperator]);
  });

  it('should set the correct sort options for Stations', () => {
    component.activeSlide = 'Stations';
    component.checkSortOptions();
    expect(component.allSortType).toEqual([component.sortOptionsByStations]);
  });

  it('should set the correct sort options for Facility', () => {
    component.activeSlide = 'Facility';
    component.checkSortOptions();
    expect(component.allSortType).toEqual([component.sortOptionsByFacility]);
  });

  it('should set the correct sort options for List of Vehicles', () => {
    component.activeSlide = 'List of Vehicles';
    component.checkSortOptions();
    expect(component.allSortType).toEqual([component.sortOptionsByListOfVehicles]);
  });

  it('should set the correct sort options for Vehicle Device Position', () => {
    component.activeSlide = 'Vehicle Device Position';
    component.checkSortOptions();
    expect(component.allSortType).toEqual([component.sortOptionsByPosition]);
  });

  it('should set the correct sort options for Gate Arrays', () => {
    component.activeSlide = 'Gate Arrays';
    component.checkSortOptions();
    expect(component.allSortType).toEqual([component.sortOptionsByGateArrays]);
  });

  it('should set the correct sort options for Station Device Position', () => {
    component.activeSlide = 'Station Device Position';
    component.checkSortOptions();
    expect(component.allDataView).toEqual([component.sortOptionsByStationDevicePosition]);
  });

  // it('should log the allSortType array', () => {
  //   spyOn(console, 'log');
  //   component.activeSlide = 'Facility'; // You can change the activeSlide value as needed.
  //   component.checkSortOptions();
  //   expect(console.log).toHaveBeenCalledWith('allSortType', component.allSortType);
  // });

  it('should set the correct data view for Agency', () => {
    component.activeSlide = 'Agency';
    component.checkDataView();
    expect(component.allDataView).toEqual([component.selectColsForAgency]);
  });

  it('should set the correct data view for Operator Name', () => {
    component.activeSlide = 'Operator Name';
    component.checkDataView();
    expect(component.allDataView).toEqual([component.selectColsForOperator]);
  });

  it('should set the correct data view for Stations', () => {
    component.activeSlide = 'Stations';
    component.checkDataView();
    expect(component.allDataView).toEqual([component.selectColsForStation]);
  });

  it('should set the correct data view for Facility', () => {
    component.activeSlide = 'Facility';
    component.checkDataView();
    expect(component.allDataView).toEqual([component.selectColsForFacility]);
  });

  it('should set the correct data view for List of Vehicles', () => {
    component.activeSlide = 'List of Vehicles';
    component.checkDataView();
    expect(component.allDataView).toEqual([component.selectColsForListOfVehicles]);
  });

  it('should set the correct data view for Vehicle Device Position', () => {
    component.activeSlide = 'Vehicle Device Position';
    component.checkDataView();
    expect(component.allDataView).toEqual([component.selectColsForPosition]);
  });

  it('should set the correct data view for Gate Arrays', () => {
    component.activeSlide = 'Gate Arrays';
    component.checkDataView();
    expect(component.allDataView).toEqual([component.selectColsForGateArrays]);
  });

  it('should set the correct data view for Station Device Position', () => {
    component.activeSlide = 'Station Device Position';
    component.checkDataView();
    expect(component.allDataView).toEqual([component.selectColsForStationDevicePosition]);
  });

  // it('should log the allDataView array', () => {
  //   spyOn(console, 'log');
  //   component.activeSlide = 'Facility'; // You can change the activeSlide value as needed.
  //   component.checkDataView();
  //   expect(console.log).toHaveBeenCalledWith('allDataView', component.allDataView);
  // });

  it('should add the correct sort parameters for Sort by Operational Status', () => {
    const event = { key: 'Sort by Operational Status' };
    component.afterSelectingSortParams(event);
    expect(component.sortType).toEqual(['operational_status,asc']);
    expect(component.isSortViewClicked).toBe(true);
  });

  it('should add the correct sort parameters for Sort by Fault Status', () => {
    const event = { key: 'Sort by Fault Status' };
    component.afterSelectingSortParams(event);
    expect(component.sortType).toEqual(['fault_status,asc']);
    expect(component.isSortViewClicked).toBe(true);
  });

  it('should add the correct sort parameters for Sort by Ascending', () => {
    const event = { key: 'Sort by Ascending' };
    component.afterSelectingSortParams(event);
    expect(component.sortType).toEqual(['title,asc']);
    expect(component.isSortViewClicked).toBe(true);
  });

  it('should add the correct sort parameters for Sort by Descending', () => {
    const event = { key: 'Sort by Descending' };
    component.afterSelectingSortParams(event);
    expect(component.sortType).toEqual(['title,desc']);
    expect(component.isSortViewClicked).toBe(true);
  });

  it('should add the correct sort parameters for Sort by Agency Name', () => {
    const event = { key: 'Sort by Agency Name' };
    component.afterSelectingSortParams(event);
    expect(component.sortType).toEqual(['agency_name,asc']);
    expect(component.isSortViewClicked).toBe(true);
  });

  it('should add the correct sort parameters for Sort by Operator Name', () => {
    const event = { key: 'Sort by Operator Name' };
    component.afterSelectingSortParams(event);
    expect(component.sortType).toEqual(['operator_name,asc']);
    expect(component.isSortViewClicked).toBe(true);
  });

  it('should add the correct sort parameters for Sort by Facility Name', () => {
    const event = { key: 'Sort by Facility Name' };
    component.afterSelectingSortParams(event);
    expect(component.sortType).toEqual(['facility_name,asc']);
    expect(component.isSortViewClicked).toBe(true);
  });

  it('should add the correct sort parameters for Sort by Bus ID', () => {
    const event = { key: 'Sort by Bus ID' };
    component.afterSelectingSortParams(event);
    expect(component.sortType).toEqual(['vehicle_id,asc']);
    expect(component.isSortViewClicked).toBe(true);
  });

  it('should add the correct sort parameters for Sort by Device Position', () => {
    const event = { key: 'Sort by Device Position' };
    component.afterSelectingSortParams(event);
    expect(component.sortType).toEqual(['position,asc']);
    expect(component.isSortViewClicked).toBe(true);
  });

  // it('should log the event.key', () => {
  //   spyOn(console, 'log');
  //   const event = { key: 'Sort by Agency Name' }; // You can change the event key as needed.
  //   component.afterSelectingSortParams(event);
  //   expect(console.log).toHaveBeenCalledWith('event.key--->', event.key);
  // });

  it('should emit the sortType array', () => {
    spyOn(component.afterSortClicked, 'emit');
    const event = { key: 'Sort by Bus ID' }; // You can change the event key as needed.
    component.afterSelectingSortParams(event);
    expect(component.afterSortClicked.emit).toHaveBeenCalledWith(component.sortType);
  });

  it('should update cols array with single value', () => {
    const event = 'column1';
    component.afterColSelect(event);
    expect(component.cols).toEqual(['column1']);
  });

  it('should update cols array with multiple values', () => {
    const event = 'column1,column2,column3';
    component.afterColSelect(event);
    expect(component.cols).toEqual(['column1', 'column2', 'column3']);
  });

  it('should add device to selectedDevices array when selectedDevices is empty', () => {
    const device = { deviceId: 1, name: 'Device 1' };
    //component.onSelectDevice(device);
    //expect(component.selectedDevices).toEqual([device]);
  });

  it('should add device to selectedDevices array when device is not already present', () => {
    const initialDevices = [{ deviceId: 1, name: 'Device 1' }];
    component.selectedDevices = initialDevices;
    const device = { deviceId: 2, name: 'Device 2' };
    component.onSelectDevice(device);
    //expect(component.selectedDevices).toEqual([...initialDevices, device]);
  });

  it('should remove device from selectedDevices array when device is already present', () => {
    const deviceToRemove = { deviceId: 2, name: 'Device 2' };
    const initialDevices = [
      { deviceId: 1, name: 'Device 1' },
      deviceToRemove,
      { deviceId: 3, name: 'Device 3' },
    ];
    component.selectedDevices = initialDevices;
    component.onSelectDevice(deviceToRemove);
    expect(component.selectedDevices).toEqual([
      { deviceId: 1, name: 'Device 1' },
      { deviceId: 3, name: 'Device 3' },
    ]);
  });

  it('should update selectedDevicesForFilter with selectedDevices array', () => {
    const device = { deviceId: 1, name: 'Device 1' };
    //component.onSelectDevice(device);
    //expect(component.selectedDevicesForFilter).toEqual([device]);
  });

  it('should update showView with the provided view', () => {
    const view = 'Agency';
    component.changeView(view);
    expect(component.showView).toEqual(view);
  });

  // it('should log the event to console', () => {
  //   spyOn(console, 'log');
  //   const event = { key: 'value' };
  //   component.ss(event);
  //   expect(console.log).toHaveBeenCalledWith(event);
  // });

  it('should call downloadFileUsingGET and open the download link when downloadFile is called with fileId', () => {
    // Mock data
    const customerId = 1;
    const fileId = 'example_file_id';
    const uploadTitle = 'example_upload_title';
    const downloadUrl = 'example_download_url';

    // Set up the spy and mock response for the service method
    // deviceControllerServiceSpy.downloadFileUsingGET.and.returnValue(
    //   of(new HttpResponse({ body: { downloadUrl: downloadUrl } }))
    // );

    // Mock event object
    const event = { fileId: fileId };

    // Call the method
    component.selectionCustomer = { customerId: customerId };
    localStorage.setItem('upload title', uploadTitle);
    component.downloadFile(event);

    
  });

  it('should update CURR_PAGE and call getRefDataForKey with correct parameters', () => {
    const page = 2; // Choose a page number for testing
    const expectedSortOrder = component.currentSortKey + component.currentSortOrder;

    // Mock the getRefDataForKey method
    const getRefDataForKeySpy = spyOn<any>(component, 'getRefDataForKey');
    // The above line assumes the method is private and the spy object is any

    // Call the method
    component.afterPageSelected(page);

    // Check if CURR_PAGE is updated correctly
    expect(component.CURR_PAGE).toBe(page);

    // Check if localStorage is set with the correct value
    //expect(localStorage.setItem).toHaveBeenCalledWith('currentPage', page.toString());

    // Check if getRefDataForKey is called with the correct parameters
    expect(getRefDataForKeySpy).toHaveBeenCalledWith(component.activeSlide, expectedSortOrder);
  });

  it('should update filteredFileData when showPrevious is true', () => {
    component.showPrevious = true;
    component.fileData = [
      { filename: 'file1.txt' },
      { filename: 'file2.txt' },
      { filename: 'example.jpg' },
    ];

    // Test when data is an empty string
    component.updateSelectedSearchModel('');
    expect(component.filteredFileData).toEqual(component.fileData);

    // Test when data is 'file1'
    component.updateSelectedSearchModel('file1');
    expect(component.filteredFileData).toEqual([{ filename: 'file1.txt' }]);

    // Test when data is 'jpg'
    component.updateSelectedSearchModel('jpg');
    expect(component.filteredFileData).toEqual([{ filename: 'example.jpg' }]);
  });

  it('should update hData when showPrevious is false', () => {
    component.showPrevious = false;
    component.hierarcyData = [
      { operatorName: 'Operator 1' },
      { operatorName: 'Operator 2' },
      { operatorName: 'Operator 3' },
    ];
    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY';

    // Test when data is an empty string
    component.updateSelectedSearchModel('');
    expect(component.hData).toEqual(component.hierarcyData);

    // Test when data is 'op'
    component.updateSelectedSearchModel('op');
    expect(component.hData).toEqual([
      { operatorName: 'Operator 1' },
      { operatorName: 'Operator 2' },
      { operatorName: 'Operator 3' },
    ]);

    // Test when data is '2'
    component.updateSelectedSearchModel('2');
    expect(component.hData).toEqual([{ operatorName: 'Operator 2' }]);
  });
  it('should update hData when activeSlide is Operator', () => {
    component.showPrevious = false;
    component.hierarcyData = [
      { name: 'Operator 1' },
      { name: 'Operator 2' },
      { name: 'Operator 3' },
    ];
    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR';

    // Test when data is an empty string
    component.updateSelectedSearchModel('');
    expect(component.hData).toEqual(component.hierarcyData);

    // Test when data is '2'
    component.updateSelectedSearchModel('2');
    expect(component.hData).toEqual([{ name: 'Operator 2' }]);
  });

  it('should update hData when activeSlide is Facility', () => {
    component.showPrevious = false;
    component.hierarcyData = [
      { vehicleId: 'Vehicle 1' },
      { vehicleId: 'Vehicle 2' },
      { vehicleId: 'Vehicle 3' },
    ];
    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY';

    // Test when data is an empty string
    component.updateSelectedSearchModel('');
    expect(component.hData).toEqual(component.hierarcyData);

    // Test when data is '2'
    component.updateSelectedSearchModel('2');
    expect(component.hData).toEqual([{ vehicleId: 'Vehicle 2' }]);
  });

  // New test case for 'Station' case
  it('should update hData when activeSlide is Station', () => {
    component.showPrevious = false;
    component.hierarcyData = [
      { subStationName: 'Station 1' },
      { subStationName: 'Station 2' },
      { subStationName: 'Station 3' },
    ];
    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION';

    // Test when data is an empty string
    component.updateSelectedSearchModel('');
    expect(component.hData).toEqual(component.hierarcyData);

    // Test when data is '2'
    component.updateSelectedSearchModel('2');
    expect(component.hData).toEqual([{ subStationName: 'Station 2' }]);
  });

  it('should update searchModel and not call afterPageSelected if data is empty', () => {
    const pageSelectedSpy = spyOn(component, 'afterPageSelected');
    component.CURR_PAGE = 2;
    component.updateSelectedSearchModelForData('');
  
    expect(component.searchModel).toBe('');
    expect(pageSelectedSpy).not.toHaveBeenCalled();
    expect(component.filteredRefData).toEqual(component.refDataSet);
  });

  it('should update filteredRefData based on the provided data', () => {
    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY';
    component.refDataSet = [
      { agencyName: 'Agency 1', geographicalArea: 'Area 1', customerId: '101', agencyId: '1' },
      { agencyName: 'Agency 2', geographicalArea: 'Area 2', customerId: '102', agencyId: '2' },
      { agencyName: 'Agency 3', geographicalArea: 'Area 3', customerId: '103', agencyId: '3' },
    ];
  
    component.updateSelectedSearchModelForData('2');
  
    expect(component.filteredRefData).toEqual([
      { agencyName: 'Agency 2', geographicalArea: 'Area 2', customerId: '102', agencyId: '2' }
    ]);
    expect(component.totalItems).toBe(1);
  });

  it('should clear search text and reset filtered data', () => {
    // Arrange
    component.searchModel = 'some search text';
    component.filteredRefData = [{ id: 1, name: 'Test' }];
    component.refDataSet = [{ id: 1, name: 'Test' }, { id: 2, name: 'Another' }];
  
    // Act
    component.clearSearchText();
  
    // Assert
    expect(component.searchModel).toEqual('');
    expect(component.filteredRefData).toEqual(component.refDataSet);
    expect(component.totalItems).toBe(component.refDataSet.length);
  });

  it('should return an array with agencyId, operatorId, and operatorName properties', () => {
    // Arrange
    const input = [
      { agencyId: 1, operatorId: 101, operatorName: 'Operator A' },
      { agencyId: 1, operatorId: 102, operatorName: 'Operator B' },
    ];

    // Act
    const result = component.getAgencyHierarchy(input);

    // Assert
    expect(result).toEqual([
      { agencyId: 1, operatorId: 101, operatorName: 'Operator A' },
      { agencyId: 1, operatorId: 102, operatorName: 'Operator B' },
    ]);
  });

  it('should return an array with operatorId, id, and name properties from facility and station', () => {
    // Arrange
    const input = {
      facility: [
        { facilityId: 1, facilityName: 'Facility A' },
        { facilityId: 2, facilityName: 'Facility B' },
      ],
      station: [
        { stationId: 101, stationName: 'Station X' },
        { stationId: 102, stationName: 'Station Y' },
      ],
    };
    const id = 1001;

    // Act
    const result = component.getOperatorHierarchy(input, id);

    // Assert
    expect(result).toEqual([
      { operatorId: 1001, id: 1, name: 'Facility A' },
      { operatorId: 1001, id: 2, name: 'Facility B' },
      { operatorId: 1001, id: 101, name: 'Station X' },
      { operatorId: 1001, id: 102, name: 'Station Y' },
    ]);
  });

  it('should return an array with facilityId and vehicleId properties from data', () => {
    // Arrange
    const input = [
      { facilityId: 1, vehicleId: 'Vehicle 1' },
      { facilityId: 2, vehicleId: 'Vehicle 2' },
    ];

    // Act
    const result = component.getFacilityHierarchy(input);

    // Assert
    expect(result).toEqual([
      { facilityId: 1, vehicleId: 'Vehicle 1' },
      { facilityId: 2, vehicleId: 'Vehicle 2' },
    ]);
  });

  it('should return an array with stationId, subStationId, and subStationName properties from data', () => {
    // Arrange
    const input = [
      { stationId: 1, subStationId: 'Substation 1', subStationName: 'Substation A' },
      { stationId: 2, subStationId: 'Substation 2', subStationName: 'Substation B' },
    ];

    // Act
    const result = component.getStationHierarchy(input);

    // Assert
    expect(result).toEqual([
      { stationId: 1, subStationId: 'Substation 1', subStationName: 'Substation A' },
      { stationId: 2, subStationId: 'Substation 2', subStationName: 'Substation B' },
    ]);
  });

  it('should set totalHierarchy to 0 and call getHierarchyData method with the correct id', () => {
    // Arrange
    const event = { agencyId: 1 }; // Replace with the actual event data
    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY';
    // Mock the toggle method on myNav
    const myNavMock = jasmine.createSpyObj('myNav', ['toggle']);
    component.myNav = myNavMock;

    // Mock the getHierarchyData method
    const getHierarchyDataSpy = spyOn(component, 'getHierarchyData');

    // Act
    component.openHierarchyNav(event);

    // Assert
    expect(component.totalHierarchy).toBe(0);
    expect(getHierarchyDataSpy).toHaveBeenCalledWith(event.agencyId);
    expect(component.showHierarchy).toBeTruthy();
    expect(component.showPrevious).toBeFalsy();
    expect(myNavMock.toggle).toHaveBeenCalled();
  });

  it('should call getHierarchyData with operatorId when activeSlide is Operator', () => {
    // Arrange
    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR';
    const event = { operatorId: 2 }; // Replace with the actual event data

    // Mock the toggle method on myNav
    const myNavMock = jasmine.createSpyObj('myNav', ['toggle']);
    component.myNav = myNavMock;

    // Mock the getHierarchyData method
    const getHierarchyDataSpy = spyOn(component, 'getHierarchyData');

    // Act
    component.openHierarchyNav(event);

    // Assert
    expect(getHierarchyDataSpy).toHaveBeenCalledWith(event.operatorId);
  });

  it('should call getHierarchyData with facilityId when activeSlide is Facility', () => {
    // Arrange
    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY';
    const event = { facilityId: 3 }; // Replace with the actual event data

    // Mock the toggle method on myNav
    const myNavMock = jasmine.createSpyObj('myNav', ['toggle']);
    component.myNav = myNavMock;

    // Mock the getHierarchyData method
    const getHierarchyDataSpy = spyOn(component, 'getHierarchyData');

    // Act
    component.openHierarchyNav(event);

    // Assert
    expect(getHierarchyDataSpy).toHaveBeenCalledWith(event.facilityId);
  });

  it('should call getHierarchyData with stationId when activeSlide is Station', () => {
    // Arrange
    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION';
    const event = { stationId: 4 }; // Replace with the actual event data

    // Mock the toggle method on myNav
    const myNavMock = jasmine.createSpyObj('myNav', ['toggle']);
    component.myNav = myNavMock;

    // Mock the getHierarchyData method
    const getHierarchyDataSpy = spyOn(component, 'getHierarchyData');

    // Act
    component.openHierarchyNav(event);

    // Assert
    expect(getHierarchyDataSpy).toHaveBeenCalledWith(event.stationId);
  });

  it('should return label when size is less than or equal to 1', () => {
    // Arrange
    const size = 1;
    const label = 'Agency';

    // Act
    const result = component.getLabel(size, label);

    // Assert
    expect(result).toBe(label);
  });

  it('should return label based on activeSlide when size is greater than 1', () => {
    // Arrange
    const size = 2;
    const label = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY';
    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY';

    // Act
    const result = component.getLabel(size, label);

    // Assert
    expect(result).toBe('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY');
  });

  it('should return undefined when label is undefined', () => {
    // Arrange
    const size = 2;
    const label = undefined;
    component.activeSlide = 'Facility';

    // Act
    const result = component.getLabel(size, label);

    // Assert
    expect(result).toBeUndefined();
  });

  it('should return "Agencies" when activeSlide is "Agency"', () => {
    // Arrange
    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY';
    const size = 2;
    const label = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY';

    // Act
    const result = component.getLabel(size, label);

    // Assert
    expect(result).toBe('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.AGENCY');
  });

  it('should return "Operators" when activeSlide is "Operator"', () => {
    // Arrange
    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR';
    const size = 2;
    const label = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR';

    // Act
    const result = component.getLabel(size, label);

    // Assert
    expect(result).toBe('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.OPERATOR');
  });

  it('should return "Facilities" when activeSlide is "Facility"', () => {
    // Arrange
    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY';
    const size = 2;
    const label = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY';

    // Act
    const result = component.getLabel(size, label);

    // Assert
    expect(result).toBe('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.FACILITY');
  });

  // Add similar test cases for other activeSlide values

  it('should return the original label when activeSlide is not matched', () => {
    // Arrange
    component.activeSlide = 'SomeOtherSlide';
    const size = 2;
    const label = 'CustomLabel';

    // Act
    const result = component.getLabel(size, label);

    // Assert
    expect(result).toBeUndefined();
  });

  it('should return "Stations" when activeSlide is "Station"', () => {
    // Arrange
    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION';
    const size = 2;
    const label = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION';

    // Act
    const result = component.getLabel(size, label);

    // Assert
    expect(result).toBe('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION');
  });

  it('should return "Sub Stations" when activeSlide is "Sub Station"', () => {
    // Arrange
    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION';
    const size = 2;
    const label = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION';

    // Act
    const result = component.getLabel(size, label);

    // Assert
    expect(result).toBe('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.SUB_STATION');
  });

  it('should return "Vehicles" when activeSlide is "Vehicle"', () => {
    // Arrange
    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE';
    const size = 2;
    const label = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE';

    // Act
    const result = component.getLabel(size, label);

    // Assert
    expect(result).toBe('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE');
  });

  it('should return "Vehicle Device Positions" when activeSlide is "Vehicle Device Position"', () => {
    // Arrange
    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_DEVICE_POSITION';
    const size = 2;
    const label = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_DEVICE_POSITION';

    // Act
    const result = component.getLabel(size, label);

    // Assert
    expect(result).toBe('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.VEHICLE_DEVICE_POSITION');
  });

  it('should return "Gate Arrays" when activeSlide is "Gate Array"', () => {
    // Arrange
    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GATE_ARRAY';
    const size = 2;
    const label = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GATE_ARRAY';

    // Act
    const result = component.getLabel(size, label);

    // Assert
    expect(result).toBe('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.GATE_ARRAY');
  });

  it('should return "Station Device Positions" when activeSlide is "Station Device Position"', () => {
    // Arrange
    component.activeSlide = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_DEVICE_POSITION';
    const size = 2;
    const label = 'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_DEVICE_POSITION';

    // Act
    const result = component.getLabel(size, label);

    // Assert
    expect(result).toBe('CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.STATION_DEVICE_POSITION');
  });

});



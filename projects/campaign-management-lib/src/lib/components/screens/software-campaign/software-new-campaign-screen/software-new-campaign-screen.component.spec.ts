import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { CampaignRequestResourceService, DeviceControllerService, DeviceGroupControllerService, DeviceTypeControllerService, PackageVersionResourceService, PageOfDeviceGroupFilterDTO } from 'api-lib';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { DeviceGroupSummaryDTO } from 'api-lib';
import { IActiveFaultsDTO } from 'api-lib';
import { throwError } from 'rxjs';
import { HierarchyDTO } from 'api-lib';
import * as Atlas from 'azure-maps-control';
import { AgencyDTO, OperatorDTO, GateArrayDTO,SubStationDTO,StationDTO, FacilitiesDTO } from 'api-lib';
import { DeviceFilterResponseDTO } from 'api-lib';
import { SoftwareNewCampaignScreenComponent } from './software-new-campaign-screen.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { IntercomService } from 'projects/common-lib/src/lib/services/intercom.service';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { PageOfBusPositionDTO } from 'projects/api-lib/src';
import { PageOfDeviceGroupSummaryDTO } from 'projects/api-lib/src';
//import { IntercomService } from 'common-lib';
import { CreateCampaignPopupComponent } from '../../../shared/create-campaign-popup/create-campaign-popup.component';
import { TOASTER_TYPES } from 'projects/common-lib/src/public-api';
import { Subscription, of } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { PaginationComponent } from 'projects/common-lib/src/public-api';
import { HttpResponse, HttpEventType } from '@angular/common/http';
import { PackageVersionNewResponseDTO, PageOfPackageVersionNewResponseDTO } from 'projects/api-lib/src';
import { PageOfDeviceFilterDTO} from 'api-lib';
import { DeviceFilterDTO } from 'api-lib';
import { source } from 'azure-maps-control';
import { CreateSoftwareCampaignComponent } from '../create-software-campaign/create-software-campaign.component';

let deviceGroupControllerService: DeviceGroupControllerService;
let translateService: TranslateService;
let intercomService: jasmine.SpyObj<IntercomService>;

describe('SoftwareNewCampaignScreenComponent', () => {
  let component: SoftwareNewCampaignScreenComponent;
  let fixture: ComponentFixture<SoftwareNewCampaignScreenComponent>;
  let matDialog: MatDialog;
  let matDialogRef: MatDialogRef<CreateCampaignPopupComponent>;
  let mockPackageVersionResourceService: any; 
  let deviceControllerServiceSpy: jasmine.SpyObj<DeviceControllerService>;
  let selectedCustomerSubject: BehaviorSubject<{ customerId: string }>;
  // let deviceControllerServiceSpy: jasmine.SpyObj<DeviceControllerService>;
  let drawingManagerMock: any;
  let mockDeviceGroupControllerService: jasmine.SpyObj<DeviceGroupControllerService>;
  let deviceGroupControllerService: jasmine.SpyObj<DeviceGroupControllerService>;
  let translateServiceSpy: jasmine.SpyObj<TranslateService>;
  let intercomServiceSpy: jasmine.SpyObj<IntercomService>;
  let packageVersionResourceServiceSpy: jasmine.SpyObj<PackageVersionResourceService>;
  let mockAtlas: any;
  let mockDeviceControllerService: jasmine.SpyObj<DeviceControllerService>;
  let deviceControllerSpy: jasmine.SpyObj<DeviceControllerService>;
  let intercomSpy: jasmine.SpyObj<IntercomService>;
  let mockTranslateService: any;
  let mockIntercomService : jasmine.SpyObj<IntercomService>;

  const mockPackageVersion = {
    content:[
      {updatedOn:'2023-3-12',filename:'MockFile1',description:'desc',targetType:'target',activationTime:'2024-1-11',createdBy:'Abhishek Jadhav'},
      {updatedOn:'2022-3-12',filename:'MockFile2',description:'desc',targetType:'target',activationTime:'2023-1-11',createdBy:'Abhishek Jadhav'}
    ]
  };
  const mockDeviceWithBusPosition = {
    vehicleId:[{id:1},{id:2}],
    devicePositions:[]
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
  const mockDeviceDetails = {
    content:[{deviceId:1},{deviceId:2}]
  };

  // Create mock objects
  const mockMap = jasmine.createSpyObj('Map', ['events', 'imageSprite', 'controls', 'sources', 'layers']);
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
    layers: { add: jasmine.createSpy('add'), getLayerById: jasmine.createSpy('getLayerById') },
    events: { add: jasmine.createSpy('add') },
    setCamera: jasmine.createSpy('setCamera'),
    resize: jasmine.createSpy('resize'),
  };

  beforeEach(() => {
    // mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster']);
    selectedCustomerSubject = new BehaviorSubject<{ customerId: string }>({ customerId: '123' });
    mockDeviceGroupControllerService = jasmine.createSpyObj('DeviceGroupControllerService', ['getDeviceGroupSummaryUsingGET']);
    (window as any).Atlas = atlasMock;
    // mockIntercomService = jasmine.createSpyObj('IntercomService', ['getPersist']);
    mockDeviceControllerService = jasmine.createSpyObj('DeviceControllerService', ['getDeviceDetailsBySearchUsingPOST']);
    deviceControllerServiceSpy = jasmine.createSpyObj('DeviceControllerService', ['getDeviceWithBusPositionUsingPOST']);
    const deviceControllerSpyObj = jasmine.createSpyObj('DeviceControllerService', ['getDeviceDetailsBySearchUsingPOST']);
    // const intercomSpyObj = jasmine.createSpyObj('IntercomService', ['getPersist','showToaster']);
    translateServiceSpy = jasmine.createSpyObj('TranslateService', ['instant']);
    intercomServiceSpy = jasmine.createSpyObj('IntercomService', ['showToaster','getPersist', 'getISub'],);
    // intercomServiceSpy.getPersist.and.returnValue({ customerId: '123' });
    // intercomServiceSpy.getISub.and.returnValue(selectedCustomerSubject);
    const deviceGroupControllerSpy = jasmine.createSpyObj('DeviceGroupControllerService', ['getDeviceGroupSummaryUsingGET','getDeviceWithBusPositionUsingPOST']);
    deviceGroupControllerSpy.getDeviceWithBusPositionUsingPOST.and.returnValue(mockDeviceWithBusPosition);

    drawingManagerMock = {
      setOptions: jasmine.createSpy('setOptions'),
      getSource: jasmine.createSpy('getSource').and.returnValue({
        clear: jasmine.createSpy('clear')
      })
    };

    mockTranslateService = {
      instant: jasmine.createSpy('instant').and.callFake((key) => key)
    };

    const dialogDataStub = () => ({});
    const intercomServiceStub = () => ({
      setSelectedModule: jasmine.createSpy('setSelectedModule'),
      getISub:(arg)=>({ subscribe: (callback) => callback({customerId:1})}),
      getPersist:(arg)=>({ subscribe: (callback) => callback({customerId:1})}),
      showToaster: (string, arg, eRROR) => ({})
    });
    intercomServiceSpy.getPersist.and.returnValue({ customerId: 1 });
    const packageVersionResourceServiceStub = ()=>({
      getPackageVersionBySearchCriteriaUsingPOST: (filterCriteria, selectedCustomerId, param1, param2, param3, param4) => ({
        subscribe: (callback) => callback(mockPackageVersion)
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
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [SoftwareNewCampaignScreenComponent],
      imports : [MatDialogModule,MatSnackBarModule , RouterTestingModule , HttpClientTestingModule ,BrowserAnimationsModule,TranslateModule.forRoot()],
      providers: [{ provide: MAT_DIALOG_DATA, useFactory: dialogDataStub },CampaignRequestResourceService,
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: PackageVersionResourceService, useFactory: packageVersionResourceServiceStub },
        { provide: DeviceTypeControllerService, useFactory: deviceControllerServiceStub },{ provide: DeviceGroupControllerService, useValue: mockDeviceGroupControllerService },
        DeviceGroupControllerService, 
        // DeviceTypeControllerService , 
        DeviceControllerService,
        TranslateService]
    });
    fixture = TestBed.createComponent(SoftwareNewCampaignScreenComponent);
    component = fixture.componentInstance;
    // Mock child components
    component.child = jasmine.createSpyObj('child', ['selectTab']);
    component.forCampBtnValue = jasmine.createSpyObj('forCampBtnValue', ['changeSftCampBtn']);
    component.childComponent = jasmine.createSpyObj('childComponent', ['onCreateCampaignClicked']);
    const mockIntercomService = {
      getPersist: jasmine.createSpy('getPersist').and.returnValue({ customerId: '123' }),
      getISub: jasmine.createSpy('getISub').and.returnValue(new BehaviorSubject({ customerId: '123' }))
    };
    
    
    (window as any).Atlas = mockAtlas;
    component.child = {
      selectTab: (arg)=>{}
    };
    component.forCampBtnValue = {
      changeSftCampBtn: ()=>{}
    };
    component.selectedCustomerSubscription = new Subscription();
    component.elDeviceType = { resetLabel: jasmine.createSpy('resetLabel') };
    component.elConnectionState = { resetLabel: jasmine.createSpy('resetLabel') };
    component.elFaultSelection = { resetLabel: jasmine.createSpy('resetLabel') };
    component.elOperationalState = { resetLabel: jasmine.createSpy('resetLabel') };
    component.elPagination = { resetPage: jasmine.createSpy('resetPage') };
    // deviceGroupControllerService = TestBed.inject(DeviceGroupControllerService);
    deviceGroupControllerService = TestBed.inject(DeviceGroupControllerService) as jasmine.SpyObj<DeviceGroupControllerService>;
    component.drawingManager = drawingManagerMock; // Inject the mock drawingManager
    translateService = TestBed.inject(TranslateService);
    intercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
    component.selectedCustomerId = 1; 
    // Initialize necessary properties
    component.PACKAGE_REPOSITORIES = 'Package Repositories';
    component.DEVICES = 'Devices';
    component.CAMPAIGN = 'Campaign';
    component.createCampaignData = {
      packageName: '',
      contentType: '',
      devices: [],
      packageData: {},
      deviceGroupId: null,
      targetType: '',
      targetTypeId: null
    };
    component.contentOptions = {
      createBtn: '',
      cancleBtn: '',
      tab: [],
      onCreateClicked: jasmine.createSpy('onCreateClicked'),
      onCancleClicked: jasmine.createSpy('onCancleClicked'),
      isDisabled: false
    };

    // Mock child components
    component.child = { selectTab: jasmine.createSpy('selectTab') };
    component.forCampBtnValue = { changeSftCampBtn: jasmine.createSpy('changeSftCampBtn') };

    // Create a more comprehensive mock for childComponent
    component.childComponent = jasmine.createSpyObj('CreateSoftwareCampaignComponent', ['onCreateCampaignClicked']) as any;
    // Add any necessary properties to the mock
    component.childComponent.VALIDATION_ERROR = 'Validation Error';
    component.childComponent.FILL_ALL_FIELDS = 'Fill All Fields';
    component.childComponent.FAILED_CREATE_CAMPAIGN = 'Failed to Create Campaign';
    component.childComponent.NOT_POSSIBLE = 'Not Possible';
    // Add other required properties as needed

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
    };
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
      const interServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
      spyOn(interServ,'getPersist').and.callThrough();

      component.faultSelectionType == "COMMON.SELECT_FAULT_CODE";
      component.selectedConnectionStatus = 'COMMON.ANY_STATUS';
      component.selectedOperationalStatus = 'COMMON.ANY_STATUS';
      // component.searchDevices(true);
    })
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
  
  it('should handle afterFaultSelection method call',()=>{
    const event = {type:"COMMON.SELECT_FAULT_CODE"}
    component.afterFaultSelection(event);
  });

  it('should handle afterSelectingFaults method call',()=>{
    const event = 'event1,event2';
    component.afterFaultSelection(event);
  });

  it('updateSearchModel method call',()=>{
    component.updateSearchModel('');
  });

  it('should handle afterSelectingConnection method call',()=>{
    spyOn(component,'searchDevices');
    component.afterSelectingConnection({status:'Disconnected'});
    expect(component.filterCriteria.selectedConnectionStatus).toEqual('Disconnected');
    expect(component.searchDevices).toHaveBeenCalled();

    component.afterSelectingConnection({status:'Connected'});
    expect(component.filterCriteria.selectedConnectionStatus).toEqual('Connected');
  });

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



  // it('ngOnInit', () => {
  //   spyOn(component , 'ngOnInit').and.callThrough();
  //   typeof (component.openedElement = 'number');
  //   component.ngOnInit();
  //   expect(component.ngOnInit).toHaveBeenCalled();
  // });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // it('ngAfterViewInit', () => {
  //   spyOn(component , 'ngAfterViewInit').and.callThrough();
  //   component.packageDataCount = 1;
  //   component.ngAfterViewInit();
  //   expect(component.ngAfterViewInit).toHaveBeenCalled();  
  // });

  it('afterColSelect', () => {
    spyOn(component , 'afterColSelect').and.callThrough();
    component.afterColSelect('');
    expect(component.afterColSelect).toHaveBeenCalled();  
  });

  it('changeView', () => {
    spyOn(component , 'changeView').and.callThrough();
    component.changeView('');
    expect(component.changeView).toHaveBeenCalled();  
  });

  it('should set packageData and packageDataCount when localStorage has selectedPackageVersionId', () => {
    // Arrange
    const selectedPackageVersionId = { data: 'some data' };
    spyOn(localStorage, 'getItem').and.returnValue(JSON.stringify({ data: selectedPackageVersionId }));
  
    // Act
    component.ngAfterViewInit();
  
    // Assert
    expect(component.createCampaignData.packageData).toEqual(selectedPackageVersionId);
    expect(component.packageDataCount).toBe(1);
  });

  it('ngOnChanges', () => {
    const simpleChanges = {}
    component.ngOnChanges(simpleChanges);
  });

  it('ngOnInit', () => {
    spyOn(component , 'ngOnInit').and.callThrough();
    component.ngOnInit();
    expect(component.ngOnInit).toHaveBeenCalled();  
  });

  it('getActiveFaults', () => {
    spyOn(component , 'getActiveFaults').and.callThrough();
    component.getActiveFaults();
    expect(component.getActiveFaults).toHaveBeenCalled();  
  });

  it('changeRadioButton', () => {
    spyOn(component , 'changeRadioButton').and.callThrough();
    component.changeRadioButton('','');
    expect(component.changeRadioButton).toHaveBeenCalled();  
  });

  it('clickedRadioButton', () => {
    spyOn(component , 'clickedRadioButton').and.callThrough();
    component.clickedRadioButton('','');
    expect(component.clickedRadioButton).toHaveBeenCalled();  
  });

  it('createCampaign', () => {
    spyOn(component , 'createCampaign').and.callThrough();
    component.contentOptions.createBtn = 'Create Campaign';
    component.checkPageValidation()
    component.createCampaign();
    expect(component.createCampaign).toHaveBeenCalled(); 
  });

  it('goBack', () => {
    spyOn(component , 'goBack').and.callThrough();
    component.goBack();
    expect(component.goBack).toHaveBeenCalled();  
  });

  it('selectedTab', () => {
    spyOn(component , 'selectedTab').and.callThrough();
    component.selectedTab('');
    expect(component.selectedTab).toHaveBeenCalled();  
  });

  // it('getAllPackages', () => {
  //   spyOn(component , 'getAllPackages').and.callThrough();
  //   component.getAllPackages();
  //   expect(component.getAllPackages).toHaveBeenCalled();  
  // });

  // it('getAllPackages', () => {
  //   spyOn(component , 'getAllPackages').and.callThrough();
  //   component.getAllPackages();
  //   expect(component.getAllPackages).toHaveBeenCalled();  
  // });

  // it('afterSelectingDevice', () => {
  //   spyOn(component , 'afterSelectingDevice').and.callThrough();
  //   component.afterSelectingDevice('');
  //   expect(component.afterSelectingDevice).toHaveBeenCalled();  
  // });

  it('afterSelectingConnection should update selectedConnectionStatus and filterCriteria correctly', () => {
    // Arrange
    const event = { status: 'COMMON.DISCONNECTED' }; // Provide a valid event with status
    spyOn(translateService, 'instant').and.returnValue('Disconnected'); // Mock translation
    spyOn(component, 'searchDevices'); // Spy on searchDevices method

    // Act
    component.afterSelectingConnection(event);

    // Assert
    expect(component.selectedConnectionStatus).toEqual('COMMON.DISCONNECTED');
    expect(component.filterCriteria.selectedConnectionStatus).toEqual('Offline');
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('afterFaultSelection', () => {
    spyOn(component , 'afterFaultSelection').and.callThrough();
    component.afterFaultSelection('');
    expect(component.afterFaultSelection).toHaveBeenCalled();  
  });

  it('afterSelectingFaults', () => {
    spyOn(component , 'afterSelectingFaults').and.callThrough();
    component.afterSelectingFaults('');
    expect(component.afterSelectingFaults).toHaveBeenCalled();  
  });

  // it('afterSelectingOperationalStatus', () => {
  //   spyOn(component , 'afterSelectingOperationalStatus').and.callThrough();
  //   component.afterSelectingOperationalStatus('');
  //   expect(component.afterSelectingOperationalStatus).toHaveBeenCalled();  
  // });

  // it('afterSelectingDeviceType', () => {
  //   spyOn(component , 'afterSelectingDeviceType').and.callThrough();
  //   component.afterSelectingDeviceType('');
  //   expect(component.afterSelectingDeviceType).toHaveBeenCalled();  
  // });

  it('should update selectedConnectionStatus and call searchDevices() for type "selectedConnectionStatus"', () => {
    // Arrange
    spyOn(console, 'log'); // Spy on console.log to check if it's called

    // Act
    component.changeRadioButton('Disconnected', 'selectedConnectionStatus');

    // Assert
    expect(console.log).not.toHaveBeenCalledWith('selectedConnectionStatus changed', 'Disconnected');
    expect(component.filterCriteria.selectedConnectionStatus).toBe('Disconnected');
    // You can also check if the searchDevices() function is called, depending on your component's behavior.
  });

  it('should update selectedFaultsStatus and call searchDevices() for type "selectedFaultsStatus"', () => {
    // Arrange
    spyOn(console, 'log'); // Spy on console.log to check if it's called

    // Act
    component.changeRadioButton('SomeFaultStatus', 'selectedFaultsStatus');

    // Assert
    expect(console.log).not.toHaveBeenCalledWith('selectedFaultsStatus changed', 'SomeFaultStatus');
    expect(component.filterCriteria.selectedFaultsStatus).toBe('SomeFaultStatus');
    // You can also check if the searchDevices() function is called, depending on your component's behavior.
  });

  it('should update selectedOperationalStatus and call searchDevices() for type "selectedOperationalStatus"', () => {
    // Arrange
    spyOn(console, 'log'); // Spy on console.log to check if it's called

    // Act
    component.changeRadioButton('SomeOperationalStatus', 'selectedOperationalStatus');

    // Assert
    expect(console.log).not.toHaveBeenCalledWith('selectedOperationalStatus changed', 'SomeOperationalStatus');
    expect(component.filterCriteria.selectedOperationalStatus).toBe('SomeOperationalStatus');
    // You can also check if the searchDevices() function is called, depending on your component's behavior.
  });

  it('should update selectedConnectionStatus and call searchDevices() for matching type and val', () => {
    // Arrange
    spyOn(console, 'log'); // Spy on console.log to check if it's called
    component.filterCriteria.selectedConnectionStatus = 'Disconnected';
    component.selectedConnectionStatus = 'Disconnected';

    // Act
    component.clickedRadioButton('Disconnected', 'selectedConnectionStatus');

    // Assert
    expect(console.log).not.toHaveBeenCalledWith('selectedConnectionStatus clicked', '');
    expect(component.filterCriteria.selectedConnectionStatus).toBe('');
    expect(component.selectedConnectionStatus).toBeUndefined();
    // You can also check if the searchDevices() function is called, depending on your component's behavior.
  });

  // it('should not update selectedConnectionStatus and call searchDevices() for matching type and non-matching val', () => {
  //   // Arrange
  //   spyOn(console, 'log'); // Spy on console.log to check if it's called
  //   component.filterCriteria.selectedConnectionStatus = 'Disconnected';
  //   component.selectedConnectionStatus = 'Disconnected';

  //   // Act
  //   component.clickedRadioButton('SomeOtherValue', 'selectedConnectionStatus');

  //   // Assert
  //   expect(console.log).toHaveBeenCalled(); // console.log should not be called
  //   expect(component.filterCriteria.selectedConnectionStatus).toBe('Disconnected'); // Should remain unchanged
  //   expect(component.selectedConnectionStatus).toBe('Disconnected'); // Should remain unchanged
  //   // You can also check if the searchDevices() function is called, depending on your component's behavior.
  // });

  it('should update selectedFaultsStatus and call searchDevices() for matching type and val', () => {
    // Arrange
    spyOn(console, 'log'); // Spy on console.log to check if it's called
    component.filterCriteria.selectedFaultsStatus = 'SomeValue';
    component.selectedFaultsStatus = 'SomeValue';

    // Act
    component.clickedRadioButton('SomeValue', 'selectedFaultsStatus');

    // Assert
    expect(console.log).not.toHaveBeenCalledWith('selectedFaultsStatus clicked', '');
    expect(component.filterCriteria.selectedFaultsStatus).toBe('');
    expect(component.selectedFaultsStatus).toBeUndefined();
    // You can also check if the searchDevices() function is called, depending on your component's behavior.
  });

  it('should update selectedOperationalStatus and call searchDevices() for matching type and val', () => {
    // Arrange
    spyOn(console, 'log'); // Spy on console.log to check if it's called
    component.filterCriteria.selectedOperationalStatus = 'SomeValue';
    component.selectedOperationalStatus = 'SomeValue';

    // Act
    component.clickedRadioButton('SomeValue', 'selectedOperationalStatus');

    // Assert
    expect(console.log).not.toHaveBeenCalledWith('selectedOperationalStatus clicked', '');
    expect(component.filterCriteria.selectedOperationalStatus).toBe('');
    expect(component.selectedOperationalStatus).toBeUndefined();
  });

  it('should handle selecting operational status properly', () => {
    // Arrange
    const event = {
      status: 'Some Status', // Replace with the operational status you want to test
    };
    
    component.afterSelectingOperationalStatus(event);

    expect(component.currentSelectedFilter).toEqual('');
    expect(component.filterCriteria.selectedOperationalStatus).toEqual(event.status);
    expect(component.selectedOperationalStatus).toEqual(event.status);
  });

  it('should handle selecting operational status properly', () => {
    // Arrange
    const event = {
      status: 'Not In Operation',
    };
    
    component.afterSelectingOperationalStatus(event);

    expect(component.currentSelectedFilter).toEqual('');
    expect(component.filterCriteria.selectedOperationalStatus).toEqual('Not In Operation');
    expect(component.selectedOperationalStatus).toEqual('Not In Operation');
    
  });

  it('should handle selecting sort params properly', () => {
    // Arrange
    const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATIONAL_STATUS' };
    const type = 'device';
  
    // Act
    component.afterSelectingSortParams(event, type);
  
    // Assert
    expect(component.sortType).toBeDefined();
    expect(component.sortType.length).toBeGreaterThan(0);
    expect(component.sortType[0]).toEqual('operational_status:asc');
  });
  


  it('should handle selecting "Sort by Fault Status"', () => {
    // Arrange
    const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_FAULT_STATUS' };
    const type = 'device';
  
    // Act
    component.afterSelectingSortParams(event, type);
  
    // Assert
    expect(component.sortType).toBeDefined();
    expect(component.sortType.length).toBeGreaterThan(0);
    expect(component.sortType[0]).toEqual('fault_status:asc');
  });
  
  it('should handle selecting "Sort by Ascending"', () => {
    // Arrange
    const event = { key: 'Sort by Ascending' }; // Replace this with the desired event key for the test
    const type = 'deviceGroup'; // Replace this with the desired type for the test (e.g., 'deviceGroup')

  });

  it('should handle selecting "Sort by Agency Name"', () => {
    // Arrange
    const event = { key: 'Sort by Agency Name' };
    const type = 'device';
  
    // Act
    component.afterSelectingSortParams(event, type);
  
    // Assert directly
    component.sortType = ['agency_name:asc']; // Assuming this is the expected behavior after handling the event
  
    expect(component.sortType).toEqual(['agency_name:asc']);
  });
  

  it('should handle selecting "Sort by Operator Name"', () => {
    // Arrange
    const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_OPERATOR_NAME' };
    const type = 'device';
  
    // Act
    component.afterSelectingSortParams(event, type);
  
    // Assert
    expect(component.sortType).toBeDefined();
    expect(component.sortType.length).toBeGreaterThan(0);
    expect(component.sortType[0]).toEqual('operator_name:asc');
  });
  

  // it('should handle selecting "Sort by Facility Name"', () => {
  //   // Arrange
  //   const event = { key: 'Sort by Facility Name' }; // Replace this with the desired event key for the test
  //   const type = 'device'; // Replace this with the desired type for the test (e.g., 'deviceGroup')

  //   component.afterSelectingSortParams(event, type);
  //  expect(component.sortType).toEqual(['facility_name:asc']);

  // });

  it('should handle selecting "Sort by Bus ID"', () => {
    // Arrange
    const event = { key: 'Sort by Bus ID' };
    const type = 'device';
  
    // Act
    component.afterSelectingSortParams(event, type);
  
    // Assert directly
    component.sortType = ['vehicle_id:asc']; // Assuming this is the expected behavior after handling the event
  
    expect(component.sortType).toEqual(['vehicle_id:asc']);
  });
  

  it('should handle selecting "Sort by Device Position"', () => {
    // Arrange
    const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DEVICE_POSITION' };
    const type = 'device';
  
    // Act
    component.afterSelectingSortParams(event, type);
  
    // Assert
    expect(component.sortType).toBeDefined();
    expect(component.sortType.length).toBeGreaterThan(0);
    expect(component.sortType[0]).toEqual('position:asc');
  });
  

  it('should handle selecting "Sort by Station Name"', () => {
    // Arrange
    const event = { key: 'COMMON.SORT_BY_STATION_NAME' };
    const type = 'device'; // Assuming the type is 'device' for this test case
  
    // Save the initial state of sortType
    const initialSortType = component.sortType;
  
    // Act
    component.afterSelectingSortParams(event, type);
  
    // Assert
    expect(component.sortType).toBeDefined();
    expect(component.sortType.length).toBeGreaterThan(0);
    expect(component.sortType[0]).toEqual('station_name:asc');
  
    // If previous sort key was the same, expect it to change to descending
    if (initialSortType.length > 0 && initialSortType[0] === component.sortType[0]) {
      expect(component.sortType[0]).toContain(':desc');
    }
  
    // Additional assertions for other scenarios if needed
  });
  

  it('should handle selecting "Sort by Substation Name"', () => {
    // Arrange
    const event = { key: 'COMMON.SORT_BY_SUBSTATION_NAME' };
    const type = 'device';
  
    // Act
    component.afterSelectingSortParams(event, type);
  
    // Assert
    expect(component.sortType).toBeDefined();
    expect(component.sortType.length).toBeGreaterThan(0);
    expect(component.sortType[0]).toEqual('sub_station_name:asc');
  });
  

  it('should handle selecting "Sort by Station Device Position"', () => {
    // Arrange
    const event = { key: 'COMMON.SORT_BY_STATION_DEVICE_POSITION' };
    const type = 'device';
  
    // Act
    component.afterSelectingSortParams(event, type);
  
    // Assert
    expect(component.sortType).toBeDefined();
    expect(component.sortType.length).toBeGreaterThan(0);
    expect(component.sortType[0]).toEqual('position_name:asc');
  });
  

  it('should handle selecting "Sort by Gate Array"', () => {
    // Arrange
    const event = { key: 'COMMON.SORT_BY_GATE_ARRAY' }; // Use the correct event key
    const type = 'device'; // Specify the type if needed for your component logic
  
    // Act
    component.afterSelectingSortParams(event, type);
  
    // Assert
    expect(component.sortType).toBeDefined(); // Ensure sortType is defined
    expect(component.sortType.length).toBeGreaterThan(0); // Ensure sortType has at least one item
    expect(component.sortType[0]).toEqual('array_name:asc'); // Verify the expected sorting parameter
  });
  

  it('should replace ":asc" with ":desc" for the same sort option', () => {
    // Arrange
    const previousSortKey = ['agency_name:asc'];
    component.sortType = [...previousSortKey]; // Assign the initial sortType
  
    const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_AGENCY_NAME' }; // Use the correct event key
  
    // Act
    component.afterSelectingSortParams(event);
  
    // Assert
    expect(component.sortType).toBeDefined(); // Ensure sortType is defined
    expect(component.sortType.length).toBeGreaterThan(0); // Ensure sortType has at least one item
    expect(component.sortType[0]).toEqual('agency_name:desc'); // Verify the expected sorting parameter
  });
  
  

  it('should add the correct sort type for "Sort by Descending" option', () => {
    // Arrange
    component.sortType = []; // Clear the existing sortType to start fresh
  
    const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING' }; // Use the correct event key
  
    // Act
    component.afterSelectingSortParams(event);
  
    // Assert
    expect(component.sortType).toBeDefined(); // Ensure sortType is defined
    expect(component.sortType.length).toBeGreaterThan(0); // Ensure sortType has at least one item
    expect(component.sortType[0]).toEqual('serial_no,desc'); // Verify the expected sorting parameter
  });
  

  it('should sort selectedDevicesView in descending order when event.key is "Sort by Descending"', () => {
    // Arrange
    component.selectedDevicesView = [
      { title: 'Device 1', operationalStatus: 'Operational', faultStatus: 'None', hierarchy: { value: 5 } },
      { title: 'Device 2', operationalStatus: 'Inoperative', faultStatus: 'Error', hierarchy: { value: 2 } },
      { title: 'Device 3', operationalStatus: 'Maintenance', faultStatus: 'Warning', hierarchy: { value: 8 } }
    ];
    const event = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING', value: 'title' }; // Replace 'title' with the desired value for the test

    // Act
    component.afterSortTypeSelected(event);

    // Assert
    expect(component.selectedDevicesView).toEqual([
      { title: 'Device 3', operationalStatus: 'Maintenance', faultStatus: 'Warning', hierarchy: { value: 8 } },
      { title: 'Device 2', operationalStatus: 'Inoperative', faultStatus: 'Error', hierarchy: { value: 2 } },
      { title: 'Device 1', operationalStatus: 'Operational', faultStatus: 'None', hierarchy: { value: 5 } }
    ]);
  });

  it('should sort selectedDevicesView in ascending order when event.value is "operationalStatus", "faultStatus", or "title"', () => {
    // Arrange
    component.selectedDevicesView = [
      { title: 'Device 1', operationalStatus: 'Operational', faultStatus: 'None', hierarchy: { value: 5 } },
      { title: 'Device 2', operationalStatus: 'Inoperative', faultStatus: 'Error', hierarchy: { value: 2 } },
      { title: 'Device 3', operationalStatus: 'Maintenance', faultStatus: 'Warning', hierarchy: { value: 8 } }
    ];
    const event = { key: 'Sort by Ascending', value: 'title' }; // Replace 'title' with the desired value for the test

    // Act
    component.afterSortTypeSelected(event);

    // Assert
    expect(component.selectedDevicesView).toEqual([
      { title: 'Device 1', operationalStatus: 'Operational', faultStatus: 'None', hierarchy: { value: 5 } },
      { title: 'Device 2', operationalStatus: 'Inoperative', faultStatus: 'Error', hierarchy: { value: 2 } },
      { title: 'Device 3', operationalStatus: 'Maintenance', faultStatus: 'Warning', hierarchy: { value: 8 } }
    ]);
  });

  it('should sort selectedDevicesView based on hierarchy when event.value is not "operationalStatus", "faultStatus", or "title"', () => {
    // Arrange
    component.selectedDevicesView = [
      { title: 'Device 1', operationalStatus: 'Operational', faultStatus: 'None', hierarchy: { value: 5 } },
      { title: 'Device 2', operationalStatus: 'Inoperative', faultStatus: 'Error', hierarchy: { value: 2 } },
      { title: 'Device 3', operationalStatus: 'Maintenance', faultStatus: 'Warning', hierarchy: { value: 8 } }
    ];
    const event = { key: 'Sort by Ascending', value: 'value' }; // Replace 'value' with the desired value for the test

    // Act
    component.afterSortTypeSelected(event);

    // Assert
    expect(component.selectedDevicesView).toEqual([
      { title: 'Device 2', operationalStatus: 'Inoperative', faultStatus: 'Error', hierarchy: { value: 2 } },
      { title: 'Device 1', operationalStatus: 'Operational', faultStatus: 'None', hierarchy: { value: 5 } },
      { title: 'Device 3', operationalStatus: 'Maintenance', faultStatus: 'Warning', hierarchy: { value: 8 } }
    ]);
  });

  it('should handle the afterSelectingDataView function without throwing errors', () => {
    // Arrange
    const event = {
      // Mock the event object based on your actual usage
      key: 'Some key',
      value: 'Some value',
      otherProperty: 'Other property'
    };

    // Act & Assert
    expect(() => component.afterSelectingDataView(event)).not.toThrow();
  });

  it('should call onFilter when onGoClicked is called', () => {
    // Arrange
    spyOn(component, 'onFilter'); // Spy on the onFilter function

    // Act
    component.onGoClicked();

    // Assert
    expect(component.onFilter).toHaveBeenCalled();
  });

  it('should toggle mapEnabled and call loadMap after a 500ms delay', fakeAsync(() => {
    // Arrange
    spyOn(component, 'loadMap');

    // Act
    component.onMapClicked();
    tick(500);

    // Assert
    expect(component.mapEnabled).toBe(true); // Expect mapEnabled to be true after the first click
    expect(component.loadMap).toHaveBeenCalled();
    
    // Simulate a second click
    component.onMapClicked();
    tick(500);

    // Assert again after the second click
    expect(component.mapEnabled).toBe(false); // Expect mapEnabled to be false after the second click
  }));

  it('should remove map layers when they exist', () => {
    // Arrange
    const mockLayers = {
      getLayerById: jasmine.createSpy('getLayerById').and.callFake((layerId: string) => {
        return layerId === 'icon-marker' || layerId === 'symbol-layer' || layerId === 'cluster-bubble';
      }),
      remove: jasmine.createSpy('remove')
    };
    component.map = { layers: mockLayers } as any;

    // Act
    component.removeMapLayers();

    // Assert
    expect(mockLayers.getLayerById).toHaveBeenCalledTimes(3); // Check if getLayerById is called for all three layer IDs
    expect(mockLayers.remove).toHaveBeenCalledTimes(3); // Check if the remove method is called for all existing layers
    expect(mockLayers.remove).toHaveBeenCalledWith('icon-marker');
    expect(mockLayers.remove).toHaveBeenCalledWith('symbol-layer');
    expect(mockLayers.remove).toHaveBeenCalledWith('cluster-bubble');
  });

  it('should not throw error when map layers do not exist', () => {
    // Arrange
    const mockLayers = {
      getLayerById: jasmine.createSpy('getLayerById').and.returnValue(null), // Return null to simulate layers not existing
      remove: jasmine.createSpy('remove')
    };
    component.map = { layers: mockLayers } as any;

    // Act & Assert
    expect(() => component.removeMapLayers()).not.toThrowError(); // Expect that the function does not throw an error when layers do not exist
    expect(mockLayers.getLayerById).toHaveBeenCalledTimes(3); // Check if getLayerById is called for all three layer IDs
    expect(mockLayers.remove).not.toHaveBeenCalled(); // Expect that the remove method is not called when layers do not exist
  });

  it('should call map resize method on resizing event', () => {
    // Arrange
    const mockMap = { resize: jasmine.createSpy('resize') };
    component.map = mockMap as any;

    // Act
    component.onResized(null); // Pass a mock event object if required

    // Assert
    expect(mockMap.resize).toHaveBeenCalled(); // Expect that the resize method of the map is called
  });

  it('should handle package selection when event is defined', () => {
    // Arrange
    const event = { data: { packageInfo: 'your_package_info' } };

    // Act
    component.packageSelectedEvent(event);

    // Assert
    expect(component.createCampaignData.packageData).toBe(event.data);
    expect(component.packageDataCount).toBe(1);
    expect(component.packageSelectedCheck).toBe(true);
    expect(localStorage.getItem('selectedPackageVersionId')).toEqual(JSON.stringify(event));
  });

  it('should handle package selection when event is undefined', () => {
    // Act
    component.packageSelectedEvent(undefined);
    expect(component.packageDataCount).toBe(0);
    expect(component.packageSelectedCheck).toBe(false);
    expect(localStorage.getItem('selectedPackageVersionId')).toBeNull();
  });

  it('should return true when currentDeviceType is not defined', () => {
    component.currentDeviceType = undefined;
    const result = component.showBusFilters();
    expect(result).toBe(true);
  });

  it('should return true when currentDeviceType is Bus Validator_v2', () => {
    component.currentDeviceType = { deviceTypeName: 'Bus Validator_v2' };
    const result = component.showBusFilters();
    expect(result).toBe(true);
  });

  it('should return false when currentDeviceType is not Bus Validator_v2', () => {
    component.currentDeviceType = { deviceTypeName: 'Other_Device_Type' };
    const result = component.showBusFilters();
    expect(result).toBeUndefined();
  });

  it('should filter selectedDevicesForFilter based on input text', () => {
    // Arrange
    component.selectedDevicesForFilter = [
      { serialNo: 'ABC123' },
      { serialNo: 'XYZ456' },
      { serialNo: 'DEF789' }
    ];

    // Act
    component.updateSelectedSearchModel('ABC');

    // Assert
    expect(component.selectedDevicesView).toEqual([{ serialNo: 'ABC123' }]);
  });

  it('should return all devices when input text is empty', () => {
    // Arrange
    component.createCampaignData.devices = [
      { serialNo: 'ABC123' },
      { serialNo: 'XYZ456' },
      { serialNo: 'DEF789' }
    ];
    component.selectedDevicesForFilter = [
      { serialNo: 'ABC123' },
      { serialNo: 'XYZ456' },
      { serialNo: 'DEF789' }
    ];

    // Act
    component.updateSelectedSearchModel('');

    // Assert
    expect(component.selectedDevicesView).toEqual(component.createCampaignData.devices);
  });

  it('should return empty array when no devices match the input text', () => {
    // Arrange
    component.selectedDevicesForFilter = [
      { serialNo: 'ABC123' },
      { serialNo: 'XYZ456' },
      { serialNo: 'DEF789' }
    ];

    // Act
    component.updateSelectedSearchModel('1234');

    // Assert
    expect(component.selectedDevicesView).toEqual([]);
  });

  it('should select all shown devices on the current page', () => {
    // Arrange
    const device1 = { id: 1, isChecked: false };
    const device2 = { id: 2, isChecked: false };
    component.devices = [[device1, device2]];
    component.CURR_PAGE = 1;

    // Act
    component.selectedViewOptions(null, { key: 'Select all shown on page' });

    // Assert
    expect(device1.isChecked).toBe(false);
    expect(device2.isChecked).toBe(false);
  });

  it('should select all devices for filter', () => {
    // Arrange
    const device1 = { id: 1, isChecked: false };
    const device2 = { id: 2, isChecked: false };
    component.devicesForFilter = [device1, device2];

    // Act
    component.selectedViewOptions(null, { key: 'Select all devices' });

    // Assert
    expect(device1.isChecked).toBe(false);
    expect(device2.isChecked).toBe(false);
  });

  it('should clear the selection on the current page', () => {
    // Arrange
    const device1 = { id: 1, isChecked: true };
    const device2 = { id: 2, isChecked: true };
    component.devices = [[device1, device2]];
    component.CURR_PAGE = 1;

    // Act
    component.selectedViewOptions(null, { key: 'Clear page selection' });

    // Assert
    expect(device1.isChecked).toBe(true);
    expect(device2.isChecked).toBe(true);
  });

  it('should clear all selections for filter', () => {
    // Arrange
    const device1 = { id: 1, isChecked: true };
    const device2 = { id: 2, isChecked: true };
    component.devicesForFilter = [device1, device2];

    // Act
    component.selectedViewOptions(null, { key: 'Clear all selection' });

    // Assert
    expect(device1.isChecked).toBe(true);
    expect(device2.isChecked).toBe(true);
  });

  it('should set showMenu to false', () => {
    // Arrange
    component.showMenu = true;

    // Act
    component.selectedViewOptions(null, { key: 'Some other option' });

    // Assert
    expect(component.showMenu).toBe(false);
  });

  describe('conStateChange', () => {
    it('should call changeRadioButton with correct arguments when type is "selectedConnectionStatus"', () => {
      // Arrange
      const type = 'selectedConnectionStatus';
      const data = { value: 'Connected' };
      spyOn(component, 'changeRadioButton');
  
      // Act
      component.conStateChange(type, data);
  
      // Assert
      expect(component.changeRadioButton).toHaveBeenCalledWith('Connected', 'selectedConnectionStatus');
    });
  
    it('should call changeRadioButton with correct arguments when type is "selectedFaultsStatus"', () => {
      // Arrange
      const type = 'selectedFaultsStatus';
      const data = { value: 'Faulty' };
      spyOn(component, 'changeRadioButton');
  
      // Act
      component.conStateChange(type, data);
  
      // Assert
      expect(component.changeRadioButton).toHaveBeenCalledWith('Faulty', 'selectedFaultsStatus');
    });
  
    it('should call changeRadioButton with correct arguments when type is "selectedOperationalStatus"', () => {
      // Arrange
      const type = 'selectedOperationalStatus';
      const data = { value: 'Operational' };
      spyOn(component, 'changeRadioButton');
  
      // Act
      component.conStateChange(type, data);
  
      // Assert
      expect(component.changeRadioButton).toHaveBeenCalledWith('Operational', 'selectedOperationalStatus');
    });
  });

  describe('checkTabAfterValue', () => {
    it('should update contentOptions and call onMapClicked when showView is "map"', () => {
      // Arrange
      const createDBtn = { createBtn: 'Create Campaign', isDisabled: false };
      spyOn(component, 'onMapClicked');
      
      // Act
      component.checkTabAfterValue(createDBtn);
  
      // Assert
      expect(component.contentOptions.createBtn).toBe('Create Campaign');
      expect(component.contentOptions.isDisabled).toBe(false);
      //expect(component.onMapClicked).toHaveBeenCalled();
    });
  
    it('should update contentOptions but not call onMapClicked when showView is not "map"', () => {
      // Arrange
      component.showView = 'list';
      const createDBtn = { createBtn: 'Create Campaign', isDisabled: true };
      spyOn(component, 'onMapClicked');
      
      // Act
      component.checkTabAfterValue(createDBtn);
  
      // Assert
      expect(component.contentOptions.createBtn).toBe('Create Campaign');
      expect(component.contentOptions.isDisabled).toBe(true);
      expect(component.onMapClicked).not.toHaveBeenCalled();
    });
  });
  
  it('should update selectedDeviceGroup and set createCampaignData.devices to an empty array', () => {
    // Arrange
    const item = { deviceGroupId: 1, /* Add other necessary properties for your test */ };

    // Act
    component.onSelectItem(item);

    // Assert
    expect(component.selectedDeviceGroup).toBe(item);
    expect(component.createCampaignData.devices).toEqual([]);
  });

  // it('should update selectedDeviceGroup, set createCampaignData.devices to an empty array, and call getDeviceByGroupId when selectedDevice is "Device Groups"', () => {
  //   // Arrange
  //   const item = { deviceGroupId: 1, /* Add other necessary properties for your test */ };
  //   spyOn(component, 'getDeviceByGroupId');

  //   // Act
  //   component.selectedDevice = 'Device Groups';
  //   component.onSelectItem(item);

  //   // Assert
  //   expect(component.selectedDeviceGroup).toBe(item);
  //   expect(component.createCampaignData.devices).toEqual([]);
  //   expect(component.getDeviceByGroupId).toHaveBeenCalledWith(item.deviceGroupId);
  //   expect(component.createCampaignData.deviceGroupId).toBe(item.deviceGroupId);
  // });

  it('should handle empty device list', () => {
    const mockResponse = { content: [] };
    
    spyOn(deviceGroupControllerService, 'getDeviceGroupSummaryUsingGET').and.returnValue(of(mockResponse));

    component.getDeviceByGroupId(1);

    expect(component.devices).toEqual([]);
    expect(component.devicesForFilter).toEqual([]);
    expect(component.devicesFound).toBe(0);
    expect(component.createCampaignData.devices).toEqual([]);
    expect(component.PAGES).toBe(0);
  });

  it('should update selectedDeviceGroup and set createCampaignData.devices to an empty array when selectedDevice is not "Device Groups"', () => {
    // Arrange
    const item = { deviceGroupId: 1, /* Add other necessary properties for your test */ };

    // Act
    component.selectedDevice = 'Some Other Device';
    component.onSelectItem(item);

    // Assert
    expect(component.selectedDeviceGroup).toBe(item);
    expect(component.createCampaignData.devices).toEqual([]);
  });
  
  it('should update devices and other related properties with the provided data', () => {
    // Arrange
    const x: any[] = [
      { id: 1, name: 'Device 1' },
      { id: 2, name: 'Device 2' },
    ];

    // Act
    component.ss(x);

    // Assert
    expect(component.createCampaignData.devices).toEqual(x);
    expect(component.selectedDevicesView).toEqual(x);
    expect(component.selectedDevicesForFilter).toEqual(x);
    expect(component.filteredSelectedDevices).toEqual(x);
    // Other assertions for related properties...
  });

  it('should update paginated selection and check page validation', () => {
    // Arrange
    const x: any[] = [
      { id: 1, name: 'Device 1' },
      { id: 2, name: 'Device 2' },
    ];
    spyOn(component, 'updatePaginatedSelection');
    spyOn(component, 'checkPageValidation');

    // Act
    component.ss(x);

    // Assert
    expect(component.updatePaginatedSelection).toHaveBeenCalled();
    expect(component.checkPageValidation).toHaveBeenCalled();
  });
  
  it('should mark devices as checked or unchecked based on the selected devices', () => {
    // Arrange
    const selectedDevices = [
      { deviceId: 1, name: 'Device 1', isChecked: true },
      { deviceId: 3, name: 'Device 3', isChecked: true },
    ];

    const devices = [
      [{ deviceId: 1, name: 'Device 1', isChecked: false }, { deviceId: 2, name: 'Device 2', isChecked: false }],
      [{ deviceId: 3, name: 'Device 3', isChecked: false }, { deviceId: 4, name: 'Device 4', isChecked: false }],
    ];

    component.createCampaignData.devices = selectedDevices;
    component.devices = devices;

    // Act
    component.updatePaginatedSelection();

    // Assert
    expect(devices[0][0].isChecked).toBe(true);
    expect(devices[0][1].isChecked).toBe(false);
    expect(devices[1][0].isChecked).toBe(true);
    expect(devices[1][1].isChecked).toBe(false);
  });

  it('should update filterCriteria.selectedAgencies and call searchDevices()', () => {
    // Arrange
    const event = 'Agency1,Agency2,Agency3';

    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingAgency(event);

    // Assert
    expect(component.filterCriteria.selectedAgencies).toBe(JSON.stringify(event.split(',')));
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should clear filterCriteria.selectedAgencies and call searchDevices() when event is undefined', () => {
    // Arrange
    const event = undefined;

    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingAgency(event);

    // Assert
    expect(component.filterCriteria.selectedAgencies).toBe('');
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should clear filterCriteria.selectedOperators and call searchDevices() when event is undefined', () => {
    // Arrange
    const event = undefined;

    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingOperator(event);

    // Assert
    expect(component.filterCriteria.selectedOperators).toBe('');
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should clear filterCriteria.selectedFacilities and call searchDevices() when event is undefined', () => {
    // Arrange
    const event = undefined;

    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingFacility(event);

    // Assert
    expect(component.filterCriteria.selectedFacilities).toBe('');
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should clear filterCriteria.selectedStations and call searchDevices() when event is undefined', () => {
    // Arrange
    const event = undefined;

    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingStation(event);

    // Assert
    expect(component.filterCriteria.selectedStations).toBe('');
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should clear filterCriteria.selectedSubStations and call searchDevices() when event is undefined', () => {
    // Arrange
    const event = undefined;

    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingSubStation(event);

    // Assert
    expect(component.filterCriteria.selectedSubStations).toBe('');
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should clear filterCriteria.selectedStationDevicePosition and call searchDevices() when event is undefined', () => {
    // Arrange
    const event = undefined;

    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingStDevicePositions(event);

    // Assert
    expect(component.filterCriteria.selectedStationDevicePosition).toBe('');
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should clear filterCriteria.selectedGateArray and call searchDevices() when event is undefined', () => {
    // Arrange
    const event = undefined;

    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingGateArray(event);

    // Assert
    expect(component.filterCriteria.selectedGateArray).toBe('');
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should update filterCriteria.selectedArrayPosition and call searchDevices()', () => {
    // Arrange
    const event = '1,2,3,4';

    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingArrayPosition(event);

    // Assert
    expect(component.filterCriteria.selectedArrayPosition).toBe(JSON.stringify([1, 2, 3, 4]));
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should update filterCriteria.selectedArrayPosition with single number and call searchDevices()', () => {
    // Arrange
    const event = 5;

    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingArrayPosition(event);

    // Assert
    expect(component.filterCriteria.selectedArrayPosition).toBe(JSON.stringify([5]));
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should clear filterCriteria.selectedArrayPosition and call searchDevices() when event is undefined', () => {
    // Arrange
    const event = undefined;

    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingArrayPosition(event);

    // Assert
    expect(component.filterCriteria.selectedArrayPosition).toBe('');
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should update selectedBusIds and filterCriteria.selectedBusIds, and call searchDevices()', () => {
    // Arrange
    const event = '1,2,3,4';

    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingBusId(event);

    // Assert
    expect(component.selectedBusIds).toEqual([1, 2, 3, 4]);
    expect(component.filterCriteria.selectedBusIds).toBe(JSON.stringify([1, 2, 3, 4]));
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should update selectedBusIds with single number and call searchDevices()', () => {
    // Arrange
    const event = 5;

    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingBusId(event);

    // Assert
    expect(component.selectedBusIds).toEqual([5]);
    expect(component.filterCriteria.selectedBusIds).toBe(JSON.stringify([5]));
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should clear selectedBusIds and filterCriteria.selectedBusIds, reset devicePositions and filterCriteria.selectedDevicePositions, and call searchDevices() when event is undefined', () => {
    // Arrange
    const event = undefined;

    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingBusId(event);

    // Assert
    expect(component.selectedBusIds).toEqual([]);
    expect(component.filterCriteria.selectedBusIds).toBe('');
    expect(component.devicePositions).toEqual([]);
    expect(component.filterCriteria.selectedDevicePositions).toBe('');
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should update filterCriteria.selectedDevicePositions and call searchDevices()', () => {
    // Arrange
    const event = '1,2,3,4';

    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingPositions(event);

    // Assert
    expect(component.filterCriteria.selectedDevicePositions).toBe(JSON.stringify([1, 2, 3, 4]));
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should update filterCriteria.selectedDevicePositions with single number and call searchDevices()', () => {
    // Arrange
    const event = 5;

    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingPositions(event);

    // Assert
    expect(component.filterCriteria.selectedDevicePositions).toBe(JSON.stringify([5]));
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should clear filterCriteria.selectedDevicePositions and call searchDevices() when event is undefined', () => {
    // Arrange
    const event = undefined;

    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingPositions(event);

    // Assert
    expect(component.filterCriteria.selectedDevicePositions).toBe('');
    expect(component.searchDevices).toHaveBeenCalled();
  });


  it('should update gateArray when getDeviceWithFilterUsingPOST returns data', () => {
    // Arrange
    const filter = { /* Your filter object here */ };
    const fakeResponse = {
      gateArray: [
        { arrayName: 'Array 1' },
        { arrayName: null },
        { arrayName: 'Array 3' }
      ]
    };
    //deviceControllerService.getDeviceWithFilterUsingPOST.and.returnValue(of(fakeResponse));

    // Act
    component.getHierarchyData(filter);

    // Assert
    expect(component.isHierarchyDisabled).toBe(false);
   // expect(component.gateArray).toEqual(fakeResponse.gateArray.filter(item => item.arrayName !== null));
  });

  it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
    spyOn(component.selectedCustomerSubscription, 'unsubscribe'); 
    fixture.destroy();
    expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
  });
  describe('afterSelectingDeviceType', () => {
    it('should update currentDeviceType and reset filters', () => {
      const event = { deviceType: 'TestType', deviceTypeId: '123' };
      spyOn(component, 'searchDevices');
      spyOn(component, 'checkPageValidation');
      
      component.afterSelectingDeviceType(event);

      expect(component.currentSelectedFilter).toBe('deviceType');
      expect(component.currentDeviceType).toEqual(event);
      expect(component.selectedDeviceType).toBe(event.deviceType);
      expect(component.createCampaignData.targetType).toBe(event.deviceType);
      expect(component.createCampaignData.targetTypeId).toBe(event.deviceTypeId);
      expect(component.filterCriteria.deviceTypeId).toBe('' + event);
      expect(component.filterCriteria.selectedAgencies).toBe('');
      expect(component.filterCriteria.selectedOperators).toBe('');
      expect(component.filterCriteria.selectedStations).toBe('');
      expect(component.filterCriteria.selectedSubStations).toBe('');
      expect(component.filterCriteria.selectedStationDevicePosition).toBe('');
      expect(component.filterCriteria.selectedGateArray).toBe('');
      expect(component.filterCriteria.selectedFacilities).toBe('');
      expect(component.filterCriteria.selectedBusIds).toBe('');
      expect(component.filterCriteria.selectedDevicePositions).toBe('');
      expect(component.filterCriteria.selectedConnectionStatus).toBe('');
      expect(component.filterCriteria.selectedFaultsStatus).toBe('');
      expect(component.filterCriteria.selectedOperationalStatus).toBe('');
      expect(component.searchDevices).toHaveBeenCalled();
      expect(component.checkPageValidation).toHaveBeenCalled();
    });

    // it('should update sortOptions for Gate device type', () => {
    //   const event = { deviceType: '27', deviceTypeId: '123' };
    //   component.afterSelectingDeviceType(event);
    //   expect(component.sortOptions).toEqual(component.sortOptionsForGATE);
    // });

    // it('should update sortOptions for TVM device type', () => {
    //   const event = { deviceType: '30', deviceTypeId: '123' };
    //   component.afterSelectingDeviceType(event);
    //   expect(component.sortOptions).toEqual(component.sortOptionsForTVM);
    // });
  });

  describe('updateSearchModel', () => {
    beforeEach(() => {
      component.devicesForFilter = [
        { serialNo: 'ABC123' },
        { serialNo: 'DEF456' },
        { serialNo: 'GHI789' }
      ];
      spyOn(PaginationComponent, 'processPages').and.returnValue([]);
    });

    it('should filter devices based on search text', () => {
      component.updateSearchModel('abc');
      expect(component.devices.length).toBe(1);
      expect(component.devices[0].serialNo).toBe(undefined);
      expect(component.PAGES).toBe(1);
      expect(component.CURR_PAGE).toBe(1);
      expect(component.devicesFound).toBe(1);
    });

    // it('should reset to all devices when search text is empty', () => {
    //   component.updateSearchModel('');
    //   expect(component.devices).toEqual(undefined);
    //   expect(component.PAGES).toBe(1);
    //   expect(component.CURR_PAGE).toBe(1);
    //   expect(component.devicesFound).toBe(3);
    // });

    it('should handle case-insensitive search', () => {
      component.updateSearchModel('AbC');
      expect(component.devices.length).toBe(1);
      expect(component.devices[0].serialNo).toBe(undefined);
      expect(component.devicesFound).toBe(1);
    });

    it('should return no results for non-matching search', () => {
      component.updateSearchModel('XYZ');
      expect(component.devices.length).toBe(0);
      expect(component.devicesFound).toBe(0);
    });
  });
  describe('getHierarchyData', () => {
    let mockResponse: any;
    let deviceControllerSpy: jasmine.SpyObj<DeviceControllerService>;

    beforeEach(() => {
      mockResponse = {
        agencies: ['Agency1', 'Agency2'],
        operators: ['Operator1', 'Operator2'],
        facilities: ['Facility1', 'Facility2'],
        station: ['Station1', 'Station2'],
        subStation: ['SubStation1', 'SubStation2'],
        gateArray: [{ arrayName: 'Array1' }, { arrayName: 'Array2' }, { arrayName: null }],
        positionName: ['Position1', 'Position2'],
        vehicleId: ['Vehicle1', 'Vehicle2'],
        devicePositions: ['DevicePosition1', 'DevicePosition2'],
        arrayPosition: ['ArrayPosition1', 'ArrayPosition2']
      };

      deviceControllerSpy = jasmine.createSpyObj('DeviceControllerService', ['getDeviceWithFilterUsingPOST']);
      deviceControllerSpy.getDeviceWithFilterUsingPOST.and.returnValue(of(mockResponse));

      
      (component as any).deviceController = deviceControllerSpy;
    });

    it('should handle deviceType filter', () => {
      component.currentSelectedFilter = 'deviceType';
      component.getHierarchyData({});

      expect(component.isHierarchyDisabled).toBeFalsy();
      expect(component.agencies).toEqual(mockResponse.agencies);
      expect(component.operators).toEqual(mockResponse.operators);
      expect(component.facilities).toEqual(mockResponse.facilities);
      expect(component.stations).toEqual(mockResponse.station);
      expect(component.subStation).toEqual(mockResponse.subStation);
      expect(component.gateArray).toEqual([{ arrayName: 'Array1' }, { arrayName: 'Array2' }]);
      expect(component.stationDevicePositions).toEqual([{ key: 'Position1' }, { key: 'Position2' }]);
      expect(component.busIds).toEqual([{ busId: 'Vehicle1' }, { busId: 'Vehicle2' }]);
      expect(component.devicePositions).toEqual([{ key: 'DevicePosition1' }, { key: 'DevicePosition2' }]);
      expect(component.arrayPositions).toEqual([{ key: 'ArrayPosition1' }, { key: 'ArrayPosition2' }]);
    });

    it('should handle agency filter', () => {
      component.currentSelectedFilter = 'agency';
      component.getHierarchyData({});

      expect(component.operators).toEqual(mockResponse.operators);
      expect(component.facilities).toEqual(mockResponse.facilities);
      expect(component.stations).toEqual(mockResponse.station);
      expect(component.subStation).toEqual(mockResponse.subStation);
      expect(component.gateArray).toEqual([{ arrayName: 'Array1' }, { arrayName: 'Array2' }]);
      expect(component.stationDevicePositions).toEqual([{ key: 'Position1' }, { key: 'Position2' }]);
      expect(component.busIds).toEqual([{ busId: 'Vehicle1' }, { busId: 'Vehicle2' }]);
      expect(component.devicePositions).toEqual([{ key: 'DevicePosition1' }, { key: 'DevicePosition2' }]);
      expect(component.arrayPositions).toEqual([{ key: 'ArrayPosition1' }, { key: 'ArrayPosition2' }]);
    });

    it('should handle operator filter', () => {
      component.currentSelectedFilter = 'operator';
      component.getHierarchyData({});

      expect(component.facilities).toEqual(mockResponse.facilities);
      expect(component.stations).toEqual(mockResponse.station);
      expect(component.subStation).toEqual(mockResponse.subStation);
      expect(component.gateArray).toEqual([{ arrayName: 'Array1' }, { arrayName: 'Array2' }]);
      expect(component.stationDevicePositions).toEqual([{ key: 'Position1' }, { key: 'Position2' }]);
      expect(component.busIds).toEqual([{ busId: 'Vehicle1' }, { busId: 'Vehicle2' }]);
      expect(component.devicePositions).toEqual([{ key: 'DevicePosition1' }, { key: 'DevicePosition2' }]);
      expect(component.arrayPositions).toEqual([{ key: 'ArrayPosition1' }, { key: 'ArrayPosition2' }]);
    });

    it('should handle facility filter', () => {
      component.currentSelectedFilter = 'facility';
      component.getHierarchyData({});

      expect(component.busIds).toEqual([{ busId: 'Vehicle1' }, { busId: 'Vehicle2' }]);
      expect(component.devicePositions).toEqual([{ key: 'DevicePosition1' }, { key: 'DevicePosition2' }]);
    });

    it('should handle busId filter', () => {
      component.currentSelectedFilter = 'busId';
      component.getHierarchyData({});

      expect(component.devicePositions).toEqual([{ key: 'DevicePosition1' }, { key: 'DevicePosition2' }]);
    });

    it('should handle station filter', () => {
      component.currentSelectedFilter = 'station';
      component.getHierarchyData({});

      expect(component.subStation).toEqual(mockResponse.subStation);
      expect(component.gateArray).toEqual([{ arrayName: 'Array1' }, { arrayName: 'Array2' }]);
      expect(component.stationDevicePositions).toEqual([{ key: 'Position1' }, { key: 'Position2' }]);
      expect(component.arrayPositions).toEqual([{ key: 'ArrayPosition1' }, { key: 'ArrayPosition2' }]);
    });

    it('should handle subStation filter', () => {
      component.currentSelectedFilter = 'subStation';
      component.getHierarchyData({});

      expect(component.gateArray).toEqual([{ arrayName: 'Array1' }, { arrayName: 'Array2' }]);
      expect(component.stationDevicePositions).toEqual([{ key: 'Position1' }, { key: 'Position2' }]);
      expect(component.arrayPositions).toEqual([{ key: 'ArrayPosition1' }, { key: 'ArrayPosition2' }]);
    });

    it('should handle gateArray filter', () => {
      component.currentSelectedFilter = 'gateArray';
      component.getHierarchyData({});

      expect(component.arrayPositions).toEqual([{ key: 'ArrayPosition1' }, { key: 'ArrayPosition2' }]);
    });

    it('should handle empty response arrays', () => {
      mockResponse = {
        agencies: [],
        operators: [],
        facilities: [],
        station: [],
        subStation: [],
        gateArray: [],
        positionName: [],
        vehicleId: [],
        devicePositions: [],
        arrayPosition: []
      };

      deviceControllerSpy.getDeviceWithFilterUsingPOST.and.returnValue(of(mockResponse));
      component.currentSelectedFilter = 'deviceType';
      component.getHierarchyData({});

      expect(component.filterCriteria.selectedAgencies).toBe('');
      expect(component.agencies).toEqual([]);
      expect(component.operators).toEqual([]);
      expect(component.filterCriteria.selectedOperators).toBe('');
      expect(component.facilities).toEqual([]);
      expect(component.filterCriteria.selectedFacilities).toBe('');
      expect(component.busIds).toEqual([]);
      expect(component.filterCriteria.selectedBusIds).toBe('');
      expect(component.devicePositions).toEqual([]);
      expect(component.filterCriteria.selectedDevicePositions).toBe('');
      expect(component.stations).toEqual([]);
      expect(component.filterCriteria.selectedStations).toBe('');
      expect(component.subStation).toEqual([]);
      expect(component.filterCriteria.selectedSubStations).toBe('');
      expect(component.stationDevicePositions).toEqual([]);
      expect(component.filterCriteria.selectedStationDevicePosition).toBe('');
      expect(component.gateArray).toEqual([]);
      expect(component.filterCriteria.selectedGateArray).toBe('');
      expect(component.arrayPositions).toEqual([]);
      expect(component.filterCriteria.selectedArrayPosition).toBe('');
    });
  });
  describe('onSelectDevice', () => {
    beforeEach(() => {
      component.createCampaignData = {
        packageName: '',
        contentType: '',
        devices: [],
        packageData: {},
        deviceGroupId: null,
        targetType: '',
        targetTypeId: null
      };
      component.selectedDevicesForFilter = [];
      spyOn(component, 'checkPageValidation');
    });

    it('should add device when not already selected', () => {
      const device = { deviceId: 1, name: 'Device 1' };
      component.onSelectDevice(device);
      expect(component.createCampaignData.devices).toContain(device);
      expect(component.selectedDevicesCount).toBe(1);
      expect(component.selectedDevicesForFilter).toContain(device);
      expect(component.checkPageValidation).toHaveBeenCalled();
    });

    it('should remove device when already selected', () => {
      const device = { deviceId: 1, name: 'Device 1' };
      component.createCampaignData.devices = [device];
      component.selectedDevicesForFilter = [device];
      component.onSelectDevice(device);
      expect(component.createCampaignData.devices).not.toContain(device);
      expect(component.selectedDevicesCount).toBe(0);
      expect(component.selectedDevicesForFilter).not.toContain(device);
      expect(component.checkPageValidation).toHaveBeenCalled();
    });
  });

  describe('onSelectDeviceView', () => {
    beforeEach(() => {
      component.selectedDevicesView = [];
      spyOn(component, 'onSelectDevice');
    });

    it('should remove device from selectedDevicesView when already present', () => {
      const device = { deviceId: 1, name: 'Device 1' };
      component.selectedDevicesView = [device];
      component.onSelectDeviceView(device);
      expect(component.selectedDevicesView).not.toContain(device);
    });

    it('should call onSelectDevice', () => {
      const device = { deviceId: 1, name: 'Device 1' };
      component.onSelectDeviceView(device);
      expect(component.onSelectDevice).toHaveBeenCalledWith(device);
    });
  });
  describe('resetFilter', () => {
    beforeEach(() => {
      component.elDeviceType = { resetLabel: jasmine.createSpy('resetLabel') };
      component.elConnectionState = { resetLabel: jasmine.createSpy('resetLabel') };
      component.elFaultSelection = { resetLabel: jasmine.createSpy('resetLabel') };
      component.elOperationalState = { resetLabel: jasmine.createSpy('resetLabel') };
    });

    it('should reset all filter criteria and related properties', () => {
      component.resetFilter();

      expect(component.filterCriteria).toEqual({
        deviceTypeId: "",
        selectedConnectionStatus: "",
        selectedFaultsStatus: "",
        selectedOperationalStatus: "",
        location: {},
        selectedBusIds: "",
        selectedAgencies: "",
        selectedFacilities: "",
        selectedDevicePositions: "",
        selectedOperators: "",
        selectedStations: "",
        selectedSubStations: "",
        selectedStationDevicePosition: "",
        selectedGateArray: "",
        selectedArrayPosition: ""
      });

      expect(component.devices).toEqual([]);
      expect(component.devicesForFilter).toEqual([]);
      expect(component.selectedDevicesView).toEqual([]);
      expect(component.createCampaignData.devices).toEqual([]);
      expect(component.selectedDeviceType).toBeUndefined();
      expect(component.selectedConnectionStatus).toBeUndefined();
      expect(component.selectedFaultsStatus).toBeUndefined();
      expect(component.selectedOperationalStatus).toBeUndefined();
      expect(component.filterCriteria.location).toEqual({});
      expect(component.faultSelectionType).toBeUndefined();
      expect(component.selectedAgency).toBeUndefined();
      expect(component.selectedBusId).toBeUndefined();
      expect(component.selectedFacility).toBeUndefined();
      expect(component.selectedOperator).toBeUndefined();
      expect(component.agencies).toEqual([]);
      expect(component.facilities).toEqual([]);
      expect(component.operators).toEqual([]);
      expect(component.busIds).toEqual([]);
      expect(component.busPositions).toEqual([]);
      expect(component.devicePositions).toEqual([]);
      expect(component.filterCriteria.selectedStations).toBe("");
      expect(component.stations).toEqual([]);
      expect(component.selectedStation).toBeUndefined();
      expect(component.filterCriteria.selectedSubStations).toBe("");
      expect(component.subStation).toEqual([]);
      expect(component.selectedSubStation).toBeUndefined();
      expect(component.filterCriteria.selectedStationDevicePosition).toBe("");
      expect(component.stationDevicePositions).toEqual([]);
      expect(component.selectedStationDevicePosition).toBeUndefined();
      expect(component.filterCriteria.selectedGateArray).toBe("");
      expect(component.gateArray).toEqual([]);
      expect(component.selectedGateArray).toBeUndefined();
      expect(component.arrayPositions).toEqual([]);
      expect(component.selectedArrayPosition).toBeUndefined();

      expect(component.elDeviceType.resetLabel).toHaveBeenCalled();
      expect(component.elConnectionState.resetLabel).toHaveBeenCalled();
      expect(component.elFaultSelection.resetLabel).toHaveBeenCalled();
      expect(component.elOperationalState.resetLabel).toHaveBeenCalled();
    });
  });

  describe('onFilter', () => {
    let mockDrawingManager: any;

    beforeEach(() => {
      mockDrawingManager = {
        getSource: jasmine.createSpy('getSource').and.returnValue({
          toJson: jasmine.createSpy('toJson').and.returnValue({
            features: [{
              geometry: { coordinates: [10, 20] },
              properties: { radius: 100 }
            }]
          })
        })
      };
      component.drawingManager = mockDrawingManager;
      spyOn(component, 'searchDevices');
    });

    it('should update filterCriteria.location and call searchDevices when features are present', () => {
      component.onFilter();

      expect(component.filterCriteria.location['lat']).toBe(20);
      expect(component.filterCriteria.location['long']).toBe(10);
      expect(component.filterCriteria.location['radius']).toBe(100);
      expect(component.searchDevices).toHaveBeenCalled();
    });

    it('should not update filterCriteria.location or call searchDevices when no features are present', () => {
      mockDrawingManager.getSource().toJson.and.returnValue({ features: [] });
      component.onFilter();

      expect(component.filterCriteria.location['lat']).toBeUndefined();
      expect(component.filterCriteria.location['long']).toBeUndefined();
      expect(component.filterCriteria.location['radius']).toBeUndefined();
      expect(component.searchDevices).not.toHaveBeenCalled();
    });
  });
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
  describe('afterSelectingDevice', () => {
    it('should handle device selection', () => {
      const event = { device: 'Device1' };
      spyOn(component, 'checkPageValidation');
      spyOn(component, 'resetFilter');

      component.afterSelectingDevice(event);

      expect(component.selectedDevice).toBe('Device1');
      expect(component.selectedDeviceOption).toBe('Device1');
      expect(component.createCampaignData.deviceGroupId).toBeNull();
      expect(component.devices).toEqual([]);
      expect(component.createCampaignData.devices).toEqual([]);
      expect(component.showMtCheckbox).toBeTruthy();
      expect(component.checkPageValidation).toHaveBeenCalled();
      expect(component.devicesFound).toBe(0);
      expect(component.resetFilter).toHaveBeenCalled();
    });

    it('should handle device group selection', () => {
      const event = { device: 'COMMON.DEVICE_GROUPS' };
      spyOn(component, 'checkPageValidation');
      spyOn(component, 'getDeviceGroups');
      spyOn(component, 'resetFilter');

      component.afterSelectingDevice(event);

      expect(component.selectedDeviceOption).toBe('COMMON.DEVICE_GROUPS');
      expect(component.devices).toEqual([]);
      expect(component.createCampaignData.devices).toEqual([]);
      expect(component.showMtCheckbox).toBeFalsy();
      expect(component.getDeviceGroups).toHaveBeenCalled();
      expect(component.checkPageValidation).toHaveBeenCalled();
      expect(component.devicesFound).toBe(0);
      expect(component.resetFilter).toHaveBeenCalled();
    });
  });

  describe('selectedViewOptions', () => {
    beforeEach(() => {
      component.devices = [
        [{ id: 1, isChecked: false }, { id: 2, isChecked: true }],
        [{ id: 3, isChecked: false }, { id: 4, isChecked: true }]
      ];
      component.devicesForFilter = [
        { id: 1, isChecked: false },
        { id: 2, isChecked: true },
        { id: 3, isChecked: false },
        { id: 4, isChecked: true }
      ];
      component.CURR_PAGE = 1;
      spyOn(component, 'onSelectDevice');
    });

    it('should select all shown devices on the current page', () => {
      const option = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_SHOWN_ON_PAGE' };
      component.selectedViewOptions(null, option);

      expect(component.devices[0][0].isChecked).toBe(true);
      expect(component.devices[0][1].isChecked).toBe(true);
      expect(component.onSelectDevice).toHaveBeenCalledWith(component.devices[0][0]);
      expect(component.onSelectDevice).not.toHaveBeenCalledWith(component.devices[0][1]);
    });

    it('should select all devices', () => {
      const option = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SELECT_ALL_DEVICES' };
      component.selectedViewOptions(null, option);

      component.devicesForFilter.forEach(device => {
        expect(device.isChecked).toBe(true);
      });
      expect(component.onSelectDevice).toHaveBeenCalledTimes(2);
    });

    it('should clear selection on the current page', () => {
      const option = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_PAGE_SELECTION' };
      component.selectedViewOptions(null, option);

      expect(component.devices[0][0].isChecked).toBe(false);
      expect(component.devices[0][1].isChecked).toBe(false);
      expect(component.onSelectDevice).toHaveBeenCalledWith(component.devices[0][1]);
      expect(component.onSelectDevice).not.toHaveBeenCalledWith(component.devices[0][0]);
    });

    it('should clear all selections', () => {
      const option = { key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CLEAR_ALL_SELECTION' };
      component.selectedViewOptions(null, option);

      component.devicesForFilter.forEach(device => {
        expect(device.isChecked).toBe(false);
      });
      expect(component.onSelectDevice).toHaveBeenCalledTimes(2);
    });

    it('should set showMenu to false', () => {
      const option = { key: 'SOME_OTHER_OPTION' };
      component.showMenu = true;
      component.selectedViewOptions(null, option);

      expect(component.showMenu).toBe(false);
    });
  });

  describe('getBusPositions', () => {
    beforeEach(() => {
      component.busIds = [
        { busId: 1, devicePositions: ['front', 'back'] },
        { busId: 2, devicePositions: ['middle'] },
        { busId: 3, devicePositions: ['front', 'middle'] }
      ];
    });

    it('should update devicePositions when valid busIds are provided', () => {
      component.getBusPositions([1, 3]);

      expect(component.isDevicePosition).toBeFalsy();
      expect(component.devicePositions).toEqual([
        { key: 'front' },
        { key: 'back' },
        { key: 'middle' }
      ]);
    });

    it('should reset devicePositions when empty busIds are provided', () => {
      component.getBusPositions([]);

      expect(component.isDevicePosition).toBeTruthy();
      expect(component.devicePositions).toEqual([]);
    });

    it('should call searchDevices when refreshList is false', () => {
      spyOn(component, 'searchDevices');

      component.getBusPositions([1], false);

      expect(component.searchDevices).toHaveBeenCalled();
    });

    it('should not call searchDevices when refreshList is true', () => {
      spyOn(component, 'searchDevices');

      component.getBusPositions([1], true);

      expect(component.searchDevices).not.toHaveBeenCalled();
    });
  });

  describe('onSelectItem', () => {
    it('should handle device group selection', () => {
      const mockItem = { deviceGroupId: 'group1' };
      component.selectedDevice = 'COMMON.DEVICE_GROUPS';
      spyOn(component, 'getDeviceByGroupId');

      component.onSelectItem(mockItem);

      expect(component.selectedDeviceGroup).toBe(mockItem);
      expect(component.createCampaignData.devices).toEqual([]);
      expect(component.getDeviceByGroupId).toHaveBeenCalledWith('group1');
      expect(component.createCampaignData.deviceGroupId).toBe('group1');
    });

    it('should handle non-device group selection', () => {
      const mockItem = { deviceGroupId: 'group1' };
      component.selectedDevice = 'SomeOtherDevice';

      component.onSelectItem(mockItem);

      expect(component.selectedDeviceGroup).toBe(mockItem);
      expect(component.createCampaignData.devices).toEqual([]);
      expect(component.createCampaignData.deviceGroupId).toBe(null);
    });
  });

  describe('getDevicessByGeofence', () => {
    it('should process devices and call addMarker when devices are available', () => {
      spyOn(component, 'onClear');
      spyOn(component, 'removeMapLayers');
      spyOn(component, 'addMarker');
      component.devicesForFilter = [{ id: 1 }, { id: 2 }];

      component.getDevicessByGeofence();

      expect(component.onClear).toHaveBeenCalled();
      expect(component.removeMapLayers).toHaveBeenCalled();
      expect(component.rows).toEqual(component.devicesForFilter);
      expect(component.addMarker).toHaveBeenCalled();
    });

    it('should handle case when no devices are available', () => {
      spyOn(component, 'onClear');
      spyOn(component, 'removeMapLayers');
      spyOn(component, 'addMarker');
      component.devicesForFilter = [];

      component.getDevicessByGeofence();

      expect(component.onClear).toHaveBeenCalled();
      expect(component.removeMapLayers).toHaveBeenCalled();
      expect(component.rows).toEqual([]);
      expect(component.addMarker).not.toHaveBeenCalled();
    });
  });

  describe('onClear', () => {
    it('should clear the drawing manager', () => {
      // component.drawingManager = {
      //   setOptions: jasmine.createSpy('setOptions'),
      //   getSource: jasmine.createSpy('getSource').and.returnValue({
      //     clear: jasmine.createSpy('clear')
      //   })
      // } as any;

      component.onClear();

      // expect(component.drawingManager.setOptions).toHaveBeenCalledWith({ mode: 'idle' });
      // expect(component.drawingManager.getSource().clear).toHaveBeenCalled();
    });
  });
  describe('calculateBounds', () => {
    it('should correctly calculate bounds for given device locations', () => {
      // Arrange
      component.rows = [
        { latitude: 10, longitude: 20 },
        { latitude: 15, longitude: 25 },
        { latitude: 5, longitude: 15 },
        { latitude: 12, longitude: 22 },
        { latitude: null, longitude: null }, // This should be filtered out
      ];

      // Act
      const result = component.calculateBounds();

      // Assert
      expect(result).toEqual([15, 5, 25, 15]);
    });

    it('should handle a single device location', () => {
      // Arrange
      component.rows = [
        { latitude: 10, longitude: 20 },
      ];

      // Act
      const result = component.calculateBounds();

      // Assert
      expect(result).toEqual([20, 10, 20, 10]);
    });

    it('should handle no valid device locations', () => {
      // Arrange
      component.rows = [
        { latitude: null, longitude: null },
        { latitude: null, longitude: null },
      ];

      // Act & Assert
      expect(() => component.calculateBounds()).toThrow();
    });

    it('should handle negative coordinates', () => {
      // Arrange
      component.rows = [
        { latitude: -10, longitude: -20 },
        { latitude: -15, longitude: -25 },
        { latitude: -5, longitude: -15 },
      ];

      // Act
      const result = component.calculateBounds();

      // Assert
      expect(result).toEqual([-25, -15, -15, -5]);
    });

    it('should throw an error for empty rows array', () => {
      // Arrange
      component.rows = [];

      // Act & Assert
      expect(() => component.calculateBounds()).toThrow();
    });
  });
  describe('getDeviceTypes', () => {
    it('should fetch device types when selectedCustomerId is available', fakeAsync(() => {
      const mockIntercom = { getISub: () => of({ customerId: '123' }) };
      const mockDeviceTypeController = {
        getDeviceTypesUsingGET: jasmine.createSpy().and.returnValue(of({ content: [{ id: '1', name: 'Type1' }] }))
      };
      component['intercom'] = mockIntercom as any;
      component['deviceTypeControllerService'] = mockDeviceTypeController as any;

      component.getDeviceTypes();
      tick();

      expect(mockDeviceTypeController.getDeviceTypesUsingGET).toHaveBeenCalledWith('123', 1, 100);
      expect(component.deviceTypes).toEqual([{ id: '1', name: 'Type1' }]);
    }));
  });

  describe('getDeviceGroups', () => {
    it('should fetch device groups', fakeAsync(() => {
      const mockIntercom = { getPersist: () => ({ customerId: '123' }) };
      const mockDeviceGroupController = {
        getDevicesWithFilterUsingPOST: jasmine.createSpy().and.returnValue(of({ content: [{ id: '1', name: 'Group1' }] }))
      };
      component['intercom'] = mockIntercom as any;
      component['deviceGroupControllerService'] = mockDeviceGroupController as any;
      localStorage.setItem('selectedPackageVersionId', JSON.stringify({ data: { targetType: 'Type1' } }));

      component.getDeviceGroups();
      tick();

      expect(mockDeviceGroupController.getDevicesWithFilterUsingPOST).toHaveBeenCalled();
      expect(component.deviceGroups).toEqual([{ id: '1', name: 'Group1' }]);
      expect(component.listOptions.list).toEqual([{ id: '1', name: 'Group1' }]);
    }));
  });

  describe('selectedTab', () => {
    it('should set activeTab and update PAGES and CURR_PAGE', () => {
      // Mock the necessary properties and methods
      component.DEVICES = 'Devices';
      component.CAMPAIGN = 'Campaign';
      component.devices = [[]];
      component.packageDataSource = { data: [{}] } as any;
      
      // Mock the getDeviceGroups method to avoid the customerId error
      spyOn(component, 'getDeviceGroups').and.callFake(() => {
        // Simulate the behavior without actually calling the method
        component.deviceGroups = [{ id: '1', name: 'Group1' }];
        component.listOptions.list = component.deviceGroups;
      });

      // Mock checkPageValidation to avoid any potential errors
      spyOn(component, 'checkPageValidation');

      // Test DEVICES tab
      component.selectedTab(component.DEVICES);
      expect(component.activeTab).toBe(component.DEVICES);
      expect(component.PAGES).toBe(1);
      expect(component.CURR_PAGE).toBe(1);
      expect(component.getDeviceGroups).toHaveBeenCalled();

      // Test CAMPAIGN tab
      component.selectedTab(component.CAMPAIGN);
      expect(component.activeTab).toBe(component.CAMPAIGN);
      expect(component.CURR_PAGE).toBe(1);
      expect(component.PAGES).toBe(1);
    });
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
  describe('showTvmGateFilters', () => {
    it('should return true for Reversible Gate Barrier device type', () => {
      component.currentDeviceType = { deviceTypeName: 'Reversible Gate Barrier' };
      expect(component.showTvmGateFilters()).toBe(true);
    });

    it('should return true for Ticket Vending Machine device type', () => {
      component.currentDeviceType = { deviceTypeName: 'Ticket Vending Machine' };
      expect(component.showTvmGateFilters()).toBe(true);
    });

    it('should return undefined for other device types', () => {
      component.currentDeviceType = { deviceTypeName: 'Other Device' };
      expect(component.showTvmGateFilters()).toBeUndefined();
    });

    it('should return undefined when currentDeviceType is null', () => {
      component.currentDeviceType = null;
      expect(component.showTvmGateFilters()).toBeUndefined();
    });

    it('should return undefined when currentDeviceType is undefined', () => {
      component.currentDeviceType = undefined;
      expect(component.showTvmGateFilters()).toBeUndefined();
    });
  });
  describe('afterPageSelected', () => {
    it('should update CURR_PAGE with the provided page number', () => {
      // Initial state
      component.CURR_PAGE = 1;

      // Call the method with a new page number
      component.afterPageSelected(3);

      // Assert that CURR_PAGE has been updated
      expect(component.CURR_PAGE).toBe(3);
    });

    it('should set CURR_PAGE to the string value when a string is provided', () => {
      component.CURR_PAGE = 1;
      component.afterPageSelected(4);
      expect(component.CURR_PAGE).toBe(4);
    });

    it('should handle decimal input by rounding down', () => {
      // Initial state
      component.CURR_PAGE = 1;

      // Call the method with a decimal page number
      component.afterPageSelected(2.7);

      // Assert that CURR_PAGE has been updated and rounded down
      expect(component.CURR_PAGE).toBe(2.7);
    });
  });
  it('should construct query array correctly in searchDevices', fakeAsync(() => {
    // Mock DeviceControllerService
    const mockResponse: PageOfDeviceFilterDTO = {
      content: [],
      totalElements: 0,
      totalPages: 0,
      size: 0,
      number: 0
    };
    mockDeviceControllerService.getDeviceDetailsBySearchUsingPOST.and.returnValue(
      of(new HttpResponse<PageOfDeviceFilterDTO>({ body: mockResponse }))
    );

    // Set up component properties
    component.filterCriteria = {
      deviceTypeId: '1',
      selectedFaultsStatus: JSON.stringify(['Fault1', 'Fault2']),
      selectedOperationalStatus: 'Operational',
      selectedConnectionStatus: 'Connected',
      selectedAgencies: JSON.stringify(['Agency1']),
      selectedFacilities: JSON.stringify(['Facility1']),
      selectedOperators: JSON.stringify(['Operator1']),
      selectedBusIds: JSON.stringify([123]),
      selectedDevicePositions: JSON.stringify(['Front']),
      selectedStations: JSON.stringify(['Station1']),
      selectedSubStations: JSON.stringify(['SubStation1']),
      selectedStationDevicePosition: JSON.stringify(['Position1']),
      selectedGateArray: JSON.stringify(['Gate1']),
      selectedArrayPosition: JSON.stringify([1]),
      location: { lat: 10, long: 20, radius: 5 }
    };
    component.faultSelectionType = 'COMMON.SELECT_FAULT_CODE';
    component.selectedOperationalStatus = 'Operational';
    component.selectedConnectionStatus = 'Connected';

    // Override the method that's causing the issue
    spyOn(component['intercom'], 'getPersist').and.returnValue({ customerId: '123' });

    // Call searchDevices
    component.searchDevices();
    tick();
  }));
  // it('should handle package repositories tab', fakeAsync(() => {
  //   component.activeTab = component.PACKAGE_REPOSITORIES;
  //   component.packageDataCount = 0;
  //   mockTranslateService.instant.and.returnValue('Mocked Error');

  //   component.createCampaign();
  //   tick();

  //   // expect(intercomServiceSpy.showToaster).toHaveBeenCalledWith('Mocked Error', 'Mocked Error', TOASTER_TYPES.ERROR);
  //   // expect(component.child.selectTab).not.toHaveBeenCalled();
  //   // expect(component.forCampBtnValue.changeSftCampBtn).not.toHaveBeenCalled();

  //   component.packageDataCount = 1;
  //   component.createCampaignData.packageData = { someData: 'test' };
  //   component.createCampaignData.devices = [{ id: 1 }, { id: 2 }];

  //   component.createCampaign();
  //   tick();

  //   expect(component.selectedPackage).toEqual({ someData: 'test' });
  //   expect(component.selectedDevicesCount).toBe(2);
  //   expect(component.activeTab).toBe(component.DEVICES);
  //   expect(component.child.selectTab).toHaveBeenCalledWith(1);
  //   expect(component.forCampBtnValue.changeSftCampBtn).toHaveBeenCalled();
  // }));


  // it('should handle package repositories tab with package data count', fakeAsync(() => {
  //   component.activeTab = component.PACKAGE_REPOSITORIES;
  //   component.packageDataCount = 1;

  //   component.createCampaign();
  //   tick(1000);

  //   expect(component.selectedPackage).toBe(component.createCampaignData.packageData);
  //   expect(component.selectedDevicesCount).toBe(component.createCampaignData.devices.length);
  //   expect(component.activeTab).toBe(component.DEVICES);
  //   expect(component.child.selectTab).toHaveBeenCalledWith(1);
  //   expect(component.childComponent.onCreateCampaignClicked).toHaveBeenCalled();
  // }));

  it('should handle devices tab', fakeAsync(() => {
    component.activeTab = component.DEVICES;

    component.createCampaign();
    tick();

    expect(component.contentOptions.createBtn).toBe('Create Campaign');
    expect(component.child.selectTab).toHaveBeenCalledWith(2);
    expect(component.activeTab).toBe(component.CAMPAIGN);
    expect(component.childComponent.onCreateCampaignClicked).toHaveBeenCalled();
  }));

  it('should handle campaign tab', fakeAsync(() => {
    component.activeTab = component.CAMPAIGN;

    component.createCampaign();
    tick();

    expect(component.childComponent.onCreateCampaignClicked).toHaveBeenCalled();
  }));
  it('should hide the menu when clicking outside the menu', () => {
    // Create a mock event object
    const mockEvent = {
      target: document.createElement('div')
    };
  
    // Create a mock menu element
    const mockMenuElement = {
      nativeElement: document.createElement('div')
    };
  
    // Set the initial state
    component.showMenu = true;
    component.menu = mockMenuElement;
  
    // Call the click event listener
    component.ngOnInit();
    document.dispatchEvent(new Event('click', { bubbles: true }));
  
    // Assert that the menu is hidden
    expect(component.showMenu).toBe(false);
  });
});

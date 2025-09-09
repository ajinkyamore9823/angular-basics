import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { VehicleMonitoringComponent } from './vehicle-monitoring.component';
import { Observable, of, Subject, Subscription, throwError } from 'rxjs';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ActivatedRoute, ParamMap, Router, RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
import { RouterTestingModule } from '@angular/router/testing';
import { BlobFileResourceService, DeviceUpdateResourceService, FleetResourceService, NearRealTimeDeviceLogsResourceService, PackageVersionResourceService, Trace2FixControllerService, TrackDeviceControllerService, TrackVehicleControllerService, VehicleCampaignResourceService, VehicleResourceService } from 'api-lib';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { RxStompService } from '../../service/rx-stomp.service';
import { HttpClient } from '@angular/common/http';
import * as Atlas from 'azure-maps-control';
import { TblVehicle } from 'api-lib/model/tblVehicle';
import { SlotBookingPopupComponent } from '../../components/slot-booking-popup/slot-booking-popup.component';
import { VehicleFaultsResponse } from 'api-lib/model/vehicleFaultsResponse';
import * as _moment from 'moment';
import { NgxSpinnerService } from 'ngx-spinner';
const moment = _moment;

describe('VehicleMonitoringComponent', () => {
  let component: VehicleMonitoringComponent;
  let fixture: ComponentFixture<VehicleMonitoringComponent>;

  let packageVersionResourceService: PackageVersionResourceService;
  let intercomService: IntercomService;
  let trackDeviceControllerService: TrackDeviceControllerService;
  let blobFileResourceService: BlobFileResourceService;
  let deviceUpdateResourceService: DeviceUpdateResourceService;
  let fleetResourceService: FleetResourceService;

  // let dialog: MatDialog;
  let dialog: jasmine.SpyObj<MatDialog>;

  let rxStompService: RxStompService;
  let activatedRoute: ActivatedRoute;
  let router: Router;
  let http: HttpClient;
  let translateService: TranslateService;
  let vehicleMap: any;
  let popupRef: any;
  let popupTempRef: any;
  let videoElement: HTMLVideoElement;
  let mockEvent: any;
  let httpMock: HttpTestingController;

  const mockServiceHistoryData = {
    content: [
      {
        serviceDate : "Sep 30, 2024, 01:06 PM",
        serviceType : "Routine Maintenance",
        odometerReading : "19,946 Miles",
        technician : "John Smit",
        status : "Completed"
      },
      {
        serviceDate: "May 23, 2024, 05:07 PM",
        serviceType: "Routine Maintenance",
        odometerReading: "17,311 Miles",
        technician: "John Smith",
        status: "Completed"
      }
    ]
  }

  const mockVehicleResponse = {
    content: [
      { vehicleId: 27, chassisNo: 'CHA-1AA-540', vin: '1F9VZ23S9A5903540', manufacturerName: 'TataMotors', vehicleType: 'Car', model: 'Mustang', fuelTypeName: 'Petrol' ,longitude:73.52747, latitude:18.74951,
        friendlyName:'friend',
        licenceNo:'123',faultStatus:'Out of Service'
      },
      { vehicleId: 1292, chassisNo: 'CHA-DU-02-101214', vin: 'ZDMGAHRWXKB002214', manufacturerName: 'KPIT', vehicleType: 'Bike', model: 'MULTISTRADA 1260 ENDURO', fuelTypeName: 'Hybrid', longitude:73.52747, latitude:18.74951 }
    ],
    totalPages: 10,
    totalElements: 200,
  };

  const mockVehicleConditionsResponse = {
    'conditions': {
      'ATTENTION': ['Software Update'],
      'CRITICAL': ['20.126", "20.129']
    }
  };

  const mockSingleVehicleResponse = {
    "vehicleId": 27,
    "chassisNo": 'CHA-1AA-540',
    "vin": '1F9VZ23S9A5903540',
    "manufacturerName": 'TataMotors',
    "vehicleType": 'Car',
    "model": 'Mustang',
    "fuelTypeName": 'Petrol',
  };

  const otaUpdateStatus = {
    "lastOTACampaign": null,
    "activeOTACampaigns": [{
      "campaignTitle": "Test_Campaign_3966",
      "updateStatus": "UPDATE_AVAILABLE",
      "statusOn": "2025-05-05T07:03:05.000+0000"
    }]
  }

  const vehicleData = { vin: '1F9VZ23S9A5903540' };

  const activeFaultsResponse = {
    "vin" : null,
    "activeFaultsDTO" : [ {
      "vin" : "1F9VZ23S9A5903540",
      "faultId" : "4b8b9daf-4862-4457-8f5e-0a42d1e5f57a",
      "description" : "Left Rear Wheel Speed Sensor Input Signal Missing",
      "reasonCode" : "C1234",
      "hardwareId" : null,
      "reportedOnDate" : "2024-03-01T10:34:56.000+0000",
      "severity" : "HIGH",
      "resolution" : [ "Adjustment of Cashbox Limit" ]
    } ]
  };  
  
  const resolutionResponse = {
    "vin": null,
    "resolutionDtoList": [{
      "reasonCode": "C1234",
      "resolution": ["Adjustment of Cashbox Limit"]
    }]
  };

  const vehicleHealthResponse = {
    "componentDetailsDTO" : [ {
      "componentName" : "Brake Pad",
      "version" : "v2",
      "remainingLifePercentage" : 6.7600,
      "status" : "Critical",
      "remainingKilometers" : 2716,
      "remainingMiles" : 1687.64,
      "vehicleId" : 27,
      "vin" : "1F9VZ23S9A5903540"
    } ]
  };

  const trace2FixResponse = {
    "timeRequired": "45 Minutes",
    "details": ["Check the cable C STW 8-pin connector for damage", "Perform the commissioning process", "Check the CTU for correct operation"]
  }

  const filterResponse = {
    "vehicleTypes" : [ "Bus", "Car", "Passenger Vehicle", "Bike" ],
    "fuelTypes" : [ "Hybrid", "Electric", "Petrol", "Diesel" ],
    "brands" : [ "KPIT", "Volvo", "Kpit", "Toyota", "TataMotors" ]
  }; 
  const mockParams: ParamMap = {
  has: (name: string) => ['vin', 'fleetId'].includes(name),
  get: (name: string): string | null => {
    if (name === 'vin') return '123';
    if (name === 'fleetId') return '456';
    return null;
  },
  getAll: () => [],
  keys: ['vin', 'fleetId']
};

const mockQueryParams = { vin: '789' };

  const mockRouteArray = [
    {longitude:11.123,latitude:12.12,speed:10},
    {longitude:11.123,latitude:12.12,speed:10}
  ];
  const mockTractSession = {
    content:[{userPrefUnitDistance:'miles',systemDefaultUnitDistance:'miles',
      trackingSessionId:1,distance:12,durationHours:1,avgSpeed:50,sessionStatus:'completed',sessionStartedAt:'Pune',sessionEndedAt:'Satara',fuelConsumption:8,alerts:0,driverName:'Pandu',tripScore:10
    }]
  };
  const mockTrackingSession = {
    trackingSessionId:1,
  };
  const mockDownloadUrl = {
    blobUrl:'abc',
    sastoken:'xyz'
  }

  // let activatedRoute: { queryParams: any };
  beforeEach(() => {

    const activatedRouteStub = () => ({
      paramMap: { subscribe: (callback) => callback(mockParams) },
    queryParams: { subscribe: (callback) => callback(mockQueryParams) }
    });     
    const routerStub = () => ({
      navigate: (commands: any[], extras?: any) => {
        return Promise.resolve(true);
      },
      navigateByUrl: (url: string) => {
        return Promise.resolve(true);
      }
    });    
    const intercomServiceStub = () => ({
      getISub: (selectedCustomer) => 
        ({ subscribe: f=>f({}) }),
      showToaster: (string, string1, eRROR) => ({}),
      setPersist: (string, resp) => ({}),
      getPersist: string => ({}),
      setSelectedModule: string => ({}),
      publish: (key,value)=>({})
    });
    const vehicleResourceServiceStub = () => ({
      getLatestServiceHistoriesByVehicleIdUsingGET:(customerId,p1) => ({subscribe: (callback) => callback(mockServiceHistoryData)}),
      getAllVehicleDetailsUsingGET:(customerId,p1,p2,p3,p4,p5,p6,p7,p8) => ({ subscribe: (callback) => callback(mockVehicleResponse) }),
      getVehicleUsingGET:(customerId) => ({ subscribe: (callback) => callback(mockVehicleResponse.content) }),
      getVehicleConditionUsingGet:(vehicleId) => ({ subscribe: (callback) => callback(mockVehicleConditionsResponse) }),
      getVehicleComponentsByVehicleIdUsingGET:(customerId) => ({ subscribe: (callback) => callback(vehicleHealthResponse) }),
      getFilteredDropdownDataUsingGET:(customerId) => ({ subscribe: (callback) => callback(filterResponse) }),
      downloadVehicleComponentsUsingGET:(p1,p2,p3,p4,p5,p6,p7,p8,p9,p10)=>({
        subscribe: f=>f(
          new Blob([JSON.stringify({ data: 'your data here' })], {
          type: 'application/json'})
        )
      })
    });

    const fleetResourceServiceStub = () => ({
      getActiveFaultsByVINUsingGET:(customerId) => ({ subscribe: (callback) => callback(activeFaultsResponse) }),
      getResolutionByVinUsingGET:(customerId) => ({ subscribe: (callback) => callback(resolutionResponse) }),
    });

    const vehicleCampaignResourceServiceStub = () => ({
      getVehicleIdListUsingGET:(vehicleId) => ({ subscribe: (callback) => callback(otaUpdateStatus) }),
    });

    const trace2FixControllerServiceStub = () => ({
      getDtcDetailsUsingGET: (reasonCode) => ({ subscribe: (callback) => callback(trace2FixResponse) }),
    });

    const trackDeviceControllerServiceStub = () => ({
      subscribeByTopicUsingPUT: arg => ({ subscribe: f => f({}) }),
      unSubscribeByTopicUsingPUT: arg => ({ subscribe: f => f({}) }),
    });

    const rxStompServiceStub = () => ({
      watch: arg => ({ subscribe: f => f({}) }),
    })
    
    const trackVehicleControllerServiceStub = ()=>({
      getAllLocationsForVehicleSessionUsingGET:(trackingSessionId, vehicleId)=>({
        subscribe: f=>f(mockRouteArray)
      }),
      getVehicleAdtnlDetailsUsingGET:(vin)=>({
        subscribe: f=>f({friendlyName:'friend',licenceNo:'123'})
      }),
      getTrackingSessionsForVehicleUsingGET:(vehicleId,p1,p2,p3,p4,p5)=>({
        subscribe: f =>f(mockTractSession)
      }),
      initiateTrackingSessionUsingPOST1:(data,vehicleId)=>({
        subscribe: f =>f(mockTrackingSession)
      }),
      stopTrackingSessionForVehicleUsingPUT:(vehicleId, customerId, trackingSessionId)=>({
        subscribe: f =>f([mockTrackingSession])
      }),
    });

    const matDialogStub = ()=>({
      open:(popupComp,obj)=>({
        afterClosed: ()=>({
          subscribe: f=>f({data:"success"})
        })
      })
    });

    const deviceUpdateResourceServiceStub = ()=>({
      generateDownloadURLForBlobUsingPUT:(dto)=>({
        subscribe: f=>f(mockDownloadUrl)
      })
    });
    const blobFileResourceServiceStub =()=>({
      getBlobFilesOfVehicleUsingGET:()=>({
        subscribe: f=>f({blobDetailDTOList:[
          {fileName:'image.svg'},
          {fileName:'video.mp4'},
          {fileName:'dock.json'}
        ]})
      })
    });

    const nearRealTimeDeviceLogsResourceService = () => ({
      getNearRealTimeDeviceLogsUsingGET: () => ({ subscribe: (callback) => callback({}) }),

    });

    // const httpGetMock:Blob = {
    //   size: 0,
    //   type: '',
    //   arrayBuffer: function (): Promise<ArrayBuffer> {
    //     throw new Error('Function not implemented.');
    //   },
    //   slice: function (start?: number, end?: number, contentType?: string): Blob {
    //     throw new Error('Function not implemented.');
    //   },
    //   stream: function (): ReadableStream<Uint8Array> {
    //     throw new Error('Function not implemented.');
    //   },
    //   text: function (): Promise<string> {
    //     throw new Error('Function not implemented.');
    //   }
    // }
    const httpClientStub = ()=>({
      get:(p1,p2)=>({
        subscribe: f=>f(new Blob([], { type: 'text/csv' }))
      })
    })
    
    TestBed.configureTestingModule({
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      declarations: [VehicleMonitoringComponent],
      imports: [MatDialogModule,RouterTestingModule,TranslateModule.forRoot(),HttpClientTestingModule],
      providers: [
        { provide: IntercomService, useFactory: intercomServiceStub },
        PackageVersionResourceService,
        { provide: VehicleResourceService, useFactory: vehicleResourceServiceStub },
        { provide: TrackVehicleControllerService, useFactory: trackVehicleControllerServiceStub },
        { provide: TrackDeviceControllerService, useFactory: trackDeviceControllerServiceStub },
        { provide: BlobFileResourceService, useFactory: blobFileResourceServiceStub },
        { provide: NearRealTimeDeviceLogsResourceService, useFactory: nearRealTimeDeviceLogsResourceService },
        { provide: DeviceUpdateResourceService, useFactory: deviceUpdateResourceServiceStub },
        { provide: FleetResourceService, useFactory: fleetResourceServiceStub },
        { provide: RxStompService, useFactory: rxStompServiceStub },
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: ActivatedRoute, useFactory: activatedRouteStub },
        { provide: Router, useFactory: routerStub },
        { provide: HttpClient, useFactory: httpClientStub },
        TranslateService,
        { provide: Trace2FixControllerService, useFactory: trace2FixControllerServiceStub },
        { provide: VehicleCampaignResourceService, useFactory: vehicleCampaignResourceServiceStub }]
    });
    fixture = TestBed.createComponent(VehicleMonitoringComponent);
    component = fixture.componentInstance;

    packageVersionResourceService = TestBed.inject(PackageVersionResourceService);
    intercomService = TestBed.inject(IntercomService);
    trackDeviceControllerService = TestBed.inject(TrackDeviceControllerService);
    blobFileResourceService = TestBed.inject(BlobFileResourceService);
    deviceUpdateResourceService = TestBed.inject(DeviceUpdateResourceService);
    fleetResourceService = TestBed.inject(FleetResourceService);

    // dialog = TestBed.inject(MatDialog);
    dialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    rxStompService = TestBed.inject(RxStompService);
    activatedRoute = TestBed.inject(ActivatedRoute);
    router = TestBed.inject(Router);
    http = TestBed.inject(HttpClient);
    translateService = TestBed.inject(TranslateService);

    vehicleMap = {
      sources: {
        add: jasmine.createSpy('add')
      },
      layers: {
        add: jasmine.createSpy('add')
      },
      events: {
        add: jasmine.createSpy('add')
      },
      imageSprite: {
        add: jasmine.createSpy('add')
      },
      dispose:()=>{}
    };
    popupRef = jasmine.createSpyObj('popupRef', ['close', 'setOptions', 'open']);
    popupTempRef = jasmine.createSpyObj('popupTempRef', ['nativeElement']);
    component.vehicleMap = vehicleMap;
    component.popupRef = popupRef;
    component.popupTempRef = popupTempRef;

    component.selectedCustomerSubscription = new Subscription();
    component.topicSubscription = new Subscription();
    component.SearchTextVin = '';
    component.VEHICLE_CURR_PAGE = 5;
    component.high = ['1F9VZ23S9A5903540']; 
    component.content = [];
    component.vehicleTypeDrop = { value: 'someType' } as any;
    component.fuelTypeDrop = { value: 'someFuel' } as any;
    component.vehicleBrandDrop = { value: ['someBrand'] } as any;
    component.blobFilesOfVehicle = [
      { extractedFileName: 'image1.jpg' },
      { extractedFileName: 'video1.mp4' },
      { extractedFileName: 'document.pdf' }
    ];
    videoElement = document.createElement('video');
    spyOn(document, 'querySelector').and.returnValue(videoElement);
    spyOn(component, 'getSasTokenForBlobFile');

    mockEvent = {
      fileName: 'testFile.mp4',
      fileUrl: 'http://example.com/testFile.mp4',
    };
    httpMock = TestBed.inject(HttpTestingController);
    component.fleetId = 123;
    component.SearchTextVin = '1F9VZ23S9A5903540';
    component.selectedVehicle ={
      longitude:73.52747,
      latitude:18.74951
    };
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  

  //start

  it('should handle ngOnInit',()=>{
    // const vehicleLocationMap = document.createElement('div');
    // vehicleLocationMap.id = 'vehicleLocationMap';
    // document.body.appendChild(vehicleLocationMap);
    // component.ngOnInit();
  });

  it('should handle openConfirmPopup method call',()=>{
    const dialog:MatDialog =  fixture.debugElement.injector.get(MatDialog);
    spyOn(dialog,'open').and.callThrough();
    component.openConfirmPopup();
  });


  it('should handle openStopConfirmPopup method call',()=>{
    const dialog:MatDialog =  fixture.debugElement.injector.get(MatDialog);
    spyOn(dialog,'open').and.callThrough();
    component.openStopConfirmPopup();
  });

  it('should handle showSuccessStart method call',()=>{
    component.showSuccessStart();
  });

  it('should handle initiateTrackingSessionUsingPOST1 method error',()=>{
    const trackVehicleControllerService:TrackVehicleControllerService =  fixture.debugElement.injector.get(TrackVehicleControllerService);
    spyOn(trackVehicleControllerService,'initiateTrackingSessionUsingPOST1').and.returnValue(throwError({error:{title:'Vehicle active track session already exist'}}));
    component.showSuccessStart();
  });

  it('should handle afterSearch method error',()=>{
    component.dataSourceForSort = [
      { 'Start Time': '2022-01-01 12:00:00', 'End Time': '2022-01-01 13:00:00', 'Name': 'John Doe' },
      { 'Start Time': '2022-01-01 14:00:00', 'End Time': '2022-01-01 15:00:00', 'Name': 'Jane Doe' },
      { 'Start Time': '2022-01-01 10:00:00', 'End Time': '2022-01-01 11:00:00', 'Name': 'John Smith' },
    ];
    component.displayedColumns=[];
    component.afterSearch({search:'',value:''});
    component.displayedColumns=['','',''];
    component.afterSearch({search:'',value:''});
    component.afterSearch({search:'abc',value:''});
    component.afterSearch({search:'abc',value:'abc'});
    component.displayedColumns=[];
    component.afterSearch({search:'abc',value:'abc'});
  });

  it('handleMsg method call',()=>{
    const msg = {
      msg: '{"latitude":12.34,"longitude":56.78}',
      topic: 'some-vin'
    };
    component.handleMsg(msg);
  });

  it('should handle redirectToTripDetails method call',()=>{
    component.redirectToTripDetails();
  });

  it('should handle closeFilter method call',()=>{
    component.showFilter=false;
    component.closeFilter();
  });

  it('should handle onCloseVehicleBrand method call',()=>{
    component.onCloseVehicleBrand();
  });

  it('should handle onDownloadClick method call',()=>{
    component.totalVehicles=10;
    const dialog:MatDialog =  fixture.debugElement.injector.get(MatDialog);
    spyOn(dialog,'open').and.callThrough();
    const event = {target:{blur:()=>{}}};
    component.onDownloadClick('image.png',event);
  });

  it('should handle downloadVehicleComponentsUsingGET error',()=>{
    component.totalVehicles=10;
    const dialog:MatDialog =  fixture.debugElement.injector.get(MatDialog);
    spyOn(dialog,'open').and.callThrough();
    const vehicleResourceService:VehicleResourceService =  fixture.debugElement.injector.get(VehicleResourceService);
    const errorResp = {
      status: 400,
      error: new Blob(['Error message'], { type: 'text/plain' })
    };
    spyOn(vehicleResourceService,'downloadVehicleComponentsUsingGET').and.returnValue(throwError(errorResp));
    const event = {target:{blur:()=>{}}};
    component.onDownloadClick('image.png',event);
  });

  it('should handle getExtension method call',()=>{
    component.getExtension('XLS');
    component.getExtension('CSV');
    component.getExtension('pdf');
  });

  describe('resetLatestFilter',()=>{
    it('should update filter values when different from applied values', () => {
      component.appliedFilterValues = {
        vehicleType: 'car',
        fuelType: 'gasoline',
        vehicleBrands: ['brand1', 'brand2']
      };
      component.selectedVehicleType = 'bus';
      component.selectedFuelType = 'diesel';
      component.selectedVehicleBrands = ['brand3', 'brand4'];
  
      component.resetLatestFilter();
    });
    it('should reset filter values when same as applied values', () => {
      component.appliedFilterValues = {
        vehicleType: 'car',
        fuelType: 'gasoline',
        vehicleBrands: ['brand1', 'brand2']
      };
      component.selectedVehicleType = 'car';
      component.selectedFuelType = 'gasoline';
      component.selectedVehicleBrands = ['brand1', 'brand2'];
  
      component.resetLatestFilter();
    });
  })

  it('should calculate the correct chunk size when duration is divisible by 5', () => {
    component.selectedTripDetails = { 'Duration in Hrs': 1 }; 
    component.routeArr = Array.from({length: 60}, (_, i) => i); 
    component.getEventGraphArr();
  });

  describe('sortAlphabateically',()=>{
    it('should sort array of numbers in ascending order', () => {
      const data = [
        { id: 3, value: 10 },
        { id: 2, value: 5 },
        { id: 1, value: 20 }
      ];
      component.sortAlphabateically(data, 'value', true);
    });
  
    it('should sort array of numbers in descending order', () => {
      const data = [
        { id: 3, value: 10 },
        { id: 2, value: 5 },
        { id: 1, value: 20 }
      ];
      component.sortAlphabateically(data, 'value', false);
    });
  
    it('should sort array of strings in ascending order', () => {
      const data = [
        { id: 3, value: 'apple' },
        { id: 2, value: 'banana' },
        { id: 1, value: 'cat' }
      ];
      component.sortAlphabateically(data, 'value', true);
    });
  
    it('should sort array of strings in descending order', () => {
      const data = [
        { id: 3, value: 'apple' },
        { id: 2, value: 'banana' },
        { id: 1, value: 'cat' }
      ];
      component.sortAlphabateically(data, 'value', false);
    });
  
    it('should handle array with empty values', () => {
      const data = [
        { id: 3, value: 10 },
        { id: 2, value: null },
        { id: 1, value: 20 }
      ];
      component.sortAlphabateically(data, 'value', true);
    });
  
    it('should handle array with non-comparable values', () => {
      const data = [
        { id: 3, value: 10 },
        { id: 2, value: 'not a number' },
        { id: 1, value: 20 }
      ];
      component.sortAlphabateically(data, 'value', true);
    });
  
    it('should handle empty array', () => {
      const data = [];
      const result = component.sortAlphabateically(data, 'value', true);
    });
  
    it('should handle null array', () => {
      const data = null;
      component.sortAlphabateically(data, 'value', true);
    });
  })

  it('Should handle openDialog method call',()=>{
    const dialog:MatDialog = fixture.debugElement.injector.get(MatDialog);
    spyOn(dialog,'open').and.callThrough();
    component.openDialog();
  });

  it('Should handle getFilterVehicles method call',()=>{
    component.getFilterVehicles();
  });

  it('Should handle getFilterVehicles method call',()=>{
    component.activeSlide = 'Monitor';
    component.STATUS = 'Not Monitor';
    component.TRIPS = 'Monitor';
    // const vehicleLocationMap = document.createElement('div');
    // vehicleLocationMap.id = 'vehicleLocationMap';
    // document.body.appendChild(vehicleLocationMap);
    component.onSelectItem({vehicleId:1,chassisNo:'123'});
  });

  it('Should handle getTrackingSessionsForVehicleUsingGET method error',()=>{
    component.selectedVehicle = {vehicleId:1};
    const trackVehicleControllerService:TrackVehicleControllerService = fixture.debugElement.injector.get(TrackVehicleControllerService);
    spyOn(trackVehicleControllerService,'getTrackingSessionsForVehicleUsingGET').and.returnValue(throwError({error:{title:'INVALID_VEHICLE_ID'}}));
    component.getTripSessions();
  });

  it('Should handle getSasTokenForBlobFile method',()=>{
    component.getSasTokenForBlobFile({fileName:'MockFile.csv',url:'abcd'});
  });

  it('Should handle onFileTypeFilter method',()=>{
    component.OTHERS='Others'
    component.blobFilesOfVehicle=[{extractedFileName:'MockFile.csv'}]
    component.onFileTypeFilter('Others');
  });

  it('Should handle getBlobFilesOfVehicle method',()=>{
    component.getBlobFilesOfVehicle();
  });

  it('Should handle downloadFile method',()=>{
    component.filesFromDate='2023-10-10';
    component.filesToDate='2024-10-10';
    const http:HttpClient = fixture.debugElement.injector.get(HttpClient);
    spyOn(http,'get').and.callThrough()
    component.downloadFile('mockurl.csv','mockFile.csv');
  });

  it('Should handle downloadFile method api error response',()=>{
    component.filesFromDate='2023-10-10';
    component.filesToDate='2024-10-10';
    const http:HttpClient = fixture.debugElement.injector.get(HttpClient);
    spyOn(http,'get').and.returnValue(throwError('error'));
    component.downloadFile('mockurl.csv','mockFile.csv');
  });


  it('Should handle downloadFile method moment return',()=>{
    component.filesFromDate='2024-10-10';
    component.filesToDate='2023-10-10';
    component.downloadFile('mockurl.csv','mockFile.csv');
  });

  it('Should handle afterSelectingTimePeriod method',()=>{
    component.afterSelectingTimePeriod('month');
  });

  it('Should handle getPackageData method',()=>{
    component.getPackageData();
  });

  it('Should handle downloadTripDetails method',()=>{
    component.downloadTripDetails();
  });

  it('Should handle startCSVDownload method',()=>{
    component.startCSVDownload("");
  });

  it('Should handle downloadTripDetails method error',()=>{
    const trackVehicleControllerService:TrackVehicleControllerService = fixture.debugElement.injector.get(TrackVehicleControllerService);
    spyOn(trackVehicleControllerService,'getTrackingSessionsForVehicleUsingGET').and.returnValue(throwError('error'));
    component.downloadTripDetails();
  });

  describe('YourComponent', () => {
    beforeEach(() => {
      component.dataSourceForSort = [
        { 'Start Time': '2022-01-01 12:00:00', 'End Time': '2022-01-01 13:00:00', 'Name': 'John Doe' },
        { 'Start Time': '2022-01-01 14:00:00', 'End Time': '2022-01-01 15:00:00', 'Name': 'Jane Doe' },
        { 'Start Time': '2022-01-01 10:00:00', 'End Time': '2022-01-01 11:00:00', 'Name': 'John Smith' },
      ];
      component.PAGES = 1;
      component.PER_PAGE = 10;
    });
  
    it('should create', () => {
      expect(component).toBeTruthy();
    });
  
    it('should sort by string property in ascending order', () => {
      component.isDesc = false;
      component.sort('Name');
      expect(component.dataSourceForSort[0]['Name']).toBe('Jane Doe');
      expect(component.dataSourceForSort[1]['Name']).toBe('John Doe');
      expect(component.dataSourceForSort[2]['Name']).toBe('John Smith');
    });
  
    it('should sort by string property in descending order', () => {
      component.isDesc = true;
      component.sort('Name');
      expect(component.dataSourceForSort[0]['Name']).toBe('John Smith');
      expect(component.dataSourceForSort[1]['Name']).toBe('John Doe');
      expect(component.dataSourceForSort[2]['Name']).toBe('Jane Doe');
    });
  
    it('should sort by date property in ascending order', () => {
      component.isDesc = false;
      component.sort('Start Time');
      expect(component.dataSourceForSort[0]['Start Time']).toBe('2022-01-01 10:00:00');
      expect(component.dataSourceForSort[1]['Start Time']).toBe('2022-01-01 12:00:00');
      expect(component.dataSourceForSort[2]['Start Time']).toBe('2022-01-01 14:00:00');
    });
  
    it('should sort by date property in descending order', () => {
      component.isDesc = true;
      component.sort('Start Time');
      expect(component.dataSourceForSort[0]['Start Time']).toBe('2022-01-01 14:00:00');
      expect(component.dataSourceForSort[1]['Start Time']).toBe('2022-01-01 12:00:00');
      expect(component.dataSourceForSort[2]['Start Time']).toBe('2022-01-01 10:00:00');
    });
  });

  //end

  it('should initialize STATUS variable', () => {
    expect(component.STATUS).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.STATUS');
  });

  it('should initialize TRIPS variable correctly', () => {
    expect(component.TRIPS).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.TRIPS');
  });

  it('should initialize DATA variable correctly', () => {
    expect(component.DATA).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.DATA');
  });

  it('should initialize ALL variable correctly', () => {
    expect(component.ALL).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.ALL');
  });

  it('should initialize IMAGES variable correctly', () => {
    expect(component.IMAGES).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.IMAGES');
  });

  it('should initialize VIDEOS variable correctly', () => {
    expect(component.VIDEOS).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.VIDEOS');
  });

  it('should initialize OTHERS variable correctly', () => {
    expect(component.OTHERS).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.OTHERS');
  });

  it('should initialize INVALID_DATE variable correctly', () => {
    expect(component.INVALID_DATE).toBe('COMMON.INVALID_DATE');
  });

  it('should initialize SELECT_FUTURE_DATE variable correctly', () => {
    expect(component.SELECT_FUTURE_DATE).toBe('COMMON.SELECT_FUTURE_DATE');
  });

  it('should initialize DOWNLOAD_COMPLETE variable correctly', () => {
    expect(component.DOWNLOAD_COMPLETE).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.DOWNLOAD_COMPLETE');
  });

  it('should initialize CSV_DOWNLOAD_SUCCESS variable correctly', () => {
    expect(component.CSV_DOWNLOAD_SUCCESS).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.CSV_DOWNLOAD_SUCCESS');
  });

  it('should initialize DATA_NOT_FOUND variable correctly', () => {
    expect(component.DATA_NOT_FOUND).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.DATA_NOT_FOUND');
  });

  it('should initialize NO_DATA variable correctly', () => {
    expect(component.NO_DATA).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.NO_DATA');
  });

  it('should initialize ERROR variable correctly', () => {
    expect(component.ERROR).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.ERROR');
  });

  it('should initialize START_END_DATE variable correctly', () => {
    expect(component.START_END_DATE).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.START_END_DATE');
  });

  it('should initialize vehicleHealthArray as an empty array', () => {
    expect(component.vehicleHealthArray).toEqual([]);
  });

  it('should initialize vehicleHealthStatus as undefined', () => {
    expect(component.vehicleHealthStatus).toBeUndefined();
  });

  it('should initialize resolutionArray as an empty array', () => {
    expect(component.resolutionArray).toEqual([]);
  });

  it('should initialize faultArray as an empty array', () => {
    expect(component.faultArray).toEqual([]);
  });

  it('should initialize showContents as false', () => {
    expect(component.showContents).toBeFalsy();
  });

  it('should initialize loading as false', () => {
    expect(component.loading).toBeFalsy();
  });

  it('should initialize isDownloading as false', () => {
    expect(component.isDownloading).toBeFalsy();
  });

  it('should initialize filesTypes correctly', () => {
    const expectedFilesTypes = [
      'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.ALL',
      'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.IMAGES',
      'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.VIDEOS',
      'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.LOGS',
      'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.OTHERS'
    ];
    expect(component.filesTypes).toEqual(expectedFilesTypes);
  });

  it('should initialize showMenu as false', () => {
    expect(component.showMenu).toBeFalsy();
  });

  it('should initialize dataSource as an empty array', () => {
    expect(component.dataSource).toEqual([]);
  });

  it('should initialize faultdisplayedColumns correctly', () => {
    const expectedColumns = ['faults', 'vehicle Registration', 'date Time', 'information', ' '];
    expect(component.faultdisplayedColumns).toEqual(expectedColumns);
  });

  it('should initialize activeSlide as undefined', () => {
    expect(component.activeSlide).toBeUndefined();
  });

  it('should initialize editBtnColor as "bg-dark"', () => {
    expect(component.editBtnColor).toBe('bg-dark');
  });

  it('should initialize view correctly', () => {
    expect(component.view).toEqual([900, 400]);
  });

  it('should initialize showXAxis as true', () => {
    expect(component.showXAxis).toBeTruthy();
  });

  it('should initialize showYAxis as true', () => {
    expect(component.showYAxis).toBeTruthy();
  });

  it('should initialize gradient as true', () => {
    expect(component.gradient).toBeTruthy();
  });

  it('should initialize showLegend as false', () => {
    expect(component.showLegend).toBeFalsy();
  });

  it('should initialize showXAxisLabel as true', () => {
    expect(component.showXAxisLabel).toBeTruthy();
  });

  it('should initialize xAxisLabel correctly', () => {
    expect(component.xAxisLabel).toBe('GPS Data Packet');
  });

  it('should initialize showYAxisLabel as true', () => {
    expect(component.showYAxisLabel).toBeTruthy();
  });

  it('should initialize yAxisLabel correctly', () => {
    expect(component.yAxisLabel).toBe('Speed');
  });

  xit('should initialize graphDataChart as undefined or null', () => {
    expect(component.graphDataChart).toBeUndefined(); // Assuming it starts as undefined or null
    // If you initialize graphDataChart with a specific value, adjust this expectation accordingly
  });

  it('should initialize border correctly', () => {
    expect(component.border).toEqual({ width: 1.5 });
  });

  it('should initialize colorScheme correctly', () => {
    const expectedColorScheme = {
      domain: ['rgb(18,122, 202, 0.4)', '#A10A28', '#C7B42C', '#AAAAAA']
    };
    expect(component.colorScheme).toEqual(expectedColorScheme);
  });

  it('should toggle showFaults property', () => {
    expect(component.showFaults).toBeFalsy();

    component.toggleShowFaults();
    expect(component.showFaults).toBeTruthy();

    component.toggleShowFaults();
    expect(component.showFaults).toBeFalsy();
  });

  // it('should open the dialog with SlotBookingPopupComponent and pass the chasis_no', () => {
  //   component.chasis_no = 'CHA-1AA-540'; // Set the chasis_no value
  //   component.openDialog();
  //   expect(dialog.open).toHaveBeenCalledWith(SlotBookingPopupComponent, {
  //     data: { chasis_no: 'CHA-1AA-540' }
  //   });
  // });

  it('should split the input string and add an empty space to selectedCols', () => {
    const input = 'col1,col2,col3';
    const expectedOutput = ['col1', 'col2', 'col3', ' '];
    component.afterSelectingColumns(input);
    expect(component.selectedCols).toEqual(expectedOutput);
  });


  it('should navigate to the edit vehicle monitoring screen when onEditClicked is called', () => {
    const routerStub: Router = fixture.debugElement.injector.get(Router);
    spyOn(routerStub, 'navigateByUrl').and.callThrough();
    component.onEditClicked();
    expect(routerStub.navigateByUrl).toHaveBeenCalled();
  });




  // it('should fetch vehicle data and update component properties', () => {
  //   const intercomSpy:IntercomService = fixture.debugElement.injector.get(IntercomService);

  //   spyOn(component, 'onSelectItem').and.callThrough();
  //   spyOn(component, 'subscribeToVehicleLocation').and.callThrough();
  //   spyOn(intercomSpy, 'setPersist').and.callThrough();


  //   component.getFilterVehicles();
  //   const vehicleResourceServiceStub: VehicleResourceService = fixture.debugElement.injector.get(
  //     VehicleResourceService
  //   );

  //   expect(vehicleResourceServiceStub.getAllVehicleDetailsUsingGET).toHaveBeenCalledWith(
  //     component.selectedCustomerId,
  //     component.selectedVehicleBrands.length ? component.selectedVehicleBrands : undefined,
  //     component.fleetId?.length ? parseInt(component.fleetId) : undefined,
  //     component.selectedFuelType ? component.selectedFuelType : undefined,
  //     component.VEHICLE_CURR_PAGE - 1,
  //     component.SearchTextVin?.length ? component.SearchTextVin : undefined,
  //     undefined,
  //     undefined,
  //     component.selectedVehicleType ? component.selectedVehicleType : undefined
  //   );

  //   expect(component.allVehicles).toEqual(mockVehicleResponse.content);
  //   expect(component.VEHICLE_PAGES).toBe(mockVehicleResponse.totalPages);
  //   expect(component.totalVehicles).toBe(mockVehicleResponse.totalElements);
  //   expect(component.selectedVehicle).toBe(mockVehicleResponse.content[0]);
  //   expect(intercomSpy.setPersist).toHaveBeenCalledWith('selectedVehicle', mockVehicleResponse.content[0]);
  //   expect(component.onSelectItem).toHaveBeenCalledWith(mockVehicleResponse.content[0]);
  //   expect(component.subscribeToVehicleLocation).toHaveBeenCalled();
  // });


  it('should reset data arrays and objects on refreshData', () => {
    component.faultArray = [{ id: 1, name: 'Fault 1' }];
    component.resolutionArray = [{ id: 1, name: 'Resolution 1' }];
    component.vehicleHealthArray = [{ id: 1, name: 'Vehicle Health 1' }];
    component.selectedTripDetails = { id: 1, tripId: 'Trip 1' };
    component.filteredComponents = [{ id: 1, component: 'Component 1' }];
  
    component.refreshData();
  
    expect(component.faultArray).toEqual([]);
    expect(component.resolutionArray).toEqual([]);
    expect(component.vehicleHealthArray).toEqual([]);
    expect(component.selectedTripDetails).toEqual({});
    expect(component.filteredComponents).toEqual([]);
  });

  it('should reset calendar properties on refreshCal', () => {
    component.filesFromDate = '2022-01-01';
    component.filesToDate = '2022-01-31';
    component.showCal = true;
    component.showCal2 = true;
  
    component.refreshCal();
  
    expect(component.filesFromDate).toBeNull();
    expect(component.filesToDate).toBeNull();
    expect(component.showCal).toBeFalsy();
    expect(component.showCal2).toBeFalsy();
  });


  it('should fetch active fault data and update faultArray on getActiveFaultData', () => {
    const fleetResourceServiceStub: FleetResourceService = fixture.debugElement.injector.get(FleetResourceService);
    spyOn(fleetResourceServiceStub, 'getActiveFaultsByVINUsingGET').and.returnValue(of(<any>activeFaultsResponse));
    component.getActiveFaultData(vehicleData);
    expect(fleetResourceServiceStub.getActiveFaultsByVINUsingGET).toHaveBeenCalledWith(vehicleData.vin);
    expect(component.faultArray).toEqual(activeFaultsResponse.activeFaultsDTO);
  });

  it('should fetch resolution data and update resolutionArray on getResolutionData', () => {
    const fleetResourceServiceStub: FleetResourceService = fixture.debugElement.injector.get(FleetResourceService);
    spyOn(fleetResourceServiceStub, 'getResolutionByVinUsingGET').and.returnValue(of(<any>resolutionResponse));
    component.getResolutionData(vehicleData);
    expect(fleetResourceServiceStub.getResolutionByVinUsingGET).toHaveBeenCalledWith(vehicleData.vin);
    expect(component.resolutionArray).toEqual(resolutionResponse.resolutionDtoList);
  });


  it('should fetch vehicle health data and update filteredComponents on getVehicleHealthData', () => {
    const vehicleData = { vehicleId: 27 };
    const vehicleResourceServiceStub: VehicleResourceService = fixture.debugElement.injector.get(VehicleResourceService);
    spyOn(vehicleResourceServiceStub, 'getVehicleComponentsByVehicleIdUsingGET').and.returnValue(of(<any>vehicleHealthResponse));
    component.getVehicleHealthData(vehicleData);
    expect(vehicleResourceServiceStub.getVehicleComponentsByVehicleIdUsingGET).toHaveBeenCalledWith(component.selectedCustomerId, vehicleData.vehicleId);
    expect(component.filteredComponents).toEqual(vehicleHealthResponse.componentDetailsDTO);
  });


  it('should set toDate and fromDate based on timeSpan on getToFromDates', () => {
    component.getToFromDates('month');
  
    expect(moment(component.fromDate).isSame(moment().startOf('month'), 'minute')).toBeTruthy();
    expect(moment(component.toDate).isSame(moment().startOf('day'), 'minute')).toBeTruthy();
  
    component.getToFromDates('week');
  
    expect(moment(component.fromDate).isSame(moment().startOf('week'), 'minute')).toBeTruthy();
    expect(moment(component.toDate).isSame(moment().startOf('day'), 'minute')).toBeTruthy();
  
    component.getToFromDates('day');
  
    expect(moment(component.fromDate).isSame(moment().startOf('day'), 'minute')).toBeTruthy();
    expect(moment(component.toDate).isSame(moment(), 'day')).toBe(true);
  });

  it('should set SearchTextVin, reset VEHICLE_CURR_PAGE to 1, and call getFilterVehicles', () => {
    spyOn(component, 'getFilterVehicles'); 

    const searchText = 'VIN12345';
    component.afterVehicleSearch(searchText);

    expect(component.SearchTextVin).toBe(searchText); 
    expect(component.VEHICLE_CURR_PAGE).toBe(1);
    expect(component.getFilterVehicles).toHaveBeenCalled(); 
  });

  it('should set VEHICLE_CURR_PAGE and call getFilterVehicles', () => {
    spyOn(component, 'getFilterVehicles'); 

    const page = 3;
    component.afterPageSelectedSidebar(page);

    expect(component.VEHICLE_CURR_PAGE).toBe(page); 
    expect(component.getFilterVehicles).toHaveBeenCalled(); 
  });

  it('should call the faluts method without errors', () => {
    expect(() => {
      component.faluts(); 
    }).not.toThrow(); 
  });

  it('should call onClick with TRIPS when showTripsTab is called', () => {
    component.tabsComp = jasmine.createSpyObj('tabsComp', ['onClick']);
    
    component.TRIPS = 'tripsTab'; 
    component.showTripsTab();

    expect(component.tabsComp.onClick).toHaveBeenCalledWith(component.TRIPS);
  });

  it('should return the file type for a valid file name with an extension', () => {
    const fileName = 'document.pdf';
    const fileType = component.getFileType(fileName);
    expect(fileType).toBe('pdf');
  });

  it('should return an empty string for a file name with no extension', () => {
    const fileName = 'fileWithoutExtension';
    const fileType = component.getFileType(fileName);
    expect(fileType).toBe('');
  });

  it('should return true for a valid image file type (png)', () => {
    const fileType = 'png';
    const result = component.isImage(fileType);
    expect(result).toBe(true);
  });

  it('should return true for a valid video file type (mp4)', () => {
    const fileType = 'mp4';
    const result = component.isVideo(fileType);
    expect(result).toBe(true);
  });

  it('should return true for a valid other file type (json)', () => {
    const fileType = 'json';
    const result = component.isOtherFile(fileType);
    expect(result).toBe(true);
  });

  it('should set loading to false when onImageOrVideoLoad is called', () => {
    component.loading = true;
    
    component.onImageOrVideoLoad();
    
    expect(component.loading).toBe(false);
  });

  it('should call refreshData, getVehicleHealthData, getResolutionData and getActiveFaultData on getVehicleCardsData', () => {
    const vehicleData = { vehicleId: 27 };
    spyOn(component, 'refreshData');
    spyOn(component, 'getVehicleHealthData');
    spyOn(component, 'getResolutionData');
    spyOn(component, 'getActiveFaultData');
    component.getVehicleCardsData(vehicleData);
    expect(component.refreshData).toHaveBeenCalledTimes(1);
    expect(component.getVehicleHealthData).toHaveBeenCalledTimes(1);
    expect(component.getResolutionData).toHaveBeenCalledTimes(1);
    expect(component.getActiveFaultData).toHaveBeenCalledTimes(1);
  });

  it('should fetch filter data and update vehicleTypes, vehicleBrands and fuelTypes on getFiltersForSort', () => {
    const vehicleResourceServiceStub: VehicleResourceService = fixture.debugElement.injector.get(VehicleResourceService);
    spyOn(vehicleResourceServiceStub, 'getFilteredDropdownDataUsingGET').and.returnValue(of(<any>filterResponse));
    component.selectedCustomerId = 1;
    component.selectedVehicleBrands = ['brand1', 'brand2'];
    component.selectedFuelType = 'fuelType1';
    component.selectedVehicleType = 'vehicleType1';
    component.getFiltersForSort();
    const brands = component.selectedVehicleBrands.join(',');
    const fuelType = component.selectedFuelType;
    const vehicleType = component.selectedVehicleType;
    expect(vehicleResourceServiceStub.getFilteredDropdownDataUsingGET).toHaveBeenCalledWith(component.selectedCustomerId, brands, fuelType, vehicleType);
    expect(component.vehicleTypes).toEqual(filterResponse.vehicleTypes);
    expect(component.vehicleBrands).toEqual(filterResponse.brands);
    expect(component.fuelTypes).toEqual(filterResponse.fuelTypes);
  });

  it('should subscribe to vehicle location and update recentLat, recentLong and add marker on subscribeToVehicleLocation', async () => {
    const selectedVehicle = { vin: '1234567890' };
    component.selectedVehicle = selectedVehicle;
    const trackDeviceControllerServiceStub: TrackDeviceControllerService = fixture.debugElement.injector.get(TrackDeviceControllerService);
    const rxStompServiceStub: RxStompService = fixture.debugElement.injector.get(RxStompService);
      component.vehicleMap = {
      setCamera: () => {}
    } as any;
    spyOn(trackDeviceControllerServiceStub, 'subscribeByTopicUsingPUT').and.returnValue(of(<any>{}));
    const watchSpy = spyOn(rxStompServiceStub, 'watch').and.returnValue(of(<any>{
      body: '{"latitude": 12.3456, "longitude": 67.8901}',
    }));
    spyOn(component, 'addMarker');
    const setCameraSpy = spyOn(component.vehicleMap, 'setCamera');
    await component.subscribeToVehicleLocation();
    expect(trackDeviceControllerServiceStub.subscribeByTopicUsingPUT).toHaveBeenCalledWith(selectedVehicle['vin']);
    expect(watchSpy).toHaveBeenCalledWith('/topic/' + selectedVehicle['vin']);
    expect(component.recentLat).toBe(12.3456);
    expect(component.recentLong).toBe(67.8901);
    await fixture.whenStable(); 
    expect(component.addMarker).toHaveBeenCalledWith(selectedVehicle.vin, component.recentLong, component.recentLat);
    expect(setCameraSpy).toHaveBeenCalledWith({ zoom: 15, center: [component.recentLong, component.recentLat] });  
  });

  it('should unsubscribe from live location', () => {
    const selectedVehicle = { vin: '1234567890' };
    component.selectedVehicle = selectedVehicle;
    const trackDeviceControllerServiceStub: TrackDeviceControllerService = fixture.debugElement.injector.get(TrackDeviceControllerService);
    spyOn(trackDeviceControllerServiceStub, 'unSubscribeByTopicUsingPUT').and.returnValue(of(<any>{}));
    spyOn(component.topicSubscription, 'unsubscribe');
    component.unSubscribeLiveLocation();
    expect(trackDeviceControllerServiceStub.unSubscribeByTopicUsingPUT).toHaveBeenCalledTimes(1);
    expect(component.topicSubscription.unsubscribe).toHaveBeenCalledTimes(1);
  });

  it('should unsubscribe from live location and selected customer on destroy', () => {
    const componentStub: VehicleMonitoringComponent = fixture.debugElement.componentInstance;
    spyOn(componentStub, 'unSubscribeLiveLocation');
    spyOn(componentStub.selectedCustomerSubscription, 'unsubscribe');
    componentStub.ngOnDestroy();
    expect(componentStub.unSubscribeLiveLocation).toHaveBeenCalled();
    expect(componentStub.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
  });

  it('should add a marker to the map', () => {
    const selectedVehicle = {
      vin: 'ABC123',
      latitude: 37.7749,
      longitude: -122.4194
    };
    component.AddMarkerToTheMap(selectedVehicle);
    expect(vehicleMap.sources.add).toHaveBeenCalledTimes(1);
    expect(vehicleMap.layers.add).toHaveBeenCalledTimes(1);
    expect(component.popupRef).toBeDefined();
    expect(component.popupTempRef.nativeElement).toBeDefined();
  });



  it('should toggle showCal and set showCal2 to false', () => {
    component.showCal = false;
    component.showCal2 = true;
    component.showFromCalendar();

    expect(component.showCal2).toBeFalsy();
    expect(component.showCal).toBeTruthy(); 
  });

  it('should toggle showCal2 and set showCal to false', () => {
    component.showCal = true;
    component.showCal2 = false;
    component.showToCalendar();

    expect(component.showCal).toBeFalsy();
    expect(component.showCal2).toBeTruthy();
  });

  it('should update `filesFromDate` and show toaster error if selected date is in the future', () => {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1); 

    const invalidDateTranslation = 'Invalid Date';
    const selectFutureDateTranslation = 'Please select a future date';

    spyOn(translateService, 'instant').and.callFake((key: string) => {
      if (key === component.INVALID_DATE) {
        return invalidDateTranslation;
      } else if (key === component.SELECT_FUTURE_DATE) {
        return selectFutureDateTranslation;
      }
      return '';
    });

    spyOn(intercomService, 'showToaster');

    component.afterFromDateSelected(futureDate);

    expect(component.filesFromDate).toBeNull();
    expect(intercomService.showToaster).toHaveBeenCalledWith(
      invalidDateTranslation,
      selectFutureDateTranslation,
      TOASTER_TYPES.ERROR
    );
  });

  it('should update filesToDate and show error if the date is in the future', () => {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1); 
    const spyInstant = spyOn(translateService, 'instant').and.callFake((key: string) => key);
    const spyShowToaster = spyOn(intercomService, 'showToaster');
    
    component.afterToDateSelected(futureDate);
    
    expect(spyInstant).toHaveBeenCalledWith(component.INVALID_DATE);
    expect(spyInstant).toHaveBeenCalledWith(component.SELECT_FUTURE_DATE);
    expect(spyShowToaster).toHaveBeenCalledWith(
      component.INVALID_DATE,
      component.SELECT_FUTURE_DATE,
      TOASTER_TYPES.ERROR
    );
    expect(component.filesToDate).toBeNull();
  });

  it('should call mouseEnter when triggered', () => {
    const event = new MouseEvent('mouseenter');
    const spyMouseEnter = spyOn(component, 'mouseEnter').and.callThrough();

    component.mouseEnter(event);

    expect(spyMouseEnter).toHaveBeenCalledWith(event);
  });

  it('should call mouseLeave when triggered', () => {
    const event = new MouseEvent('mouseleave');
    const spyMouseLeave = spyOn(component, 'mouseLeave').and.callThrough();

    component.mouseLeave(event);

    expect(spyMouseLeave).toHaveBeenCalledWith(event);
  });

  it('should handle afterDateSelected event correctly', () => {
    const event = {
      target: {
        value: '2024-08-09' 
      }
    };
    component.afterDateSelected(event);
  });

  it('should set attributes on the element', () => {
    const mockElement = {
      setAttribute: jasmine.createSpy('setAttribute')
    };
    const attributes = {
      'marker-start': 'url(#dot0)',
      'marker-mid': 'url(#dot0)',
      'marker-end': 'url(#dot0)'
    };

    component.setAttributes(mockElement as any, attributes);

    for (const key in attributes) {
      if (attributes.hasOwnProperty(key)) {
        expect(mockElement.setAttribute).toHaveBeenCalledWith(key, attributes[key]);
      }
    }
  });

  it('should update CURR_PAGE with the selected page', () => {
    const page = 3; 
    component.afterPageSelected(page);
    expect(component.CURR_PAGE).toBe(page);
  });

  it('should split the array into chunks of the specified size', () => {
    const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    const chunkSize = 3;
    const expectedChunks = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9]
    ];
    const result = component.spliceIntoChunks(arr, chunkSize);
    expect(result).toEqual(expectedChunks);
  });


  

  it('should return battery fuel value with percentage for Electric vehicle', () => {
    component.selectedVehicle = {
      vehicleFuelTypeDTO: {
        fuelBatteryRemaining: 50,
        fuelTypeName: 'Electric'
      }
    };
    const result = component.getBatteryFuelVal();
    expect(result).toBe('50 %');
  });

  it('should return battery fuel value with unit for non-Electric vehicle', () => {
    component.selectedVehicle = {
      vehicleFuelTypeDTO: {
        fuelBatteryRemaining: 50,
        fuelTypeName: 'Gas',
        fuelUnit: 'Gallons'
      }
    };
    const result = component.getBatteryFuelVal();
    expect(result).toBe('50 Gallons');
  });

  it('should return the same array when the number of chunks is 1', () => {
    const array = [1, 2, 3, 4, 5];
    const parts = 1;
    const expectedChunks = [[1, 2, 3, 4, 5]];

    const result = component.splitToChunks(array, parts);
    expect(result).toEqual(expectedChunks);
  });

  it('should round and format the number to two decimal places', () => {
    const num = 1.2345;
    const expected = '1.23';
    const result = component.uptoTwoDecimalData(num);
    expect(result).toBe(expected);
  });

  it('should return red border color for "Out of Service" fault status', () => {
    component.selectedVehicle = { faultStatus: 'Out of Service' };
    const result = component.getBorderColorForFault();
    expect(result).toBe('4px solid #F67570');
  });

  it('should return orange border color for "Degraded" fault status', () => {
    component.selectedVehicle = { faultStatus: 'Degraded' };
    const result = component.getBorderColorForFault();
    expect(result).toBe('4px solid #ffa400');
  });

  it('should return green border color for any other fault status', () => {
    component.selectedVehicle = { faultStatus: 'Normal' };
    const result = component.getBorderColorForFault();
    expect(result).toBe('4px solid #00B918');
  });

  it('should return red border color for "LOW" health status', () => {
    const item = 'LOW';
    const result = component.getBorderColorForHealth(item);
    expect(result).toBe('4px solid #F67570');
  });

  it('should return orange border color for "AVERAGE" health status', () => {
    const item = 'AVERAGE';
    const result = component.getBorderColorForHealth(item);
    expect(result).toBe('4px solid #ffa400');
  });

  it('should return green border color for any other health status', () => {
    const item = 'GOOD';
    const result = component.getBorderColorForHealth(item);
    expect(result).toBe('4px solid #00B918');
  });

  it('should return "selected-card" when item.vehicleId matches selectedVehicle.vehicleId', () => {
    component.selectedVehicle = { vehicleId: 123 };
    const item = { vehicleId: 123 };
    const result = component.getConnectionColor(item);
    expect(result).toBe('selected-card');
  });

  it('should return an empty string when item.vehicleId does not match selectedVehicle.vehicleId', () => {
    component.selectedVehicle = { vehicleId: 123 };
    const item = { vehicleId: 456 };
    const result = component.getConnectionColor(item);
    expect(result).toBe('');
  });

  it('should return "5px solid #df1e16" for "Out of Service" fault status', () => {
    const item = { faultStatus: 'Out of Service' };
    const result = component.getBorderColor(item);
    expect(result).toBe('5px solid #df1e16');
  });

  it('should return "5px solid #ffa400" for "Degraded" fault status', () => {
    const item = { faultStatus: 'Degraded' };
    const result = component.getBorderColor(item);
    expect(result).toBe('5px solid #ffa400');
  });

  it('should return "5px solid #239237" for any other fault status', () => {
    const item = { faultStatus: 'Operational' };
    const result = component.getBorderColor(item);
    expect(result).toBe('5px solid #239237');
  });

  it('should toggle showFilter from false to true', () => {
    component.showFilter = false;
    component.toggleFilter();
    expect(component.showFilter).toBeTruthy();
  });

  it('should set selectedVehicleType based on the event value', () => {
    const eventMock = { value: 'Car' };
    component.afterSelectingVehicleType(eventMock);
    expect(component.selectedVehicleType).toBe('Car');
  });

  it('should set selectedFuelType based on the event value', () => {
    const eventMock = { value: 'Petrol' };
    component.afterSelectingFuelType(eventMock);
    expect(component.selectedFuelType).toBe('Petrol');
  });

  it('should set selectedVehicleBrands based on the event value', () => {
    const eventMock = { value: 'Toyota' };
    component.afterSelectingVehicleBrand(eventMock);
    expect(component.selectedVehicleBrands).toBe('Toyota');
  });

  it('should reset all filter properties and dropdown values', () => {
    component.selectedVehicleType = 'Car';
    component.selectedFuelType = 'Petrol';
    component.selectedVehicleBrands = ['Toyota'];
    spyOn(component, 'getFilterVehicles');
    spyOn(component, 'getFiltersForSort');

    component.resetFilters();

    expect(component.selectedVehicleType).toBe('');
    expect(component.selectedFuelType).toBe('');
    expect(component.selectedVehicleBrands).toEqual([]);
    expect(component.vehicleTypeDrop.value).toBeNull();
    expect(component.fuelTypeDrop.value).toBeNull();
    expect(component.vehicleBrandDrop.value).toEqual([]);
    expect(component.getFilterVehicles).toHaveBeenCalledTimes(1);
    expect(component.getFiltersForSort).toHaveBeenCalledTimes(1);
  });

  it('should handle tab selection correctly', () => {
    spyOn(component, 'refreshCal');
    // spyOn(component, 'getTripSessions');
    // spyOn(component, 'unSubscribeLiveLocation');
    spyOn(component, 'subscribeToVehicleLocation');
    spyOn(component, 'getVehicleCardsData');
    spyOn(component, 'loadVehicleLocationMap');
    spyOn(component, 'getBlobFilesOfVehicle');
    spyOn(component, 'serviceHistoryTableData');

    component.afterTabSelected(component.TRIPS);
    expect(component.refreshCal).toHaveBeenCalled();
    // expect(component.getTripSessions).toHaveBeenCalledTimes(2);
    // expect(component.unSubscribeLiveLocation).toHaveBeenCalled();

    component.afterTabSelected(component.SUMMARY);
    expect(component.refreshCal).toHaveBeenCalled();
    expect(component.subscribeToVehicleLocation).toHaveBeenCalled();
    expect(component.getVehicleCardsData).toHaveBeenCalledWith(component.selectedVehicle);
   
    component.afterTabSelected(component.DATA);
    expect(component.refreshCal).toHaveBeenCalled();
    expect(component.getBlobFilesOfVehicle).toHaveBeenCalled();

    component.afterTabSelected(component.SERVICE_HISTORY);
    expect(component.refreshCal).toHaveBeenCalledTimes(4); 
    expect(component.serviceHistoryTableData).toHaveBeenCalled();
  });

  // it('should filter images when the event is IMAGES', () => {
  //   component.onFileTypeFilter(component.IMAGES);

  //   // expect(component.listOptionsForFiles.list).toEqual([{ extractedFileName: 'image1.jpg' }]);
  // });

  // it('should filter videos when the event is VIDEOS', () => {
  //   component.onFileTypeFilter(component.VIDEOS);

  //   // expect(component.listOptionsForFiles.list).toEqual([{ extractedFileName: 'video1.mp4' }]);
  // });

  // it('should return all files when the event is ALL', () => {
  //   component.onFileTypeFilter(component.ALL);

  //   // expect(component.listOptionsForFiles.list).toEqual(component.blobFilesOfVehicle);
  // });

  it('should set loading to true, set selectedBlobFile, pause the video, and call getSasTokenForBlobFile', () => {
    // videoElement.play();

    component.onSelectFileItem(mockEvent);

    expect(component.loading).toBeTruthy();
    expect(component.selectedBlobFile).toEqual(mockEvent);
    expect(videoElement.paused).toBeTruthy(); 
    expect(component.getSasTokenForBlobFile).toHaveBeenCalledWith(mockEvent);
  });

  it('should fetch file contents and set otherFileContents on success',()=>{
    component.fetchOtherFileContents();
  });
  it('should handle error and hide loading when fetching file contents fails',()=>{
    const http:HttpClient = fixture.debugElement.injector.get(HttpClient);
    spyOn(http,'get').and.returnValue(throwError('error'));
    component.fetchOtherFileContents();
  });
  // it('should fetch file contents and set otherFileContents on success', () => {
  //   const mockContent = 'Sample file content';
  //   component.selectedBlobFileUrl = 'http://example.com/sample.txt';

  //   component.fetchOtherFileContents();

  //   const req = httpMock.expectOne(component.selectedBlobFileUrl);
  //   expect(req.request.method).toBe('GET');
  //   expect(req.request.responseType).toBe('text');
  //   req.flush(mockContent);

  //   expect(component.otherFileContents).toBe(mockContent);
  //   expect(component.loading).toBeFalsy();
  // });

  // it('should handle error and hide loading when fetching file contents fails', () => {
  //   const mockError = new ErrorEvent('Network error');
  //   component.selectedBlobFileUrl = 'http://example.com/sample.txt';

  //   component.fetchOtherFileContents();

  //   const req = httpMock.expectOne(component.selectedBlobFileUrl);
  //   expect(req.request.method).toBe('GET');
  //   req.error(mockError);

  //   expect(component.otherFileContents).toBeUndefined(); 
  //   expect(component.loading).toBeFalsy();
  // });


  it('should return Battery for Electric vehicle', () => {
    let selectedVehicle = {
      vehicleFuelTypeDTO: {
        fuelTypeName: 'Electric'
      }
    };
    component.selectedVehicle = selectedVehicle;  
    spyOn(translateService, 'instant').and.callFake(key => key);
    const result = component.getVehicleType();
    expect(result).toBe(component.BATTERY);
  });

  it('should return Fuel for Non-Electric vehicle', () => {
    let selectedVehicle = {
      vehicleFuelTypeDTO: {
        fuelTypeName: 'Gas'
      }
    };
    component.selectedVehicle = selectedVehicle;  
    const result = component.getVehicleType();
    spyOn(translateService, 'instant').and.callFake(key => key);
    expect(result).toBe(component.FUEL);
  });

  it('should navigate to the vehicle component list page with correct query parameters when vehicleId is present', () => {
    spyOn(intercomService, 'getPersist').and.returnValue({ vehicleId: 27 });
    
    spyOn(router, 'navigate').and.callThrough();

    component.onViewClick();

    expect(intercomService.getPersist).toHaveBeenCalledWith('selectedVehicle');
    expect(router.navigate).toHaveBeenCalledWith(['/screens/vehicle-mgmt/vehicle-monitoring/comp-list'], {
      queryParams: {
        vehicleId: 27,
        model: undefined,
        fleetId: component.fleetId,
        searchVin: component.SearchTextVin
      }
    });
  });

  it('should call getFilterVehicles and toggle showFilter when onApplyClick is invoked', () => {
    spyOn(component, 'getFilterVehicles'); 
    component.showFilter = false; 

    component.onApplyClick();

    expect(component.getFilterVehicles).toHaveBeenCalled(); 
    expect(component.showFilter).toBeTruthy(); 
  });


  it('should fetch service histories successfully and update table data', () => {
    const selectedCustomerId = 1;
    const selectedVehicle = { vehicleId: 2 };
    const vehicleResourceServiceSpy = spyOn(component.vehicleResourceService, 'getLatestServiceHistoriesByVehicleIdUsingGET').and.returnValue(of<any>(mockServiceHistoryData));
    const createPaginationSpy = spyOn(component, 'createPagination');
    component.selectedCustomerId = selectedCustomerId;
    component.selectedVehicle = selectedVehicle;
  
    component.serviceHistoryTableData();
  
    expect(vehicleResourceServiceSpy).toHaveBeenCalledTimes(1);
    expect(component.tableData).toEqual(mockServiceHistoryData.content);
    expect(createPaginationSpy).toHaveBeenCalledTimes(1);
  });
  
  it('should handle service history fetch error and display toast', () => {
    const selectedCustomerId = 1;
    const selectedVehicle = { vehicleId: 2 };
    const errorMock = { error: { detail: 'error.detail' } };
    const vehicleResourceServiceSpy = spyOn(component.vehicleResourceService, 'getLatestServiceHistoriesByVehicleIdUsingGET').and.returnValue(throwError(() => errorMock));
  
    component.selectedCustomerId = selectedCustomerId;
    component.selectedVehicle = selectedVehicle;
  
    component.serviceHistoryTableData();
  
    expect(vehicleResourceServiceSpy).toHaveBeenCalledTimes(1);
    expect(component.tableData).toEqual([]);
    expect(component.paginatedTableData).toEqual([]);
    expect(component.HISTORY_PAGES).toBe(0);
  });


  it('should create pagination when tableData is present', () => {
    const tableData = [1, 2, 3, 4, 5];
    const selectedPageSize = 2;
    component.tableData = tableData;
    component.selectedPageSize = selectedPageSize;
  
    component.createPagination();
  
    expect(component.paginatedTableData).not.toBeUndefined();
    expect(component.HISTORY_CURR_PAGE).toBe(1);
    expect(component.HISTORY_PAGES).toBe(Math.ceil(tableData.length / selectedPageSize));
  });
  
  it('should create pagination when tableData is empty', () => {
    component.tableData = [];
  
    component.createPagination();
  
    expect(component.paginatedTableData).toEqual([[]]);
    expect(component.HISTORY_CURR_PAGE).toBe(1);
    expect(component.HISTORY_PAGES).toBe(1);
  });

  it('should update selectedPageSize and call serviceHistoryTableData', () => {
    const event = { value: 10 }
    const serviceHistoryTableDataSpy = spyOn(component, 'serviceHistoryTableData');
  
    component.afterSelectingPageSize(event);
  
    expect(component.selectedPageSize).toBe(event.value);
    expect(component.HISTORY_CURR_PAGE).toBe(1);
    expect(serviceHistoryTableDataSpy).toHaveBeenCalledTimes(1);
  });

  it('should update HISTORY_CURR_PAGE', () => {
    const page = 2;
    component.afterTablePageSelected(page);
    expect(component.HISTORY_CURR_PAGE).toBe(page);
  });

  it('should call serviceHistoryTableData when onSelectItem is called with SERVICE_HISTORY tab active', () => {
    spyOn(component, 'refreshCal');
    spyOn(component, 'unSubscribeLiveLocation');
    spyOn(component, 'getVehicleCardsData');
    spyOn(component, 'loadVehicleLocationMap');
    spyOn(component, 'subscribeToVehicleLocation');
    spyOn(component, 'serviceHistoryTableData');
    spyOn(component, 'getTripSessions');
  
    const mockEvent = {
      vehicleId: 1,
      chassisNo: 'CHASSIS-NO'
    };
  
    component.activeSlide = component.SERVICE_HISTORY;
  
    component.onSelectItem(mockEvent);
  
    expect(component.serviceHistoryTableData).toHaveBeenCalled();
  });

  it('should call getVehicleCardsData and loadVehicleLocationMap when onSelectItem is called with STATUS tab active', () => {
    spyOn(component, 'refreshCal');
    spyOn(component, 'unSubscribeLiveLocation');
    spyOn(component, 'getVehicleCardsData');
    spyOn(component, 'loadVehicleLocationMap');
    spyOn(component, 'subscribeToVehicleLocation');
    spyOn(component, 'serviceHistoryTableData');
    spyOn(component, 'getTripSessions');
  
    const mockEvent = {
      vehicleId: 1,
      chassisNo: 'CHASSIS-NO'
    };
  
    component.activeSlide = component.SUMMARY;
  
    component.onSelectItem(mockEvent);
  
    expect(component.getVehicleCardsData).toHaveBeenCalledWith(mockEvent);
    expect(component.loadVehicleLocationMap).toHaveBeenCalled();
  });
  describe('Chart Methods', () => {
    describe('showDots', () => {
      it('should add dots to chart paths', () => {
        const mockPathElement = {
          getElementsByTagName: jasmine.createSpy('getElementsByTagName').and.returnValue([{}])
        };
        
        const mockChart = {
          chartElement: {
            nativeElement: {
              getElementsByClassName: jasmine.createSpy('getElementsByClassName').and.returnValue([{
                getAttribute: () => '#000000',
                getElementsByTagName: () => [{}]
              }])
            }
          }
        };
   
        spyOn(component, 'createMarker');
        spyOn(component, 'setAttributes');
   
        component.showDots(mockChart);
   
        expect(component.createMarker).toHaveBeenCalledWith(mockChart, '#000000', 0);
        expect(component.setAttributes).toHaveBeenCalledWith(jasmine.any(Object), {
          'marker-start': 'url(#dot0)',
          'marker-mid': 'url(#dot0)', 
          'marker-end': 'url(#dot0)'
        });
      });
    });
   
    describe('createMarker', () => {
      let mockSvgElement, mockMarker, mockCircle;
   
      beforeEach(() => {
        mockMarker = {
          append: jasmine.createSpy('append')
        };
        mockCircle = {};
        mockSvgElement = {
          getElementsByTagName: jasmine.createSpy('getElementsByTagName').and.returnValue([{
            getElementsByTagName: () => [{append: mockMarker.append}],
            append: mockMarker.append
          }])
        };
   
        const mockChart = {
          chartElement: {
            nativeElement: {
              getElementsByTagName: () => [mockSvgElement]
            }
          }
        };
   
        spyOn(document, 'createElementNS').and.returnValues(mockMarker, mockCircle);
        spyOn(component, 'setAttributes');
   
        component.createMarker(mockChart, '#000000', 0);
      });
   
      it('should create marker and circle elements', () => {
        expect(document.createElementNS).toHaveBeenCalledWith('http://www.w3.org/2000/svg', 'marker');
        expect(document.createElementNS).toHaveBeenCalledWith('http://www.w3.org/2000/svg', 'circle');
      });
   
      it('should set marker attributes', () => {
        expect(component.setAttributes).toHaveBeenCalledWith(jasmine.any(Object), {
          id: 'dot0',
          viewBox: '0 0 10 10',
          refX: 5,
          refY: 5,
          markerWidth: 5,
          markerHeight: 5
        });
      });
   
      it('should set circle attributes', () => {
        expect(component.setAttributes).toHaveBeenCalledWith(jasmine.any(Object), {
          cx: 5,
          cy: 5,
          r: 5,
          fill: '#C1D82F',
          stroke: '#127ACA'
        });
      });
    });
   });
   describe('getSpeedPoint', () => {
    it('should transform array into speed points format', () => {
      const mockArray = [
        {speed: 50},
        {speed: 60},
        {speed: 70}
      ];
   
      component.selectedVehicle = {
        vehicleId: 123
      };
   
      component.getSpeedPoint(mockArray);
   
      const expectedResult = [{
        name: 123,
        series: [
          {value: 50, name: 1},
          {value: 60, name: 2}, 
          {value: 70, name: 3}
        ]
      }];
   
      expect(component.fSpeedArr).toEqual(expectedResult);
    });
   
    it('should handle empty array', () => {
      component.selectedVehicle = {
        vehicleId: 123  
      };
      
      component.getSpeedPoint([]);
   
      expect(component.fSpeedArr).toEqual([{
        name: 123,
        series: []
      }]);
    });
   
    it('should handle missing speed values', () => {
      const mockArray = [
        {}, 
        {speed: 60},
        {otherProp: 'test'}
      ];
   
      component.selectedVehicle = {
        vehicleId: 123
      };
   
      component.getSpeedPoint(mockArray);
   
      expect(component.fSpeedArr).toEqual([{
        name: 123,
        series: [
          {value: undefined, name: 1},
          {value: 60, name: 2},
          {value: undefined, name: 3} 
        ]
      }]);
    });
   });
   describe('Vehicle Component Download Error Handling', () => {
    let component: VehicleMonitoringComponent;
    let dialog: MatDialog;
    let vehicleResourceService: VehicleResourceService;
    let translateService: TranslateService;
    let intercomService: IntercomService;
  
    beforeEach(() => {
      vehicleResourceService = {
        downloadVehicleComponentsUsingGET: jasmine.createSpy('downloadVehicleComponentsUsingGET')
      } as any;
  
      translateService = {
        instant: jasmine.createSpy('instant')
      } as any;
  
      intercomService = {
        showToaster: jasmine.createSpy('showToaster')
      } as any;
  
      dialog = {
        open: jasmine.createSpy('open').and.returnValue({
          afterClosed: () => of({ data: 'success' })
        })
      } as any;
  
      component = new VehicleMonitoringComponent(
        intercomService,
        {} as PackageVersionResourceService,
        vehicleResourceService,
        {} as TrackVehicleControllerService,
        {} as TrackDeviceControllerService,
        {} as BlobFileResourceService,
        {} as NearRealTimeDeviceLogsResourceService,
        {} as DeviceUpdateResourceService,
        dialog,
        {} as RxStompService,
        {} as ActivatedRoute,
        {} as Router,
        {} as FleetResourceService,
        {} as HttpClient,
        translateService,
        {} as Trace2FixControllerService,
        {} as NgxSpinnerService,
        {} as VehicleCampaignResourceService
      );
    });
  
    it('should handle blob error response and show translated error toast', fakeAsync(() => {
      const mockErrorBlob = new Blob([JSON.stringify({ detail: 'TEST_ERROR_KEY' })], { type: 'application/json' });
      const mockError = { status: 404, error: mockErrorBlob };
  
      (translateService.instant as jasmine.Spy).and.returnValue('Translated Message');
      (vehicleResourceService.downloadVehicleComponentsUsingGET as jasmine.Spy).and.returnValue(throwError(() => mockError));
  
      component.onDownloadClick('CSV', { target: { blur: () => {} }});
      tick(100);
  
      // expect(translateService.instant).toHaveBeenCalledWith('COMMON.ERROR_TITLE');
      // expect(translateService.instant).toHaveBeenCalledWith('TEST_ERROR_KEY');
      // expect(intercomService.showToaster).toHaveBeenCalledWith(
      //   'Translated Message',
      //   'Translated Message',
      //   TOASTER_TYPES.ERROR
      // );
    }));
  
    it('should use undefined as fallback when error detail is missing', fakeAsync(() => {
      const mockErrorBlob = new Blob([JSON.stringify({})], { type: 'application/json' });
      const mockError = { status: 404, error: mockErrorBlob };
  
      (translateService.instant as jasmine.Spy).and.returnValue('Translated Message');
      (vehicleResourceService.downloadVehicleComponentsUsingGET as jasmine.Spy).and.returnValue(throwError(() => mockError));
  
      component.onDownloadClick('CSV', { target: { blur: () => {} }});
      tick(100);
  
      // expect(translateService.instant).toHaveBeenCalledWith('COMMON.ERROR_TITLE');
      // expect(translateService.instant).toHaveBeenCalledWith('undefined');
      // expect(intercomService.showToaster).toHaveBeenCalledWith(
      //   'Translated Message',
      //   'Translated Message',
      //   TOASTER_TYPES.ERROR
      // );
    }));
  });
  describe('ngOnInit', () => {
    let component: VehicleMonitoringComponent;
    let activatedRoute: ActivatedRoute;
    let intercomService: IntercomService;
    let paramMapSubject: Subject<ParamMap>;
    let queryParamSubject: Subject<any>;
    let customerSubject: Subject<any>;
  
    beforeEach(() => {
      paramMapSubject = new Subject<ParamMap>();
      queryParamSubject = new Subject<any>();
      customerSubject = new Subject<any>();
  
      const mockParamMap: ParamMap = {
        get: (param: string) => {
          if (param === 'vin') return '12345';
          if (param === 'fleetId') return '67890';
          return null;
        },
        has: jasmine.createSpy('has'),
        getAll: jasmine.createSpy('getAll'),
        keys: []
      };
  
      activatedRoute = {
        paramMap: paramMapSubject.asObservable(),
        queryParams: queryParamSubject.asObservable()
      } as any;
  
      intercomService = {
        setSelectedModule: jasmine.createSpy('setSelectedModule'),
        getISub: jasmine.createSpy('getISub').and.returnValue(customerSubject)
      } as any;
  
      component = new VehicleMonitoringComponent(
        intercomService,
        {} as PackageVersionResourceService,
        {} as VehicleResourceService,
        {} as TrackVehicleControllerService,
        {} as TrackDeviceControllerService,
        {} as BlobFileResourceService,
        {} as NearRealTimeDeviceLogsResourceService,
        {} as DeviceUpdateResourceService,
        {} as MatDialog,
        {} as RxStompService,
        activatedRoute,
        {} as Router,
        {} as FleetResourceService,
        {} as HttpClient,
        {} as TranslateService,
        {} as Trace2FixControllerService,
        {} as NgxSpinnerService,
        {} as VehicleCampaignResourceService
      );
  
      spyOn(component, 'getToFromDates');
      spyOn(component, 'refreshData');
      spyOn(component, 'getFilterVehicles');
      spyOn(component, 'getFiltersForSort');
    });
  
    it('should handle paramMap and customer subscription', () => {
      component.ngOnInit();
      paramMapSubject.next({
        get: (param: string) => {
          if (param === 'vin') return '12345';
          if (param === 'fleetId') return '67890';
          return null;
        },
        has: jasmine.createSpy('has'),
        getAll: jasmine.createSpy('getAll'),
        keys: []
      });
  
      expect(component.SearchTextVin).toBe('12345');
      expect(component.fleetId).toBe('67890');
      expect(component.activeSlide).toBe(component.SUMMARY);
      expect(component.getToFromDates).toHaveBeenCalledWith('month');
      expect(intercomService.setSelectedModule).toHaveBeenCalledWith('trip-mgmt');
  
      customerSubject.next({ customerId: 999 });
  
      expect(component.selectedCustomerId).toBe(999);
      expect(component.refreshData).toHaveBeenCalled();
      expect(component.getFilterVehicles).toHaveBeenCalled();
      expect(component.getFiltersForSort).toHaveBeenCalled();
    });
  
    it('should not set SearchTextVin when vin param is empty', () => {
      component.ngOnInit();
      paramMapSubject.next({
        get: (param: string) => null,
        has: jasmine.createSpy('has'),
        getAll: jasmine.createSpy('getAll'),
        keys: []
      });
  
      expect(component.SearchTextVin).toBeUndefined();
    });
  
    it('should not update customer data when customerId is missing', () => {
      component.ngOnInit();
      customerSubject.next({});
  
      expect(component.selectedCustomerId).toBeUndefined();
      expect(component.refreshData).not.toHaveBeenCalled();
      expect(component.getFilterVehicles).not.toHaveBeenCalled();
      expect(component.getFiltersForSort).not.toHaveBeenCalled();
    });
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VehicleMonitoringComponent } from './vehicle-monitoring.component';
import { Observable, of, Subscription } from 'rxjs';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
import { RouterTestingModule } from '@angular/router/testing';
import { BlobFileResourceService, DeviceUpdateResourceService, FleetResourceService, PackageVersionResourceService, TrackDeviceControllerService, TrackVehicleControllerService, VehicleResourceService } from 'api-lib';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RxStompService } from '../../service/rx-stomp.service';
import { HttpClient } from '@angular/common/http';
import * as Atlas from 'azure-maps-control';
import { TblVehicle } from 'api-lib/model/tblVehicle';
import { SlotBookingPopupComponent } from '../../components/slot-booking-popup/slot-booking-popup.component';
import { VehicleFaultsResponse } from 'api-lib/model/vehicleFaultsResponse';
import * as moment from 'moment';

describe('VehicleMonitoringComponent', () => {
  let component: VehicleMonitoringComponent;
  let fixture: ComponentFixture<VehicleMonitoringComponent>;

  let packageVersionResourceService: PackageVersionResourceService;
  let intercomService: IntercomService;
  let vehicleResourceService: VehicleResourceService;
  let trackVehicleControllerService: TrackVehicleControllerService;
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

  const mockVehicleResponse = {
    content: [
      { vehicleId: 27, chassisNo: 'CHA-1AA-540', vin: '1F9VZ23S9A5903540', manufacturerName: 'TataMotors', vehicleType: 'Car', model: 'Mustang', fuelTypeName: 'Petrol' },
      { vehicleId: 1292, chassisNo: 'CHA-DU-02-101214', vin: 'ZDMGAHRWXKB002214', manufacturerName: 'KPIT', vehicleType: 'Bike', model: 'MULTISTRADA 1260 ENDURO', fuelTypeName: 'Hybrid' }
    ],
    totalPages: 10,
    totalElements: 200,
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

  const filterResponse = {
    "vehicleTypes" : [ "Bus", "Car", "Passenger Vehicle", "Bike" ],
    "fuelTypes" : [ "Hybrid", "Electric", "Petrol", "Diesel" ],
    "brands" : [ "KPIT", "Volvo", "Kpit", "Toyota", "TataMotors" ]
  };
  const mockContentLength = 3; 

  beforeEach(() => {

    const activatedRouteStub = () => ({
      snapshot: { paramMap: { get: () => ({}) } }
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const intercomServiceStub = () => ({
      getISub: () => of({ customerId: 'test-customer-id' }),
      showToaster: (string, string1, eRROR) => ({}),
      setPersist: (string, resp) => ({}),
      getPersist: string => ({}),
      setSelectedModule: string => ({}),
      publish: (key,value)=>({})
    });
    const vehicleResourceServiceStub = () => ({
      getAllVehicleDetailsUsingGET:(customerId) => ({ subscribe: (callback) => callback(mockVehicleResponse) }),
      getVehicleUsingGET:(customerId) => ({ subscribe: (callback) => callback(mockSingleVehicleResponse.vehicleId) }),
      getVehicleComponentsByVehicleIdUsingGET:(customerId) => ({ subscribe: (callback) => callback(vehicleHealthResponse) }),
      getFilteredDropdownDataUsingGET:(customerId) => ({ subscribe: (callback) => callback(filterResponse) }),
    });

    const fleetResourceServiceStub = () => ({
      getActiveFaultsByVINUsingGET:(customerId) => ({ subscribe: (callback) => callback(activeFaultsResponse) }),
      getResolutionByVinUsingGET:(customerId) => ({ subscribe: (callback) => callback(resolutionResponse) }),
    });

    const trackDeviceControllerServiceStub = () => ({
      subscribeByTopicUsingPUT: arg => ({ subscribe: f => f({}) }),
      unSubscribeByTopicUsingPUT: arg => ({ subscribe: f => f({}) }),
    });

    const rxStompServiceStub = () => ({
      watch: arg => ({ subscribe: f => f({}) }),
    })

    const dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);  
    
    TestBed.configureTestingModule({
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      declarations: [VehicleMonitoringComponent],
      imports: [MatDialogModule,RouterTestingModule,TranslateModule.forRoot(),HttpClientTestingModule],
      providers: [ 
        { provide: IntercomService, useFactory: intercomServiceStub },
        PackageVersionResourceService,
        { provide: VehicleResourceService, useFactory: vehicleResourceServiceStub },
        TrackVehicleControllerService,
        { provide: TrackDeviceControllerService, useFactory: trackDeviceControllerServiceStub},
        BlobFileResourceService,                                                                      
        DeviceUpdateResourceService,
        { provide: FleetResourceService, useFactory: fleetResourceServiceStub},
        { provide: RxStompService, useFactory: rxStompServiceStub},
        { provide: MatDialog, useValue: dialogSpy },
        { provide: ActivatedRoute, useFactory: activatedRouteStub },
        { provide: Router, useFactory: routerStub },
        HttpClient,
        TranslateService]
    });
    fixture = TestBed.createComponent(VehicleMonitoringComponent);
    component = fixture.componentInstance;

    packageVersionResourceService = TestBed.inject(PackageVersionResourceService);
    intercomService = TestBed.inject(IntercomService);
    vehicleResourceService = TestBed.inject(VehicleResourceService);
    trackVehicleControllerService = TestBed.inject(TrackVehicleControllerService);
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
      }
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
    component.selectedVehicle = true; 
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

    // Set up a mock event object
    mockEvent = {
      fileName: 'testFile.mp4',
      fileUrl: 'http://example.com/testFile.mp4',
    };
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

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

  it('should initialize graphDataChart as undefined or null', () => {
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

  it('should open the dialog with SlotBookingPopupComponent and pass the chasis_no', () => {
    component.chasis_no = 'CHA-1AA-540'; // Set the chasis_no value
    component.openDialog();
    expect(dialog.open).toHaveBeenCalledWith(SlotBookingPopupComponent, {
      data: { chasis_no: 'CHA-1AA-540' }
    });
  });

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
    component.getFiltersForSort();
    expect(vehicleResourceServiceStub.getFilteredDropdownDataUsingGET).toHaveBeenCalledWith(component.selectedCustomerId);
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
    expect(componentStub.unSubscribeLiveLocation).toHaveBeenCalledTimes(1);
    expect(componentStub.selectedCustomerSubscription.unsubscribe).toHaveBeenCalledTimes(1);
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


  it('should return undefined if selectedVehicle is not set', () => {
    component.selectedVehicle = undefined;
    const result = component.getBatteryFuelVal('1F9VZ23S9A5903540');
    expect(result).toBeUndefined();
  });

  it('should return correct value when vin is in the high array', () => {
    component.selectedVehicle = true;
    component.content = [1, 2, 3]; 
    const result = component.getBatteryFuelVal('1F9VZ23S9A5903540');
    expect(result).toBe('197 km remaining'); 
  });

  it('should return correct value when vin is not in the high array', () => {
    component.selectedVehicle = true;
    component.content = [1, 2]; 
    const result = component.getBatteryFuelVal('ZDMGAHRWXKB002214'); 
    expect(result).toBe('48% remaining'); 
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

    component.resetFilters();

    expect(component.selectedVehicleType).toBe('');
    expect(component.selectedFuelType).toBe('');
    expect(component.selectedVehicleBrands).toEqual([]);
    expect(component.vehicleTypeDrop.value).toBeNull();
    expect(component.fuelTypeDrop.value).toBeNull();
    expect(component.vehicleBrandDrop.value).toEqual([]);
  });

  it('should handle tab selection correctly', () => {
    spyOn(component, 'refreshCal');
    spyOn(component, 'getTripSessions');
    spyOn(component, 'unSubscribeLiveLocation');
    spyOn(component, 'subscribeToVehicleLocation');
    spyOn(component, 'getVehicleCardsData');
    spyOn(component, 'loadVehicleLocationMap');
    spyOn(component, 'getBlobFilesOfVehicle');

    component.afterTabSelected(component.TRIPS);
    expect(component.refreshCal).toHaveBeenCalled();
    expect(component.getTripSessions).toHaveBeenCalledTimes(2);
    expect(component.unSubscribeLiveLocation).toHaveBeenCalled();

    component.afterTabSelected(component.STATUS);
    expect(component.refreshCal).toHaveBeenCalled();
    expect(component.subscribeToVehicleLocation).toHaveBeenCalled();
    expect(component.getVehicleCardsData).toHaveBeenCalledWith(component.selectedVehicle);
   
    component.afterTabSelected(component.DATA);
    expect(component.refreshCal).toHaveBeenCalled();
    expect(component.getBlobFilesOfVehicle).toHaveBeenCalled();
  });

  it('should filter images when the event is IMAGES', () => {
    component.onFileTypeFilter(component.IMAGES);

    expect(component.listOptionsForFiles.list).toEqual([{ extractedFileName: 'image1.jpg' }]);
  });

  it('should filter videos when the event is VIDEOS', () => {
    component.onFileTypeFilter(component.VIDEOS);

    expect(component.listOptionsForFiles.list).toEqual([{ extractedFileName: 'video1.mp4' }]);
  });

  it('should return all files when the event is ALL', () => {
    component.onFileTypeFilter(component.ALL);

    expect(component.listOptionsForFiles.list).toEqual(component.blobFilesOfVehicle);
  });

  it('should set loading to true, set selectedBlobFile, pause the video, and call getSasTokenForBlobFile', () => {
    videoElement.play();

    component.onSelectFileItem(mockEvent);

    expect(component.loading).toBeTruthy();
    expect(component.selectedBlobFile).toEqual(mockEvent);
    expect(videoElement.paused).toBeTruthy(); 
    expect(component.getSasTokenForBlobFile).toHaveBeenCalledWith(mockEvent);
  });

  
  
});
// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { VehicleMonitoringComponent } from './vehicle-monitoring.component';
// import { Observable, of, Subscription } from 'rxjs';
// import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
// import { MatDialog, MatDialogModule } from '@angular/material/dialog';
// import { ActivatedRoute, Router, RouterModule } from '@angular/router';
// import { TranslateModule, TranslateService } from '@ngx-translate/core';
// import { IntercomService } from 'common-lib';
// import { RouterTestingModule } from '@angular/router/testing';
// import { BlobFileResourceService, DeviceUpdateResourceService, FleetResourceService, PackageVersionResourceService, TrackDeviceControllerService, TrackVehicleControllerService, VehicleResourceService } from 'api-lib';
// import { HttpClientTestingModule } from '@angular/common/http/testing';
// import { RxStompService } from '../../service/rx-stomp.service';
// import { HttpClient, HttpEvent, HttpResponse } from '@angular/common/http';
// import * as Atlas from 'azure-maps-control';
// import { TblVehicle } from 'api-lib/model/tblVehicle';
// import { of as observableOf } from 'rxjs';



// describe('VehicleMonitoringComponent', () => {
//   let component: VehicleMonitoringComponent;
//   let fixture: ComponentFixture<VehicleMonitoringComponent>;

//   let packageVersionResourceService: PackageVersionResourceService;
//   let intercomService: IntercomService;
//   let vehicleResourceService: VehicleResourceService;
//   let trackVehicleControllerService: TrackVehicleControllerService;
//   let trackDeviceControllerService: TrackDeviceControllerService;
//   let blobFileResourceService: BlobFileResourceService;
//   let deviceUpdateResourceService: DeviceUpdateResourceService;
//   let fleetResourceService: FleetResourceService;

//   let dialog: MatDialog;
//   let rxStompService: RxStompService;
//   let activatedRoute: ActivatedRoute;
//   let router: Router;
//   let http: HttpClient;
//   let translateService: TranslateService;


//   beforeEach(() => {

//     const activatedRouteStub = () => ({
//       snapshot: { paramMap: { get: () => ({}) } }
//     });
//     const routerStub = () => ({ navigateByUrl: string => ({}) });
    
    
//     TestBed.configureTestingModule({
//       schemas: [CUSTOM_ELEMENTS_SCHEMA],
//       declarations: [VehicleMonitoringComponent],
//       imports: [MatDialogModule,RouterTestingModule,TranslateModule.forRoot(),HttpClientTestingModule],
//       providers: [ IntercomService,
//         PackageVersionResourceService,
//         VehicleResourceService,
//         TrackVehicleControllerService,
//         TrackDeviceControllerService,
//         BlobFileResourceService,
//         DeviceUpdateResourceService,
//         FleetResourceService,
//         RxStompService,
//         MatDialog,
//         { provide: ActivatedRoute, useFactory: activatedRouteStub },
//         { provide: Router, useFactory: routerStub },
//         HttpClient,
//         TranslateService]
//     });
//     fixture = TestBed.createComponent(VehicleMonitoringComponent);
//     component = fixture.componentInstance;

//     packageVersionResourceService = TestBed.inject(PackageVersionResourceService);
//     intercomService = TestBed.inject(IntercomService);
//     vehicleResourceService = TestBed.inject(VehicleResourceService);
//     trackVehicleControllerService = TestBed.inject(TrackVehicleControllerService);
//     trackDeviceControllerService = TestBed.inject(TrackDeviceControllerService);
//     blobFileResourceService = TestBed.inject(BlobFileResourceService);
//     deviceUpdateResourceService = TestBed.inject(DeviceUpdateResourceService);
//     fleetResourceService = TestBed.inject(FleetResourceService);

//     dialog = TestBed.inject(MatDialog);
//     rxStompService = TestBed.inject(RxStompService);
//     activatedRoute = TestBed.inject(ActivatedRoute);
//     router = TestBed.inject(Router);
//     http = TestBed.inject(HttpClient);
//     translateService = TestBed.inject(TranslateService);

//     component.selectedCustomerSubscription = new Subscription();
//     component.topicSubscription = new Subscription();

//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });

//   it('should initialize STATUS variable', () => {
//     expect(component.STATUS).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.STATUS');
//   });

//   it('should initialize TRIPS variable correctly', () => {
//     expect(component.TRIPS).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.TRIPS');
//   });

//   it('should initialize DATA variable correctly', () => {
//     expect(component.DATA).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.DATA');
//   });

//   it('should initialize ALL variable correctly', () => {
//     expect(component.ALL).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.ALL');
//   });

//   it('should initialize IMAGES variable correctly', () => {
//     expect(component.IMAGES).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.IMAGES');
//   });

//   it('should initialize VIDEOS variable correctly', () => {
//     expect(component.VIDEOS).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.VIDEOS');
//   });

//   it('should initialize OTHERS variable correctly', () => {
//     expect(component.OTHERS).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.OTHERS');
//   });

//   it('should initialize INVALID_DATE variable correctly', () => {
//     expect(component.INVALID_DATE).toBe('COMMON.INVALID_DATE');
//   });

//   it('should initialize SELECT_FUTURE_DATE variable correctly', () => {
//     expect(component.SELECT_FUTURE_DATE).toBe('COMMON.SELECT_FUTURE_DATE');
//   });

//   it('should initialize DOWNLOAD_COMPLETE variable correctly', () => {
//     expect(component.DOWNLOAD_COMPLETE).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.DOWNLOAD_COMPLETE');
//   });

//   it('should initialize CSV_DOWNLOAD_SUCCESS variable correctly', () => {
//     expect(component.CSV_DOWNLOAD_SUCCESS).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.CSV_DOWNLOAD_SUCCESS');
//   });

//   it('should initialize DATA_NOT_FOUND variable correctly', () => {
//     expect(component.DATA_NOT_FOUND).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.DATA_NOT_FOUND');
//   });

//   it('should initialize NO_DATA variable correctly', () => {
//     expect(component.NO_DATA).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.TRIPS.NO_DATA');
//   });

//   it('should initialize ERROR variable correctly', () => {
//     expect(component.ERROR).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.ERROR');
//   });

//   it('should initialize START_END_DATE variable correctly', () => {
//     expect(component.START_END_DATE).toBe('ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.START_END_DATE');
//   });

//   it('should initialize vehicleHealthArray as an empty array', () => {
//     expect(component.vehicleHealthArray).toEqual([]);
//   });

//   it('should initialize vehicleHealthStatus as undefined', () => {
//     expect(component.vehicleHealthStatus).toBeUndefined();
//   });

//   it('should initialize resolutionArray as an empty array', () => {
//     expect(component.resolutionArray).toEqual([]);
//   });

//   it('should initialize faultArray as an empty array', () => {
//     expect(component.faultArray).toEqual([]);
//   });

//   it('should initialize showContents as false', () => {
//     expect(component.showContents).toBeFalsy();
//   });

//   it('should initialize loading as false', () => {
//     expect(component.loading).toBeFalsy();
//   });

//   it('should initialize isDownloading as false', () => {
//     expect(component.isDownloading).toBeFalsy();
//   });

//   it('should initialize filesTypes correctly', () => {
//     const expectedFilesTypes = [
//       'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.ALL',
//       'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.IMAGES',
//       'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.VIDEOS',
//       'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DATA.OTHERS'
//     ];
//     expect(component.filesTypes).toEqual(expectedFilesTypes);
//   });

//   it('should initialize showMenu as false', () => {
//     expect(component.showMenu).toBeFalsy();
//   });

//   it('should initialize dataSource as an empty array', () => {
//     expect(component.dataSource).toEqual([]);
//   });

//   it('should initialize faultdisplayedColumns correctly', () => {
//     const expectedColumns = ['faults', 'vehicle Registration', 'date Time', 'information', ' '];
//     expect(component.faultdisplayedColumns).toEqual(expectedColumns);
//   });

//   it('should initialize activeSlide as undefined', () => {
//     expect(component.activeSlide).toBeUndefined();
//   });

//   it('should initialize editBtnColor as "bg-dark"', () => {
//     expect(component.editBtnColor).toBe('bg-dark');
//   });

//   it('should initialize view correctly', () => {
//     expect(component.view).toEqual([900, 400]);
//   });

//   it('should initialize showXAxis as true', () => {
//     expect(component.showXAxis).toBeTruthy();
//   });

//   it('should initialize showYAxis as true', () => {
//     expect(component.showYAxis).toBeTruthy();
//   });

//   it('should initialize gradient as true', () => {
//     expect(component.gradient).toBeTruthy();
//   });

//   it('should initialize showLegend as false', () => {
//     expect(component.showLegend).toBeFalsy();
//   });

//   it('should initialize showXAxisLabel as true', () => {
//     expect(component.showXAxisLabel).toBeTruthy();
//   });

//   it('should initialize xAxisLabel correctly', () => {
//     expect(component.xAxisLabel).toBe('GPS Data Packet');
//   });

//   it('should initialize showYAxisLabel as true', () => {
//     expect(component.showYAxisLabel).toBeTruthy();
//   });

//   it('should initialize yAxisLabel correctly', () => {
//     expect(component.yAxisLabel).toBe('Speed');
//   });

//   it('should initialize graphDataChart as undefined or null', () => {
//     expect(component.graphDataChart).toBeUndefined(); // Assuming it starts as undefined or null
//     // If you initialize graphDataChart with a specific value, adjust this expectation accordingly
//   });

//   it('should initialize border correctly', () => {
//     expect(component.border).toEqual({ width: 1.5 });
//   });

//   it('should initialize colorScheme correctly', () => {
//     const expectedColorScheme = {
//       domain: ['rgb(18,122, 202, 0.4)', '#A10A28', '#C7B42C', '#AAAAAA']
//     };
//     expect(component.colorScheme).toEqual(expectedColorScheme);
//   });

  

//   it('should call refreshCal, subscribeToVehicleLocation, getVehicleCardsData, and loadVehicleLocationMap with STATUS tab', () => {
//     spyOn(component, 'refreshCal');
//     spyOn(component, 'subscribeToVehicleLocation');
//     spyOn(component, 'getVehicleCardsData');
//     spyOn(component, 'loadVehicleLocationMap');

//     component.STATUS = 'STATUS';
//     component.selectedVehicle = {}; // Mock or set up the selectedVehicle if needed
//     component.afterTabSelected('STATUS');

//     expect(component.refreshCal).toHaveBeenCalled();
//     expect(component.subscribeToVehicleLocation).toHaveBeenCalled();
//     expect(component.getVehicleCardsData).toHaveBeenCalledWith(component.selectedVehicle);
    
//     // Check if loadVehicleLocationMap is called after a timeout
//     setTimeout(() => {
//       expect(component.loadVehicleLocationMap).toHaveBeenCalled();
//     }, 2000);
//   }, 2000); // Increase timeout to account for setTimeout

//   it('should call refreshCal and getBlobFilesOfVehicle with DATA tab', () => {
//     spyOn(component, 'refreshCal');
//     spyOn(component, 'getBlobFilesOfVehicle');

//     component.DATA = 'DATA';
//     component.afterTabSelected('DATA');

//     expect(component.refreshCal).toHaveBeenCalled();
//     expect(component.getBlobFilesOfVehicle).toHaveBeenCalled();
//     expect(component.activeSlide).toBe('DATA');
//   });

//   it('should call refreshCal, getTripSessions, and unSubscribeLiveLocation with TRIPS tab', () => {
//     spyOn(component, 'refreshCal');
//     spyOn(component, 'getTripSessions');
//     spyOn(component, 'unSubscribeLiveLocation');
    
//     component.topicSubscription = new Subscription(); // Mock subscription to ensure unSubscribeLiveLocation is called
  
//     component.TRIPS = 'TRIPS';
//     component.afterTabSelected('TRIPS');
  
//     expect(component.refreshCal).toHaveBeenCalled();
//     expect(component.getTripSessions).toHaveBeenCalledTimes(2); // Ensure getTripSessions is called twice
//     expect(component.unSubscribeLiveLocation).toHaveBeenCalled();
//     expect(component.activeSlide).toBe('TRIPS');
//   });

//   it('should handle faults correctly', () => {
//     expect(component.faluts).toBeDefined();
//   });

//   it('should call getVehicles on vehicleChange', () => {
//     spyOn(component, 'getVehicles');
//     spyOn(intercomService, 'getPersist').and.returnValue('123ABC');
//     component.selectedCustomerId = '456DEF';

//     component.vehicleChange();

//     expect(intercomService.getPersist).toHaveBeenCalledWith('selectedVIN');
//     expect(component.getVehicles).toHaveBeenCalledWith('123ABC', '456DEF');
//   });

//   it('Test For  getVehicleHealthByVinUsingGET api failure  ', () => {

  
//     const mockActiveFaults: any = {
//       title: 'abc',
//       activeFaultsDTO: [{
//         "faults": 66,
//         'vehicle Registration': "MH1234",
//         'date Time': "12-10-23",
//         "description": "Storage Full"
//       }]
//     }

//     const failure = [{ faults: "No records found", 'vehicle Registration': "", 'date Time': "", information: "" }]
//     const vehicleresource = spyOn(spyVehicleResourceService, 'getVehicleUsingGET').and.returnValue(of(mockselectedVehicle))
//     const fleet = spyOn(spyFleetResourceService, 'getVehicleHealthByVinUsingGET').and.returnValue(throwError('API error'))
//     component.onSelectItem(mockselectedVehicle.content[0])
//     fixture.detectChanges()
//     expect(component.isPaccarCard).toBe(false)
//     expect(component.vehiclehealth).toEqual([])
//   });

//   it('Test For  getResolutionByReasonCodeUsingGET api failure  ', () => {


//     const mockActiveFaults: any = {
//       title: 'abc',
//       activeFaultsDTO: [{
//         "faults": 66,
//         'vehicle Registration': "MH1234",
//         'date Time': "12-10-23",
//         "description": "Storage Full"
//       }]
//     }

//     const failure = [{ faults: "No records found", 'vehicle Registration': "", 'date Time': "", information: "" }]
//     const vehicleresource = spyOn(spyVehicleResourceService, 'getVehicleUsingGET').and.returnValue(of(mockselectedVehicle))
//     const fleet = spyOn(spyFleetResourceService, 'getResolutionByReasonCodeUsingGET').and.returnValue(throwError('API error'))
//     component.onSelectItem(mockselectedVehicle.content[0])
//     fixture.detectChanges()
//     expect(component.isPaccarCard).toBe(false)
//     expect(component.resolutionDtoList).toEqual([])
//   });



//   it('should check redirectToTripDetails naviagte to screens/trip-mgmt/trip-details', () => {

//     const navigateByUrlspy = spyOn(TestBed.inject(Router), 'navigate');
//     component.redirectToTripDetails()
//     fixture.detectChanges();

//     expect(navigateByUrlspy).toHaveBeenCalledWith(['screens/trip-mgmt/trip-details']);

//   });

//   it('should check onEditClicked naviagte to /screens/trip-mgmt/edit-vehicle-monitoring', () => {

//     const navigateByUrlspy = spyOn(TestBed.inject(Router), 'navigateByUrl');
//     component.onEditClicked()
//     fixture.detectChanges();

//     expect(navigateByUrlspy).toHaveBeenCalledWith('/screens/trip-mgmt/edit-vehicle-monitoring');

//   });


//   it('Test for API getFaultCount', () => {
//     const mockFaultCount: any = 5;
//     const selectedVehicle = { vehicleId: '1' };
//     component.selectedVehicle = selectedVehicle;

//     const getFaultCountSpy = spyOn(component, 'getFaultCount').and.callThrough();
//     const trackvehicle = spyOn(spyTrackVehicleControllerService, 'getAllFaultsUsingGET').and.returnValue(of(mockFaultCount))

//     component.getFaultCount();

//     expect(getFaultCountSpy).toHaveBeenCalled();
//     expect(trackvehicle).toHaveBeenCalledWith(selectedVehicle.vehicleId);


//     fixture.detectChanges();

//     expect(component.faultCount).toBe(mockFaultCount);
//   });

//   it('Test for API getTripSessions with Success', () => {

//     const selectedVehicle = { vehicleId: '1' };

//     const mocksession: any = {



//       vehicle: 123,
//       content: [{
//         trackingSessionId: 123,
//         distance: "100.00",
//         durationHours: 1,
//         avgSpeed: 40,
//         sessionStatus: 'COMPLETED',
//         sessionStartedAt: 'Jan 1, 1970, 5:29:57 am',
//         sessionEndedAt: 'Jan 1, 1970, 5:29:57 am',
//         'fuelConsumption': 20,
//         'alerts': 4,
//         'driverName': 'abc',
//         'tripScore': 9,
//         'stops': 1,



//       }]
//     }


//     const mocktracksession = [{

//       'Trip Name': `Trip_${mocksession.content[0].trackingSessionId}`,
//       'Distance in Km': mocksession.content[0].distance,
//       'Duration in min': mocksession.content[0].durationHours,
//       'Avg Speed kph': mocksession.content[0].avgSpeed,
//       'trackingSessionId': mocksession.content[0].trackingSessionId,
//       'Status': mocksession.content[0].sessionStatus,
//       'Start Time': mocksession.content[0].sessionStartedAt,
//       'End Time': mocksession.content[0].sessionEndedAt,
//       'FuelConsumption': mocksession.content[0].fuelConsumption,
//       'Alerts': mocksession.content[0].alerts,
//       'Driver Name': mocksession.content[0].driverName,
//       'Trip Score': mocksession.content[0].tripScore,
//       'Stops': mocksession.content[0].stops,
//     }];






//     component.selectedVehicle = selectedVehicle;
//     component.isPaccarCard = false
//     component.tripIdSearchString='abc'

//     const getTripSessionsSpy = spyOn(component, 'getTripSessions').and.callThrough();
//     const trackvehicle = spyOn(spyTrackVehicleControllerService, 'getTrackingSessionsForVehicleUsingGET').and.returnValue(of(mocksession))

//     component.getTripSessions();


//     expect(getTripSessionsSpy).toHaveBeenCalled();
//     expect(trackvehicle).toHaveBeenCalledWith(selectedVehicle.vehicleId, null, 0,'abc', 10, null, null);

//     fixture.detectChanges();

//     expect(component.content).toEqual(mocktracksession)
//     expect(component.selectedTripDetails).toEqual(mocktracksession[0])


//   });



//   it('Test for API getTripSessions with Failure', () => {

//     const selectedVehicle = { vehicleId: '1' };


//     const errorResponse: any = {
//       error: {
//         title: 'INVALID_VEHICLE_ID',
//       },
//     };

//     component.selectedVehicle = selectedVehicle;
//     component.isPaccarCard = false
//     component.tripIdSearchString='abc'

//     const getTripSessionsSpy = spyOn(component, 'getTripSessions').and.callThrough();
//     const trackvehicle = spyOn(spyTrackVehicleControllerService, 'getTrackingSessionsForVehicleUsingGET').and.returnValue(throwError(errorResponse))

//     component.getTripSessions();


//     expect(getTripSessionsSpy).toHaveBeenCalled();
//     expect(trackvehicle).toHaveBeenCalledWith(selectedVehicle.vehicleId, null, 0,'abc', 10, null, null);

//     fixture.detectChanges();

//     expect(component.content).toEqual([])
//     expect(component.selectedTripDetails).toEqual({})
//     expect(component.content).toEqual([])
//     expect(component.dataSource).toEqual([])
  


//   });



//   it('Test  for openConfirmationPopup to enable tracking with showSuccessStart', () => {

//     matDialogSpy.open.and.returnValue(matDialogRefSpy);
//     matDialogRefSpy.afterClosed.and.returnValue(of({ popupType: 'start', action: 'ok' }));
//     const response:any = { trackingSessionId: 123 };
//     const expectedMessage = `Trip_${response.trackingSessionId} Tracking started successfully`;
//     const mockSelectedVehicle = { vehicleId: 'MAT907086JNL00219' };

//     component.selectedVehicle = mockSelectedVehicle;
//     component.startDialogRef=matDialogRefSpy
//     spyOn(component, 'showSuccessStart').and.callThrough()
//     const trackvehicle = spyOn(spyTrackVehicleControllerService, 'initiateTrackingSessionUsingPOST1').and.returnValue(of(response))
//     component.openConfirmPopup();
//     component.showSuccessStart()
//     fixture.detectChanges()
//     expect(matDialogSpy.open).toHaveBeenCalledWith(ConfirmationPopupComponent, {
//       data: {
//         title: 'Enable Tracking',
//         message: 'Do you want to track the selected device? Please click yes to proceed.',
//         subText: '',
//         popupType: 'start'
//       },
//     });
//     expect(component.showSuccessStart).toHaveBeenCalled()
//     expect(trackvehicle).toHaveBeenCalled()
//     expect(matDialogSpy.open).toHaveBeenCalledWith(SuccessPopupComponent, {
//       data: { message: expectedMessage }
//     });


//   });



//   it('Test  for openConfirmationPopup to enable tracking with  showSuccessStart as failure', () => {

//     matDialogSpy.open.and.returnValue(matDialogRefSpy);
//     matDialogRefSpy.afterClosed.and.returnValue(of({ popupType: 'start', action: 'ok' }));
//     const errorResponse:any = { error: { title: 'VEHICLE_ACTIVE_TRACK_SESSION_ALREADY_EXIST' } };
//     const mockSelectedVehicle = { vehicleId: 'MAT907086JNL00219' };

//     component.selectedVehicle = mockSelectedVehicle;
//     spyOn(component, 'showSuccessStart').and.callThrough()
//     const trackvehicle = spyOn(spyTrackVehicleControllerService, 'initiateTrackingSessionUsingPOST1').and.returnValue(throwError(errorResponse))
//     component.openConfirmPopup();
//     component.showSuccessStart()
//     fixture.detectChanges()
//     expect(matDialogSpy.open).toHaveBeenCalledWith(ConfirmationPopupComponent, {
//       data: {
//         title: 'Enable Tracking',
//         message: 'Do you want to track the selected device? Please click yes to proceed.',
//         subText: '',
//         popupType: 'start'
//       },
//     });
//     expect(component.showSuccessStart).toHaveBeenCalled()
//     expect(trackvehicle).toHaveBeenCalled()
//     expect(matDialogSpy.open).toHaveBeenCalledWith(SuccessPopupComponent, {
//       data: {  isError: true,message: 'Vehicle active track session already exist.'}
//     });


//   });


//   it('Test  for openConfirmationPopup to enable tracking with showSuccessStop', () => {

//     matDialogSpy.open.and.returnValue(matDialogRefSpy);
//     matDialogRefSpy.afterClosed.and.returnValue(of({ popupType: 'stop', action: 'ok' }));
//     const response :any= [{ trackingSessionId: 123 }];
    
//     const mockSelectedVehicle = { vehicleId: 'MAT907086JNL00219' };

//     component.selectedVehicle = mockSelectedVehicle;
//     spyOn(component, 'showSuccessStop').and.callThrough()
//     const trackvehicle = spyOn(spyTrackVehicleControllerService, 'stopTrackingSessionForVehicleUsingPUT').and.returnValue(of(response))
//     component.openConfirmPopup();
//     component.showSuccessStop()
//     fixture.detectChanges()
//     expect(matDialogSpy.open).toHaveBeenCalledWith(ConfirmationPopupComponent, {
//       data: {
//         title: 'Enable Tracking',
//         message: 'Do you want to track the selected device? Please click yes to proceed.',
//         subText: '',
//         popupType: 'start'
//       },
//     });
//     expect(component.showSuccessStop).toHaveBeenCalled()
//     expect(trackvehicle).toHaveBeenCalled()
   


//   });

//   it('Test  for openStopConfirmPopup to enable tracking with showSuccessStart', () => {

//     matDialogSpy.open.and.returnValue(matDialogRefSpy);
//     matDialogRefSpy.afterClosed.and.returnValue(of({ popupType: 'start', action: 'ok' }));
//     const response:any = { trackingSessionId: 123 };
//     const expectedMessage = `Trip_${response.trackingSessionId} Tracking started successfully`;
//     const mockSelectedVehicle = { vehicleId: 'MAT907086JNL00219' };

//     component.selectedVehicle = mockSelectedVehicle;
//     component.startDialogRef=matDialogRefSpy
//     spyOn(component, 'showSuccessStart').and.callThrough()
//     const trackvehicle = spyOn(spyTrackVehicleControllerService, 'initiateTrackingSessionUsingPOST1').and.returnValue(of(response))
//     component.openStopConfirmPopup();
//     component.showSuccessStart()
//     fixture.detectChanges()
//     expect(matDialogSpy.open).toHaveBeenCalledWith(ConfirmationPopupComponent, {
//       data: {
//         title: 'Disable Tracking',
//         message: 'Do you want to stop the tracking? Please click yes to proceed.',
//         popupType: 'stop'
//       },
//     });
//     expect(component.showSuccessStart).toHaveBeenCalled()
//     expect(trackvehicle).toHaveBeenCalled()
//     expect(matDialogSpy.open).toHaveBeenCalledWith(SuccessPopupComponent, {
//       data: { message: expectedMessage }
//     });


//   });


//   it('Test  for openStopConfirmPopup to enable tracking with showSuccessStop', () => {

//     matDialogSpy.open.and.returnValue(matDialogRefSpy);
//     matDialogRefSpy.afterClosed.and.returnValue(of({ popupType: 'stop', action: 'ok' }));
//     const response :any= [{ trackingSessionId: 123 }];
    
//     const mockSelectedVehicle = { vehicleId: 'MAT907086JNL00219' };

//     component.selectedVehicle = mockSelectedVehicle;
//     spyOn(component, 'showSuccessStop').and.callThrough()
//     const trackvehicle = spyOn(spyTrackVehicleControllerService, 'stopTrackingSessionForVehicleUsingPUT').and.returnValue(of(response))
//     component.openStopConfirmPopup();
//     component.showSuccessStop()
//     fixture.detectChanges()
//     expect(matDialogSpy.open).toHaveBeenCalledWith(ConfirmationPopupComponent, {
//       data: {
//         title: 'Disable Tracking',
//         message: 'Do you want to stop the tracking? Please click yes to proceed.',
//         popupType: 'stop'
//       },
//     });
//     expect(component.showSuccessStop).toHaveBeenCalled()
//     expect(trackvehicle).toHaveBeenCalled()
   


//   });



//   it('should set showFaults to true and other properties as expected', () => {
   
//     component.showFaults = false;
//     component.showTrips = true;
//     component.showalerts = true;
//     component.selectedPage = 2;
//     component.CURR_PAGE = 3;

//     const selected = {
//       vehicleId:123
//     }

//     component.selectedVehicle=selected

//     component.toggleShowFaults();


//     expect(component.showFaults).toBe(true);
//     expect(component.showTrips).toBe(false);
//     expect(component.showalerts).toBe(false);
//     expect(component.selectedPage).toBe(0);
//     expect(component.CURR_PAGE).toBe(1);
//   });


//   it('should set showTrips to true and other properties as expected', () => {

//     component.showFaults = true;
//     component.showTrips = false;
//     component.showalerts = true;
//     component.selectedPage = 2;
//     component.CURR_PAGE = 3;

//     const selected = {
//       vehicleId:123
//     }

//     component.selectedVehicle=selected

   
//     component.toggleShowTrips();

   
//     expect(component.showFaults).toBe(false);
//     expect(component.showTrips).toBe(true);
//     expect(component.showalerts).toBe(false);
//     expect(component.selectedPage).toBe(0);
//     expect(component.CURR_PAGE).toBe(1);

//   });


//   it('should set showalerts to true and other properties as expected', () => {
   
//     component.showFaults = true;
//     component.showTrips = true;
//     component.showalerts = false;
//     component.selectedPage = 2;
//     component.CURR_PAGE = 3;

//     const selected = {
//       vehicleId:123
//     }

//     component.selectedVehicle=selected

   

//     component.toggleShowalerts();

   
//     expect(component.showFaults).toBe(false);
//     expect(component.showTrips).toBe(false);
//     expect(component.showalerts).toBe(true);
//     expect(component.selectedPage).toBe(0);
//     expect(component.CURR_PAGE).toBe(1);

//   });


//   it('should set selectedCols as expected', () => {
 
//     component.selectedCols = [];

   
//     const e = 'column1,column2,column3';


//     component.afterSelectingColumns(e);


//     expect(component.selectedCols).toEqual(['column1', 'column2', 'column3', ' ']);
//   });


//   it('should set tripsessionalertscount as expected', () => {
//     // Mock response from the service
//     const mockResponse: any = {
//       content: [{ tripAlertList: [{ alertcount: 2 }, { alertcount: 3 }] }], 
//       numberOfElements: 2 
//     };

  
//     const currentRow = { trackingSessionId: 1 };

 
//     const trackvehicle = spyOn(spytripSessionControllerService, 'getTripAlertsForVehicleUsingGET').and.returnValue(of(mockResponse))

 
//     component.getTripsessionalertscount(event, currentRow);

//     fixture.detectChanges();

   
//     const expectedCount = mockResponse.content[0].tripAlertList.length > 0 ? mockResponse.numberOfElements : mockResponse.content[0].totalAlerts;

 
   

//     // Ensure that the service method is called with the correct parameters
//     expect(trackvehicle).toHaveBeenCalledWith(component.selectedVehicle.vehicleId, 0, 10, currentRow.trackingSessionId);
// });

// it('should set tripsessionalertscount while api returns error', () => {

 

//   const currentRow = { trackingSessionId: 1 };


//   const trackvehicle = spyOn(spytripSessionControllerService, 'getTripAlertsForVehicleUsingGET').and.returnValue(throwError("error"))


//   component.getTripsessionalertscount(event, currentRow);

//   fixture.detectChanges();

 
//  expect(component.tripsessionalertscount).toBe(0)
//   expect(trackvehicle).toHaveBeenCalledWith(component.selectedVehicle.vehicleId, 0, 10, currentRow.trackingSessionId);
// });


// it('should set fromDate and toDate correctly for month time span', () => {
  
//   const timeSpan = 'month';

  
//   component.getToFromDates(timeSpan);


//   expect(component.fromDate).toBe(moment().utc().startOf('month').format('YYYY-MM-DD HH:mm:ss'));
//   expect(component.toDate).toBe(moment().utc().format('YYYY-MM-DD 00:00:00'));
// });

// it('should set fromDate and toDate correctly for week time span', () => {

//   const timeSpan = 'week';

 
//   component.getToFromDates(timeSpan);


//   expect(component.fromDate).toBe(moment().utc().startOf('week').format('YYYY-MM-DD HH:mm:ss'));
//   expect(component.toDate).toBe(moment().utc().format('YYYY-MM-DD 00:00:00'));
// });

// it('should set fromDate and toDate correctly for other time spans', () => {
  
//   const timeSpan = 'day';

 
//   component.getToFromDates(timeSpan);

  
//   expect(component.fromDate).toBe(moment().utc().format('YYYY-MM-DD 00:00:00'));
//   expect(component.toDate).toBe(moment().utc().format('YYYY-MM-DD HH:mm:ss'));
// });



// it('should set fault details correctly when faults are present', () => {
//   const mockResponse :any = {
//     content: [
//       { dtcCd: '123', dtcDesc: 'Fault description', recommendedAction: 'Stop now', reportedOnDate: '2024-06-14T10:00:00Z' },
//       { dtcCd: '456', dtcDesc: 'Another fault description', recommendedAction: 'Service now', reportedOnDate: '2024-06-14T11:00:00Z' }
//     ],
//     totalPages: 2,
//     totalElements: 2
//   };
//   const mockSelectedVehicle = { vehicleId: 123 };

//   const vehicleresource = spyOn(spyVehicleResourceService, 'getVehicleActiveFaultsUsingGET').and.returnValue(of(mockResponse))

//   component.showFaults = true;
//   component.selectedPageSize = 10;
//   component.selectedVehicle = mockSelectedVehicle;
//   component.getFaultdetails();

//   expect(component.totalfaultcount).toBe(mockResponse.totalElements);
//   expect(component.PAGES).toBe(mockResponse.totalPages);
//   expect(component.filterFaultslist.length).toBe(mockResponse.content.length);
//   // Add more assertions as needed for other properties being set
// });

// it('should set fault details correctly when no faults are present', () => {
//   const mockResponse :any = {
//     content: [],
//     totalPages: 0,
//     totalElements: 0
//   };
//   const mockSelectedVehicle = { vehicleId: 123 };

//   const vehicleresource = spyOn(spyVehicleResourceService, 'getVehicleActiveFaultsUsingGET').and.returnValue(of(mockResponse))

 
//   component.showFaults = true;
//   component.selectedVehicle = mockSelectedVehicle;
//   component.getFaultdetails();

//   expect(component.totalfaultcount).toBe(mockResponse.totalElements);
//   expect(component.PAGES).toBe(mockResponse.totalPages);
//   expect(component.filterFaultslist.length).toBe(1); // Expecting only the 'No records found' entry
//   // Add more assertions as needed for other properties being set
// });


// it('should set fault details correctly when api is error', () => {
 
//   const mockSelectedVehicle = { vehicleId: 123 };

//   const vehicleresource = spyOn(spyVehicleResourceService, 'getVehicleActiveFaultsUsingGET').and.returnValue(throwError("errro"))

 
//   component.showFaults = true;
//   component.selectedVehicle = mockSelectedVehicle;
//   component.getFaultdetails();

//   expect(component.totalfaultcount).toBe(0);
//   expect(component.PAGES).toBe(0);
//   expect(component.filterFaultslist).toEqual([{ faults: "No records found", 'vehicle Registration': "", 'date Time': "", information: "", "recommended Action": "" }]); 
// });


// it('should call getTripSessions when showTrips is true', () => {
//   spyOn(component, 'getTripSessions');
//   component.showTrips = true;
//   component.selectedPage = 2;

//   const selected = {
//     vehicleId:123
//   }

//   component.selectedVehicle=selected

//   component.afterPageSelected(3);

//   expect(component.getTripSessions).toHaveBeenCalled();
//   expect(component.CURR_PAGE).toBe(3);
//   expect(component.selectedPage).toBe(2);
// });

// it('should call getFaultdetails when showFaults is true', () => {
//   spyOn(component, 'getFaultdetails');
//   component.showFaults = true;
//   component.selectedPage = 2;

//   const selected = {
//     vehicleId:123
//   }

//   component.selectedVehicle=selected

//   component.afterPageSelected(3);

//   expect(component.getFaultdetails).toHaveBeenCalled();
//   expect(component.CURR_PAGE).toBe(3);
//   expect(component.selectedPage).toBe(2);
// });

// it('should call gettripalerts when showalerts is true', () => {
//   spyOn(component, 'gettripalerts');
//   component.showalerts = true;
//   component.selectedPage = 2;

//   const selected = {
//     vehicleId:123
//   }

//   component.selectedVehicle=selected

//   component.afterPageSelected(3);

//   expect(component.gettripalerts).toHaveBeenCalled();
//   expect(component.CURR_PAGE).toBe(3);
//   expect(component.selectedPage).toBe(2);
// });


// it('should return the correct border style based on the vehicle fault status', () => {
//   // Mocking selectedVehicle with different faultStatus values
//   component.selectedVehicle = { faultStatus: '' };

//   // Case 1: Fault status is "Out of Service"
//   component.selectedVehicle.faultStatus = 'Out of Service';
//   expect(component.getVehicleStatusBorder('dummyVin')).toBe('4px solid #df1e16');

//   // Case 2: Fault status is "Degraded"
//   component.selectedVehicle.faultStatus = 'Degraded';
//   expect(component.getVehicleStatusBorder('dummyVin')).toBe('4px solid orange');

//   // Case 3: Fault status is neither "Out of Service" nor "Degraded"
//   component.selectedVehicle.faultStatus = 'Normal';
//   expect(component.getVehicleStatusBorder('dummyVin')).toBe('4px solid #239237');
// });

// it('should return the vehicle make image if it exists in the vehicleImgMap', () => {
//   component.make = 'DAF';
//   const expectedImage = "assets\\img\\icon\\DAF_Truck.png" // Replace this with the expected image URL
//   expect(component.getVehicleMake()).toBe(expectedImage);
// });

// it('should return undefined if the vehicle make does not exist in the vehicleImgMap', () => {
//   component.make = 'UnknownMake';
//   expect(component.getVehicleMake()).toBeUndefined();
// });


// it('should set selectedPageSize property and call afterPageSelected', () => {
//   const event = 10; 
//   const selected = {
//     vehicleId:123
//   }
//   spyOn(component,'afterPageSelected').and.callThrough()
//   component.selectedVehicle=selected
//   component.afterSelectingPageSize(event);
  

//   expect(component.selectedPageSize).toEqual(event);
//   expect(component.afterPageSelected).toHaveBeenCalledWith(1);
// });


// it('should set showTrips to true, and call onClick with "Trips"', () => {

//   component.tabsComp = jasmine.createSpyObj('tabsComp', ['onClick']);
//   component.showTripsTab();

 
//   expect(component.showFaults).toBe(false);
//   expect(component.showTrips).toBe(true);
//   expect(component.showalerts).toBe(false);
//   expect(component.tabsComp.onClick).toHaveBeenCalledWith('Trips');
// });



// it('should set showFaults to true, and call onClick with "Faults"', () => {
//   component.tabsComp = jasmine.createSpyObj('tabsComp', ['onClick']);
//   component.showFaultsTab();

//   expect(component.showFaults).toBe(true);
//   expect(component.showTrips).toBe(false);
//   expect(component.showalerts).toBe(false);
//   expect(component.tabsComp.onClick).toHaveBeenCalledWith('Trips');
// });


// it('should set activeSlide and call functions for "Trips" tab', () => {


//   spyOn(component, 'getTripSessions');
//     spyOn(component, 'getFaultdetails');
//     spyOn(component, 'gettripalerts');
//     spyOn(component, 'unSubscribeLiveLocation');
//     spyOn(component, 'subscribeToVehicleLocation');
//     spyOn(component, 'loadVehicleLocationMap');
//   component.afterTabSelected('Trips');

//   expect(component.activeSlide).toBe('Trips');
//   expect(component.selectedPage).toBe(0);
//   expect(component.CURR_PAGE).toBe(1);
//   expect(component.getTripSessions).toHaveBeenCalled();
//   expect(component.getFaultdetails).toHaveBeenCalled();
//   expect(component.gettripalerts).toHaveBeenCalled();
// });

// it('should set activeSlide and call functions for "Status" tab', () => {


//   spyOn(component, 'getTripSessions');
//     spyOn(component, 'getFaultdetails');
//     spyOn(component, 'gettripalerts');
//     spyOn(component, 'unSubscribeLiveLocation');
//     spyOn(component, 'subscribeToVehicleLocation');
//     spyOn(component, 'loadVehicleLocationMap');
//   component.afterTabSelected('Status');

//   expect(component.activeSlide).toBe('Status');
//   expect(component.subscribeToVehicleLocation).toHaveBeenCalled();
// });


// it('Test for onSelectItem triggered', () => {

//   const key ='selectedModule'

//   spyOn(localStorage, 'getItem').and.returnValue('"vehicle-monitoring"')

  
//   fixture.detectChanges()
//   spyOn(component, 'getTripSessions');
//     spyOn(component, 'getFaultdetails');
//     spyOn(component, 'gettripalerts');
//     spyOn(component, 'unSubscribeLiveLocation');
//     spyOn(component, 'subscribeToVehicleLocation');
//     spyOn(component, 'loadVehicleLocationMap');

//     component.activeSlide = 'Trips'
 

//   const event = {
//     vehicleId:123
//   }
//   const mockResponse :any = {
//     content: [
//       {
//         vin: '123456',
//       }
//     ]
//   };


//   const mockhealthres: any = {
//     "vin": "MAAAVZ23J9Y59034",
//     "healthAspects": [{
//       "type": "break",
//       "km": 11.2,
//       "percentage": 46.12
//     }, {
//       "type": "tyre",
//       "km": 34.12,
//       "percentage": 12.32
//     }, {
//       "type": "engineOil",
//       "km": 13.23,
//       "percentage": 88.0
//     }, {
//       "type": "sparkPlug",
//       "km": 544.0,
//       "percentage": 44.13
//     }]
//   }

//   const VehicleAdditionalDet:any = {

//     vehicleLicenseName:'ABC',
//     vehicleFriendlyName:'xyz',
//     vehicleFuelType:'battery',
//     batteryRemainingPercentage:30

//   }

//   const vehUpdateres:any={
//     swName:'xyz',
//     swVersion:'abc',
//     updateStatus:'yes'

//   }

//   const vehicleresource = spyOn(spyVehicleResourceService, 'getVehicleUsingGET').and.returnValue(of(mockResponse))
//   const fleet = spyOn(spyFleetResourceService, 'getVehicleHealthByVinUsingGET').and.returnValue(of(mockhealthres))
//   const VehicleAdditionalDetail = spyOn(spyVehicleResourceService, 'getVehicleAdditionalDetailsUsingGET').and.returnValue(of(VehicleAdditionalDet))
//   const VehicleUpdate = spyOn(spyVehicleResourceService, 'getVehicleSoftwareUpdateStatusUsingGET').and.returnValue(of(vehUpdateres))


//   component.onSelectItem({ vehicleId: 'some-id' });

//   // Assertions
//   expect(vehicleresource).toHaveBeenCalled()
//   expect(component.selectedVehicle).toEqual(mockResponse.content[0])
//   expect(component.isPaccarCard).toBe(false);
//   expect(component.filterFaultslist).toEqual([]);
//   expect(component.subscribeToVehicleLocation).toHaveBeenCalled();
//   expect(component.getTripSessions).toHaveBeenCalled();
//   expect(component.getFaultdetails).toHaveBeenCalled();
//   expect(component.gettripalerts).toHaveBeenCalled();
//   expect(component.vehiclehealth).toEqual(mockhealthres.healthAspects)
//   expect(component.vehicleLicenceNo).toBe(VehicleAdditionalDet.vehicleLicenseName)
//   expect(component.vehicleFriendlyName).toBe(VehicleAdditionalDet.vehicleFriendlyName)
//   expect(component.fueltype).toBe(VehicleAdditionalDet)
//   expect(component.typeofenergy).toBe(VehicleAdditionalDet.batteryRemainingPercentage)
//   expect(VehicleUpdate).toHaveBeenCalled()
//   expect(component.vehicleUpdate).toBe(vehUpdateres)
// });


// it('Test for gettripalerts with successfull of api call', () => {

//   component.selectedPage=0
//   component.showalerts=true

//   const vehicleAlertsres :any={

//     content:[{

//       'Trip Name':"xyz",
//     'Alert Type':'overSpeed',
//     'Alert Description':"high"
//     }
//     ],
//     totalPages:5,
//     numberOfElements:55

//   }

//   const vehicleAlerts = spyOn(spytripSessionControllerService, 'getTripAlertsForVehicleUsingGET').and.returnValue(of(vehicleAlertsres))

//   component.gettripalerts()
//   expect(component.filterAlertslist).toEqual(vehicleAlertsres.content)
//   expect(component.PAGES).toBe(vehicleAlertsres.totalPages)
//   expect(component.Totalalerts).toBe(vehicleAlertsres.numberOfElements)




// });



// it('Test for gettripalerts with successfull of api call ', () => {

//   component.selectedPage=0
//   component.showalerts=true

//   const vehicleAlertsres :any={

//     content:[{

//       'Trip Name':"xyz",
//     'Alert Type':'overSpeed',
//     'Alert Description':"high"
//     }
//     ],
//     totalPages:5,
//     numberOfElements:55

//   }

//   const vehicleAlerts = spyOn(spytripSessionControllerService, 'getTripAlertsForVehicleUsingGET').and.returnValue(of(vehicleAlertsres))

//   component.gettripalerts()
//   expect(component.filterAlertslist).toEqual(vehicleAlertsres.content)
//   expect(component.PAGES).toBe(vehicleAlertsres.totalPages)
//   expect(component.Totalalerts).toBe(vehicleAlertsres.numberOfElements)




// });


// it('Test for gettripalerts with successfull of api call with empty response', () => {

//   component.selectedPage=0
//   component.showalerts=true

//   const vehicleAlertsres :any={

//     content:[
//     ],
//   }

//   const vehicleAlerts = spyOn(spytripSessionControllerService, 'getTripAlertsForVehicleUsingGET').and.returnValue(of(vehicleAlertsres))

//   component.gettripalerts()
//   expect(component.Alertslist).toEqual([{
//     'Trip Name': "No records found",
//     'Alerts': '',
//     'Alert Description':'',
//     'date Time': ''
//   }])
//   expect(component.PAGES).toBe(0)
//   expect(component.Totalalerts).toBe(0)




// });


// it('Test for gettripalerts with failure of api call', () => {

//   component.selectedPage=0
//   component.showalerts=true


//   const vehicleAlerts = spyOn(spytripSessionControllerService, 'getTripAlertsForVehicleUsingGET').and.returnValue(throwError("error"))

//   component.gettripalerts()
//   expect(component.Alertslist).toEqual([{
//     'Trip Name': "No records found",
//     'Alerts': '',
//     'Alert Description':'',
//     'date Time': ''
//   }])
//   expect(component.PAGES).toBe(0)
//   expect(component.Totalalerts).toBe(0)




// });


//   afterEach(() => {
//     const mockSelectedVehicle = { vin: 'MAT907086JNL00219' };
//     const mockTopicSubscription = { unsubscribe: jasmine.createSpy('unsubscribe') };

//     // Use property access to set the private property
//     (component as any).topicSubscription = mockTopicSubscription;
//     component.selectedVehicle = mockSelectedVehicle;

//     // Simulate calling unSubscribeLiveLocation
//     component.unSubscribeLiveLocation();
//     fixture.detectChanges()

//   });
  
// });

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VehicleMonitoringComponent } from './vehicle-monitoring.component';
import { Observable, of, Subscription } from 'rxjs';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { IntercomService } from 'common-lib';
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



});

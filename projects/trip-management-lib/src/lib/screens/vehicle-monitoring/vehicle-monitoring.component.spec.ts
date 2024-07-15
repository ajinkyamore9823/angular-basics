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

  let dialog: MatDialog;
  let rxStompService: RxStompService;
  let activatedRoute: ActivatedRoute;
  let router: Router;
  let http: HttpClient;
  let translateService: TranslateService;


  beforeEach(() => {

    const activatedRouteStub = () => ({
      snapshot: { paramMap: { get: () => ({}) } }
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    
    
    TestBed.configureTestingModule({
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      declarations: [VehicleMonitoringComponent],
      imports: [MatDialogModule,RouterTestingModule,TranslateModule.forRoot(),HttpClientTestingModule],
      providers: [ IntercomService,
        PackageVersionResourceService,
        VehicleResourceService,
        TrackVehicleControllerService,
        TrackDeviceControllerService,
        BlobFileResourceService,
        DeviceUpdateResourceService,
        FleetResourceService,
        RxStompService,
        MatDialog,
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

    dialog = TestBed.inject(MatDialog);
    rxStompService = TestBed.inject(RxStompService);
    activatedRoute = TestBed.inject(ActivatedRoute);
    router = TestBed.inject(Router);
    http = TestBed.inject(HttpClient);
    translateService = TestBed.inject(TranslateService);

    component.selectedCustomerSubscription = new Subscription();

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
});

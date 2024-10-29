import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { DeviceControllerService, VehicleResourceService, GeofenceConfigControllerService, TblViolationDetailsResourceService, TblViolationDetailsControllerService, TblScheduleControllerService, TblViolationReportControllerService, GeofenceAssetMappingControllerService, GeofenceAssetMapppingReqDTO, UserResourceService, GeofenceUserMappingControllerService, GeofenceReportGeneratorControllerService, AccountResourceService } from 'api-lib';
import { GeofenceComponent } from './geofence.component';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { BrowserModule, By } from '@angular/platform-browser';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MatMenuModule } from '@angular/material/menu';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CalenderComponent, DeviceCardComponent, DropdownComponent, ErrorHandlingService, IntercomService, MenuService, PopupComponent, SelectSearchComponent, TOASTER_TYPES, UserPermissionService } from 'common-lib';
import { Router } from '@angular/router';
import { BehaviorSubject, Subject, Subscription, of, throwError } from 'rxjs';
import { take } from 'rxjs/operators';
import * as Atlas from 'azure-maps-control';
import { TranslateModule, TranslateService } from '@ngx-translate/core';


const SelectedVehicleView=[{

  vin:2,
  chassisNo:3
}]

const mockselectedCustomer = {

  customerId: 123
}

const mockselectedGeofence = {
  geofenceId: 123
}

describe('GeofenceComponent', () => {
  let component: GeofenceComponent;
  let fixture: ComponentFixture<GeofenceComponent>;
  let deviceController: DeviceControllerService;
  let vehicleResourceService: VehicleResourceService;
  let geofenceConfigControllerService: GeofenceConfigControllerService
  let ViolationDetailsResourceService: TblViolationDetailsResourceService
  let ScheduleControllerService: TblScheduleControllerService
  let ViolationReportControllerService: TblViolationReportControllerService
  let geofenceUserMappingControllerService: GeofenceUserMappingControllerService
  let geofenceAssetMappingControllerService: GeofenceAssetMappingControllerService
  let map: any;
  let mapConstructorSpy: jasmine.SpyObj<typeof Atlas.Map>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  let matDialogRefSpy: jasmine.SpyObj<MatDialogRef<PopupComponent>>;
  let mapLoadEventSpy: jasmine.Spy;
  let customerSubject: Subject<any>;
  let errorHandlingService:ErrorHandlingService;
  let intercomService:IntercomService;
  let userResourceService:UserResourceService;
  let geofenceReportService:GeofenceReportGeneratorControllerService;
  let menuService:MenuService;
  let userPermissionService:UserPermissionService;
  let router: Router;
  let formBuilder: FormBuilder;
  let violationDetailsControllerService:TblViolationDetailsControllerService;

  beforeEach(async () => {
    customerSubject = new Subject<any>();
    matDialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    matDialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
    const intercomStub = ()=>({
        getISub:(param)=>({ subscribe: f=>f({customerId:'1'})}),
        showToaster: (string, string1, eRROR) => ({}),
        setPersist: (string, resp) => ({}),
        getPersist: string => ({customerId:'1'}),
        setSelectedModule: string => ({}),
    })
    await TestBed.configureTestingModule({
      declarations: [GeofenceComponent, CalenderComponent, DropdownComponent, SelectSearchComponent, PopupComponent, DeviceCardComponent],
      imports: [
        RouterTestingModule,
        // BrowserModule,
        HttpClientTestingModule,
        MatMenuModule,
        TranslateModule.forRoot()
      ],
      providers: [
        // Router,
        // IntercomService,
        DeviceControllerService, 
        FormBuilder,
        VehicleResourceService, 
        GeofenceConfigControllerService,
        TblViolationDetailsResourceService, 
        TblViolationDetailsControllerService,
        TblScheduleControllerService, 
        TblViolationReportControllerService,
        GeofenceAssetMappingControllerService,
        UserResourceService, 
        GeofenceUserMappingControllerService,
        GeofenceReportGeneratorControllerService,
        ErrorHandlingService,
        MenuService,
        UserPermissionService,
        TranslateService,
        AccountResourceService,

        { provide:IntercomService, useFactory:intercomStub},
        { provide: MatSnackBar, useValue: {} },
        { provide: MatDialog, useValue: matDialogSpy },
        { provide: MatDialogRef, useValue: matDialogRefSpy },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GeofenceComponent);
    component = fixture.componentInstance;
    component.selectedCustomer = {customerId:'1'};
    component.selectedVehicleView=SelectedVehicleView;
    formBuilder=TestBed.inject(FormBuilder);
    component.selectedGeofence = mockselectedGeofence
    deviceController = TestBed.inject(DeviceControllerService)
    vehicleResourceService = TestBed.inject(VehicleResourceService)
    geofenceConfigControllerService = TestBed.inject(GeofenceConfigControllerService)
    ViolationDetailsResourceService = TestBed.inject(TblViolationDetailsResourceService)
    ScheduleControllerService = TestBed.inject(TblScheduleControllerService)
    ViolationReportControllerService = TestBed.inject(TblViolationReportControllerService);
    violationDetailsControllerService = TestBed.inject(TblViolationDetailsControllerService);
    geofenceAssetMappingControllerService = TestBed.inject(GeofenceAssetMappingControllerService);
    userResourceService = TestBed.inject(UserResourceService);
    geofenceUserMappingControllerService = TestBed.inject(GeofenceUserMappingControllerService);
    errorHandlingService = TestBed.inject(ErrorHandlingService);
    geofenceReportService = TestBed.inject(GeofenceReportGeneratorControllerService);
    menuService = TestBed.inject(MenuService);
    userPermissionService = TestBed.inject(UserPermissionService);
    router=TestBed.inject(Router);
    component.selectedCustomerId='1';
    component.selectedCustomerSubscription = new Subscription();
    fixture.detectChanges();
  });

  afterEach(() => {
    component.selectedCustomerSubscription = new Subscription();
    component.ngOnDestroy();  // Clean up subscriptions
  });

  it('should unsubscribe on ngOnDestroy', () => {
    const unsubscribeSpy = jasmine.createSpyObj('Subscription', ['unsubscribe']);
    component['selectedCustomerSubscription'] = unsubscribeSpy;
    component.ngOnDestroy();
    expect(unsubscribeSpy.unsubscribe).toHaveBeenCalled();
  });

  it('should create', () => {
    component.selectedCustomerSubscription = new Subscription();
    expect(component).toBeTruthy();
  });

  it('Should handle getDeviceList method call',()=>{
    const mockResponse = { content:[{}]};
    const event = {assets:{mappedAssetsCount:10,mappedAssets:[{deviceTypeId:'1'}]}};
    deviceController.getDeviceDetailsBySearchUsingPOST = jasmine.createSpy().and.returnValue(of(mockResponse));
    component.getDeviceList(event);
  });

  it('Should handle getVehicleList method call',()=>{
    vehicleResourceService.getVehicleUsingGET = jasmine.createSpy().and.returnValue(of([{}]));
    component.getVehicleList();
  });

  it('Should handle setDefaultGeofenceDetails method call',()=>{
    component.setDefaultGeofenceDetails();
  });

  it('Should handle setGeofenceDetails method call',()=>{
    const resp = [
      {
        geofenceBaseConfig:{
          geofenceName:'Mock Geo',
          geofenceShapeJson:"{}",
          violation:{violationTypeName:'INBOUND'}
        },
        routerLink:'',
        assets:{
          mappedAssets:[{assetTypeName:'DEVICE'}],
          mappedAssetsCount:1
        },
        violationTypeFormattedStr:'',
        violations:{violationsCount:0}
      }
    ]
    component.setGeofenceDetails(resp);
    expect(resp[0].violationTypeFormattedStr).toEqual('Incoming Vehicle ');

    resp[0].geofenceBaseConfig.violation.violationTypeName='OUTBOUND';
    component.setGeofenceDetails(resp);
    expect(resp[0].violationTypeFormattedStr).toEqual('Outgoing Vehicle ');

    resp[0].geofenceBaseConfig.violation.violationTypeName='INBOUND_OUTBOUND';
    component.setGeofenceDetails(resp);
    expect(resp[0].violationTypeFormattedStr).toEqual('Both');
  });

//   it('Should handle setAllGeofences method call',()=>{
//     const mockResp = [{geofenceId:1,geofenceShapeJson:`{
//     "type": "Feature",
//     "properties": {
//       "subType": "Polygon"
//     },
//     "geometry": {
//       "type": "MultiPolygon",
//       "coordinates": [[[73.9622831,18.6060304],[73.9616344,18.6059686],[73.9617721,18.6087667]]]
//     }
//   }`,status : 'ACTIVE'}];

//   component.allgeofenceMap = {
//     markers: {
//       add: jasmine.createSpy('add')
//     },
//     events: {
//       add: jasmine.createSpy('add')
//     }
//   };
//     geofenceConfigControllerService.getAllNonDeletedGeofenceConfigurationUsingGET = jasmine.createSpy().and.returnValue(of(mockResp))
//     component.setAllGeofences();
//   });

});

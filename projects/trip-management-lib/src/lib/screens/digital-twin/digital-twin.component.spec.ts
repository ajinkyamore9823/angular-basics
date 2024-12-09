import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DigitalTwinComponent } from './digital-twin.component';
import { Observable, of, Subscription, throwError } from 'rxjs';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ActivatedRoute, ParamMap, Router, RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
import { RouterTestingModule } from '@angular/router/testing';
import { PackageVersionResourceService, TrackVehicleControllerService, VehicleResourceService } from 'api-lib';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HttpClient } from '@angular/common/http';

import * as _moment from 'moment';
const moment = _moment;

describe('DigitalTwinComponent', () => {
  let component: DigitalTwinComponent;
  let fixture: ComponentFixture<DigitalTwinComponent>;
  let packageVersionResourceService: PackageVersionResourceService;
  let intercomService: IntercomService;

  let dialog: jasmine.SpyObj<MatDialog>;

  let activatedRoute: ActivatedRoute;
  let router: Router;
  let http: HttpClient;
  let translateService: TranslateService;
  let videoElement: HTMLVideoElement;
  let mockEvent: any;
  let httpMock: HttpTestingController;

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
  const mockParams:ParamMap={
    has: function (name: string): boolean {
      throw new Error('Function not implemented.');
    },
    get: function (name: string): string | null {
      if(name=='vin') return '123';
      else if(name=='fleetId') return '123';
    },
    getAll: function (name: string): string[] {
      throw new Error('Function not implemented.');
    },
    keys: []
  };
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

  beforeEach(() => {
    const activatedRouteStub = () => ({
      paramMap: { subscribe: (callback) => callback(mockParams) } 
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
      getAllVehicleDetailsUsingGET:(customerId,p1,p2,p3,p4,p5,p6,p7,p8) => ({ subscribe: (callback) => callback(mockVehicleResponse) }),
      getVehicleUsingGET:(customerId) => ({ subscribe: (callback) => callback(mockVehicleResponse.content) }),
      getVehicleComponentsByVehicleIdUsingGET:(customerId) => ({ subscribe: (callback) => callback(vehicleHealthResponse) }),
      getFilteredDropdownDataUsingGET:(customerId) => ({ subscribe: (callback) => callback(filterResponse) }),
      downloadVehicleComponentsUsingGET:(p1,p2,p3,p4,p5,p6,p7,p8,p9,p10)=>({
        subscribe: f=>f(
          new Blob([JSON.stringify({ data: 'your data here' })], {
          type: 'application/json'})
        )
      })
    });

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
  
    const httpClientStub = ()=>({
      get:(p1,p2)=>({
        subscribe: f=>f(new Blob([], { type: 'text/csv' }))
      })
    })

    TestBed.configureTestingModule({
      declarations: [DigitalTwinComponent],
      imports: [MatDialogModule,RouterTestingModule,TranslateModule.forRoot(),HttpClientTestingModule],
      providers: [ 
        { provide: IntercomService, useFactory: intercomServiceStub },
        PackageVersionResourceService,
        { provide: VehicleResourceService, useFactory: vehicleResourceServiceStub },
        { provide: TrackVehicleControllerService, useFactory:trackVehicleControllerServiceStub},
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: ActivatedRoute, useFactory: activatedRouteStub },
        { provide: Router, useFactory: routerStub },
        { provide: HttpClient,useFactory: httpClientStub},
        TranslateService]
    });
    fixture = TestBed.createComponent(DigitalTwinComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    packageVersionResourceService = TestBed.inject(PackageVersionResourceService);
    intercomService = TestBed.inject(IntercomService);

    dialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    activatedRoute = TestBed.inject(ActivatedRoute);
    router = TestBed.inject(Router);
    http = TestBed.inject(HttpClient);
    translateService = TestBed.inject(TranslateService);

    component.selectedCustomerSubscription = new Subscription();
    component.topicSubscription = new Subscription();
    component.SearchTextVin = '';
    component.VEHICLE_CURR_PAGE = 5;
    
    httpMock = TestBed.inject(HttpTestingController);
    component.fleetId = 123;
    component.SearchTextVin = '1F9VZ23S9A5903540';
    component.selectedVehicle ={
      longitude:73.52747,
      latitude:18.74951
    };
    component.dtComponentList = [
      { name: 'Component 1',  health: '',isSelected: false },
      { name: 'Component 2', health: '', isSelected: false },
      { name: 'Component 3', health: '', isSelected: false }
    ];
  });


  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should deselect the same component', () => {
    component.selectedComponent = 'Component 1';
    component.onComponentClick('Component 1');
    expect(component.selectedComponent).toBeNull();
    expect(component.dtComponentList[0].isSelected).toBe(false);
  });

  it('should select a different component', () => {
    component.selectedComponent = 'Component 1';
    component.onComponentClick('Component 2');
    expect(component.selectedComponent).toBe('Component 2');
    expect(component.dtComponentList[1].isSelected).toBe(true);
    expect(component.dtComponentList[0].isSelected).toBe(false);
    expect(component.dtComponentList[2].isSelected).toBe(false);
  });

  it('should select the component when initially no component is selected', () => {
    component.selectedComponent = null;
    component.onComponentClick('Component 1');
    expect(component.selectedComponent).toBe('Component 1');
    expect(component.dtComponentList[0].isSelected).toBe(true);
    expect(component.dtComponentList[1].isSelected).toBe(false);
    expect(component.dtComponentList[2].isSelected).toBe(false);
  });

  describe('getClassForDtComp function', () => {
    it('should return the correct class for Critical color', () => {
      const result = component.getClassForDtComp('Critical');
      expect(result).toBe('red-card');
    });
  
    it('should return the correct class for Bad color', () => {
      const result = component.getClassForDtComp('Bad');
      expect(result).toBe('orange-card');
    });
  
    it('should return the correct class for Ok color', () => {
      const result =component. getClassForDtComp('Ok');
      expect(result).toBe('yellow-card');
    });
  
    it('should return the correct class for Good color', () => {
      const result = component.getClassForDtComp('Good');
      expect(result).toBe('green-card');
    });
  
    it('should return the default class for unknown color', () => {
      const result = component.getClassForDtComp('Unknown');
      expect(result).toBe('red-card');
    });
  
    it('should return the default class for null color', () => {
      const result = component.getClassForDtComp(null);
      expect(result).toBe('red-card');
    });
  
    it('should return the default class for undefined color', () => {
      const result = component.getClassForDtComp(undefined);
      expect(result).toBe('red-card');
    });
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

  it('should set activeSlide to the selected tab', () => {
    const tab = 'tab-1';
    component.afterTabSelected(tab);
    expect(component.activeSlide).toBe(tab);
  });

  it('Should handle getFilterVehicles method call',()=>{
    component.activeSlide = 'Monitor';
    component.onSelectItem({vehicleId:1,chassisNo:'123'});
  });

  it('Should handle getFilterVehicles method call',()=>{
    component.getFilterVehicles();
  });

}); 

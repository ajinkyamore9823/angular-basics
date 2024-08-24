import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { FleetOverviewComponent } from './fleet-overview.component';
import { MatDialog } from '@angular/material/dialog';
import { ChangeDetectorRef, NO_ERRORS_SCHEMA } from '@angular/core';
import { Observable, of, Subject } from 'rxjs';
import { CampaignDataResourceService, DeviceControllerService, FleetResourceService, UserResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { ConfirmationPopupComponent } from '../../components/confirmation-popup/confirmation-popup.component';
import { SuccessPopupComponent } from '../../components/success-popup/success-popup.component';
import { IQuickLinksData } from 'api-lib/model/iQuickLinksData';
import { TranslateModule } from '@ngx-translate/core';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { HttpResponse } from '@angular/common/http';
import * as Atlas from 'azure-maps-control';

// Define or import your FleetDetailsResponseDTO type
interface FleetDetailsResponseDTO {
  fleetId: string;
  fleetName: string;
  customerId: number; // Adjust the type based on your actual definition
}

class MockFleetResourceService {
  getAllFleetDetailsUsingGET = jasmine.createSpy('getAllFleetDetailsUsingGET')
  .and.returnValue(of({})); // Default mock response  
  getFuelCostByFleetIdUsingGET = jasmine.createSpy('getFuelCostByFleetIdUsingGET')
  .and.returnValue(of({})); // Default mock response  
  getServiceCostByFleetIdUsingGET = jasmine.createSpy('getServiceCostByFleetIdUsingGET')
  .and.returnValue(of({})); // Default mock response 
  getAllVehiclePerformanceDetailsByFleetIdUsingGET = jasmine.createSpy('getAllVehiclePerformanceDetailsByFleetIdUsingGET')
  .and.returnValue(of({})); // default mock response 
  getPredictiveAnalyticsByFleetIdUsingGET = jasmine.createSpy('getPredictiveAnalyticsByFleetIdUsingGET')
  .and.returnValue(of({}));
  getTripsAndDistanceUsingGET = jasmine.createSpy('getTripsAndDistanceUsingGET')
  .and.returnValue(of({}));
  getAllVehicleHealthByFleetIdUsingGET = jasmine.createSpy('getAllVehicleHealthByFleetIdUsingGET')
  .and.returnValue(of({}));
  getSortedActiveFaultsByFleetIdUsingGET= jasmine.createSpy('getSortedActiveFaultsByFleetIdUsingGET')
  .and.returnValue(of({}));
  getLocationByFleetIdUsingGET = jasmine.createSpy('getLocationByFleetIdUsingGET')
  .and.returnValue(of({}));
}

// Mock services
class MockCampaignDataResourceService {
  getCampaignSummaryGraphUsingGET(year: number) {
    return of([]); // Mock response
  }
}

class MockTrainModelDropdownComponent {
  resetLabel() {}
  setValue(value: string) {}
}


class MockDeviceControllerService {
  getDeviceListUsingGET() {
    return of([]);
  }
}

class MockUserResourceService {
  getQuickLinksUsingGET() {
    return of([
      { name: 'Link1', url: 'http://link1.com' },
      { name: 'Link2', url: 'http://link2.com' }
    ]); // Mock response
  }
  // Mock methods if necessary
}

class MockIntercomService {
  setSelectedModule(module: string) {}
  setPersist(key: string, value: any) {}
  getISub(key: string) {
    return of({ customerId: 123 }); // Mock response
  }
}

class MockMatDialog {
  open() {
    return {
      afterClosed: () => of(true)
    };
  }
}


// Create mock objects
const mockMap = jasmine.createSpyObj('Map', ['events', 'imageSprite', 'controls']);
const mockImageSprite = jasmine.createSpyObj('ImageSprite', ['add']);
const mockControls = jasmine.createSpyObj('Controls', ['getControls', 'remove', 'add']);
const mockZoomControl = jasmine.createSpy('ZoomControl');
const mockFullscreenControl = jasmine.createSpy('FullscreenControl');


// Mock Atlas namespace
const atlasMock = {
  Map: jasmine.createSpy('Map').and.returnValue(mockMap),
  AuthenticationType: {
    subscriptionKey: 'subscriptionKey'
  },
  control: {
    ZoomControl: jasmine.createSpy('ZoomControl').and.returnValue(mockZoomControl),
    FullscreenControl: jasmine.createSpy('FullscreenControl').and.returnValue(mockFullscreenControl)
  },
  ControlPosition: {
    BottomLeft: 'BottomLeft'
  }
};

describe('FleetOverviewComponent', () => {
  let component: FleetOverviewComponent;
  let fixture: ComponentFixture<FleetOverviewComponent>;
  let mockFleetResourceService: MockFleetResourceService;
  let changeDetectorRef: jasmine.SpyObj<ChangeDetectorRef>;
  let trainModelDropdown: jasmine.SpyObj<any>;
  let intercomService: MockIntercomService;
  let deviceControllerService: MockDeviceControllerService;
  let campaignDataResourceService: MockCampaignDataResourceService;
  let userResourceService: MockUserResourceService;

 
  
  beforeEach(async () => {

    (window as any).Atlas = atlasMock;

    const changeDetectorRefSpy = jasmine.createSpyObj('ChangeDetectorRef', ['detectChanges']);
      // Set up the global Atlas object
      


    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [FleetOverviewComponent],
      imports: [
        HttpClientTestingModule,// Add this if your service makes HTTP requests
        TranslateModule.forRoot() // Import TranslateModule for testing
      ],
      providers: [
        { provide: CampaignDataResourceService, useClass: MockCampaignDataResourceService },
        { provide: DeviceControllerService, useClass: MockDeviceControllerService },
        { provide: FleetResourceService, useClass: MockFleetResourceService },
        { provide: ChangeDetectorRef, useValue: changeDetectorRefSpy },
        { provide: UserResourceService, useClass: MockUserResourceService },
        { provide: IntercomService, useClass: MockIntercomService },
        { provide: MatDialog, useClass: MockMatDialog },
        
       // ChangeDetectorRef
      ]
    })
    .compileComponents();
    // Setup spies
   
  });

  beforeEach(() => {
    const trainModelDropdownSpy = jasmine.createSpyObj('TrainModelDropdownComponent', ['setValue', 'resetLabel']);

    fixture = TestBed.createComponent(FleetOverviewComponent);
    component = fixture.componentInstance;
   userResourceService = TestBed.inject(UserResourceService) as unknown as MockUserResourceService;
   
   intercomService = TestBed.inject(IntercomService) as unknown as MockIntercomService;
   deviceControllerService = TestBed.inject(DeviceControllerService) as unknown as MockDeviceControllerService;
   campaignDataResourceService = TestBed.inject(CampaignDataResourceService) as unknown as MockCampaignDataResourceService;
   changeDetectorRef = TestBed.inject(ChangeDetectorRef) as jasmine.SpyObj<ChangeDetectorRef>;
   mockFleetResourceService = TestBed.inject(FleetResourceService) as unknown as MockFleetResourceService;
   // Mock the @ViewChild
   trainModelDropdown = trainModelDropdownSpy;
   component.trainModelDropdown = trainModelDropdown;
      // Set up spies for the mocked map
      mockMap.events = jasmine.createSpyObj('events', ['add']);
      mockMap.imageSprite = mockImageSprite;
      mockMap.controls = mockControls;
      mockControls.getControls.and.returnValue([]);
      mockControls.remove.and.callFake(() => {});
      mockControls.add.and.callFake(() => {});
  
      // Mock 'add' method to capture event handlers
      const addSpy = mockMap.events.add as jasmine.Spy;
      const eventHandlers = {};
      addSpy.and.callFake((eventName: string, handler: Function) => {
        eventHandlers[eventName] = handler;
      });
  
      // Trigger map loading
      // component.loadMap();
      fixture.detectChanges();
  
      // Save the event handlers
      (component as any).eventHandlers = eventHandlers;
  });

  afterEach(() => {
    fixture.destroy();
    component.ngOnDestroy();
  });


  it('should create the component', () => {
    expect(component).toBeTruthy();
  });


  describe('getPercent helper fn',()=>{
   
    it('should return percentage with % symbol when returnType is "per"', () => {
      component.selectedFleet = { vins: [1, 2, 3] } as any; // Mock selectedFleet with 3 vins
      const result = component.getPercent(1, 'per');
      expect(result).toBe('33.33%'); // Ensure percentage is formatted to 2 decimal places
    });
  
    it('should return percentage as a number when returnType is not "per"', () => {
      component.selectedFleet = { vins: [1, 2, 3] } as any; // Mock selectedFleet with 3 vins
      const result = component.getPercent(1);
      expect(result).toBe(33.33); // Ensure percentage is formatted to 2 decimal places
    });
  
    it('should handle case where type is 0 and returnType is "per"', () => {
      component.selectedFleet = { vins: [1, 2, 3] } as any; // Mock selectedFleet with 3 vins
      const result = component.getPercent(0, 'per');
      expect(result).toBe('0.00%'); // Ensure percentage is 0% when type is 0
    });
  
    it('should handle case where type is 0 without returnType', () => {
      component.selectedFleet = { vins: [1, 2, 3] } as any; // Mock selectedFleet with 3 vins
      const result = component.getPercent(0);
      expect(result).toBe(0.00); // Ensure percentage is 0 when type is 0
    });
  
    it('should handle case where selectedFleet or its vins is undefined or empty', () => {
      component.selectedFleet = { vins: [] } as any; // Mock selectedFleet with empty vins
      const result = component.getPercent(1, 'per');
      expect(result).toBe('0.00%'); // No vins, so percentage should be 0%
  
      component.selectedFleet = undefined;
      const resultUndefined = component.getPercent(1, 'per');
      expect(resultUndefined).toBe('0.00%'); // No selectedFleet, so percentage should be 0%
  
      component.selectedFleet = { vins: undefined } as any;
      const resultVinsUndefined = component.getPercent(1, 'per');
      expect(resultVinsUndefined).toBe('0.00%'); // No vins, so percentage should be 0%
    });
  
    it('should handle division by zero correctly and return "0.00%" when returnType is "per"', () => {
      component.selectedFleet = { vins: [] } as any; // No vins, should handle division by zero
      const result = component.getPercent(1, 'per');
      expect(result).toBe('0.00%'); // Prevents 'Infinity%' and returns '0.00%'
    });
    })

    it('should populate multi2 with fuel cost data, getFuelCostData', () => {
      // Arrange
      component.selectedFleet = { fleetId: '12345' };  // Set up a selectedFleet object with a sample fleetId
      const mockFuelCostResponse = {
        fuelCostDetail: [
          { monthOfFuelCost: 'January', yearOfFuelCost: '2024', fuelCost: 150 },
          { monthOfFuelCost: 'February', yearOfFuelCost: '2024', fuelCost: 200 }
        ]
      };
    
      (mockFleetResourceService.getFuelCostByFleetIdUsingGET as jasmine.Spy).and.returnValue(of(mockFuelCostResponse));
  
      // Act
      component.getFuelCostData();
      fixture.detectChanges();
  
      // Assert
      expect(component.multi2).toEqual([
        { name: 'January 2024', value: 150 },
        { name: 'February 2024', value: 200 }
      ]);
    });
  

  it('should process service cost data correctly, getServiceCostData', () => {
    // Mock data to return from the service
    const mockServiceCostData = {
      serviceCostDetails: [
        { monthOfServiceCost: 'Jan', yearOfServiceCost: '2024', serviceCost: 100 },
        { monthOfServiceCost: 'Feb', yearOfServiceCost: '2024', serviceCost: 150 }
      ]
    };

    // Configure the mock to return an observable with the mock data
    (mockFleetResourceService.getServiceCostByFleetIdUsingGET as jasmine.Spy).and.returnValue(of(mockServiceCostData));

    // Set a selectedFleet for testing
    component.selectedFleet = { fleetId: '12345' } as any; // Replace 'any' with the actual type if available

    // Call the method
    component.getServiceCostData();

    // Verify that multi3 has been updated correctly
    expect(component.multi3).toEqual([
      { name: 'Jan 2024', value: 100 },
      { name: 'Feb 2024', value: 150 }
    ]); 

    // Optionally verify that the service method was called with the correct fleetId
    expect(mockFleetResourceService.getServiceCostByFleetIdUsingGET).toHaveBeenCalledWith('12345');
  });


  it('should process vehicle performance data correctly ,getVehiclePerformanceData', () => {
    // Mock data to return from the service
    const mockVehiclePerformanceData = {
      vehiclePerformance: [
        { paramName: 'Speed', remainingLife: 123.456 },
        { paramName: 'Fuel Efficiency', remainingLife: 78.901 }
      ]
    };

    // Configure the mock to return an observable with the mock data
    (mockFleetResourceService.getAllVehiclePerformanceDetailsByFleetIdUsingGET as jasmine.Spy).and.returnValue(of(mockVehiclePerformanceData));

    // Set a selectedFleet with mock data
    component.selectedFleet = {
      fleetId: '12345',
      vins: ['VIN1', 'VIN2'] // Example Vins
    } as any; // Replace 'any' with the actual type if available

    // Call the method
    component.getVehiclePerformanceData();

    // Verify that commandList has been updated correctly
    expect(component.commandList).toEqual([
      {
        'FLEET_MANAGEMENT.DASHBOARD.PARAMS': 'Speed',
        'FLEET_MANAGEMENT.DASHBOARD.RAMAINING_LIFE': '123.46',
        'FLEET_MANAGEMENT.DASHBOARD.VEHICLE_COUNT': 2
      },
      {
        'FLEET_MANAGEMENT.DASHBOARD.PARAMS': 'Fuel Efficiency',
        'FLEET_MANAGEMENT.DASHBOARD.RAMAINING_LIFE': '78.90',
        'FLEET_MANAGEMENT.DASHBOARD.VEHICLE_COUNT': 2
      }
    ]);

    // Optionally verify that the service method was called with the correct fleetId
    expect(mockFleetResourceService.getAllVehiclePerformanceDetailsByFleetIdUsingGET).toHaveBeenCalledWith('12345');
  });


  it('should process predictive analytics data correctly, getPredictiveAnalyticsData', () => {
    // Mock data to return from the service
    const mockPredictiveAnalyticsData = {
      analyticsDetail: [
        { paramName: 'Engine Health', remainingLife: 456.789 },
        { paramName: 'Battery Health', remainingLife: 234.567 }
      ]
    };

    // Configure the mock to return an observable with the mock data
    (mockFleetResourceService.getPredictiveAnalyticsByFleetIdUsingGET as jasmine.Spy).and.returnValue(of(mockPredictiveAnalyticsData));

    // Set a selectedFleet with mock data
    component.selectedFleet = {
      fleetId: '67890',
      vins: ['VIN1', 'VIN2', 'VIN3'] // Example Vins
    } as any; // Replace 'any' with the actual type if available

    // Call the method
    component.getPredictiveAnalyticsData();

    // Verify that fleetAnalytics has been updated correctly
    expect(component.fleetAnalytics).toEqual([
      {
        'FLEET_MANAGEMENT.DASHBOARD.PARAMS': 'Engine Health',
        'FLEET_MANAGEMENT.DASHBOARD.RAMAINING_LIFE': '456.79',
        'FLEET_MANAGEMENT.DASHBOARD.VEHICLE_COUNT': 3
      },
      {
        'FLEET_MANAGEMENT.DASHBOARD.PARAMS': 'Battery Health',
        'FLEET_MANAGEMENT.DASHBOARD.RAMAINING_LIFE': '234.57',
        'FLEET_MANAGEMENT.DASHBOARD.VEHICLE_COUNT': 3
      }
    ]);

    // Optionally verify that the service method was called with the correct fleetId
    expect(mockFleetResourceService.getPredictiveAnalyticsByFleetIdUsingGET).toHaveBeenCalledWith('67890');
  });



  it('should process distance and trip data correctly, getDistanceTripData', () => {
    // Mock data to return from the service
    const mockTripData = {
      totalDistanceMiles: 1200,
      totalTripCount: 150,
      monthwiseTripDetails: [
        { month: 'Jan', year: '2024', tripCount: 10, distanceInMiles: 300 },
        { month: 'Feb', year: '2024', tripCount: 12, distanceInMiles: 400 }
      ]
    };

    // Configure the mock to return an observable with the mock data
    (mockFleetResourceService.getTripsAndDistanceUsingGET as jasmine.Spy).and.returnValue(of(mockTripData));

    // Set a selectedFleet with mock data
    component.selectedFleet = {
      fleetId: '67890'
    } as any; // Replace 'any' with the actual type if available

    // Call the method
    component.getDistanceTripData();

    // Verify that currentDistance, currentTrips, and multi have been updated correctly
    expect(component.currentDistance).toBe(1200);
    expect(component.currentTrips).toBe(150);
    expect(component.multi).toEqual([
      {
        name: 'Jan 2024',
        series: [
          {
            name: 'Trip Count',
            value: 10
          },
          {
            name: 'Distance',
            value: 300
          }
        ]
      },
      {
        name: 'Feb 2024',
        series: [
          {
            name: 'Trip Count',
            value: 12
          },
          {
            name: 'Distance',
            value: 400
          }
        ]
      }
    ]);

    // Optionally verify that the service method was called with the correct fleetId
    expect(mockFleetResourceService.getTripsAndDistanceUsingGET).toHaveBeenCalledWith('67890');
  });


  it('should process vehicle status data correctly, getVehicleStatusData', () => {
    // Mock data to return from the service
    const mockVehicleStatusData = {
      vehicleStatusParam: {
        activeDuty: 10,
        availableForDuty: 20,
        notAvailableForDuty: 5
      },
      maintainenceStatusParam: {
        upToDate: 15,
        scheduled: 3,
        maintaineneceDue: 2,
        overDue: 1
      }
    };

    // Configure the mock to return an observable with the mock data
    (mockFleetResourceService.getAllVehicleHealthByFleetIdUsingGET as jasmine.Spy).and.returnValue(of(mockVehicleStatusData));

    // Set a selectedFleet with mock data
    component.selectedFleet = {
      fleetId: '12345'
    } as any; // Replace 'any' with the actual type if available

    // Call the method
    component.getVehicleStatusData();

    // Verify that the component's properties have been updated correctly
    expect(component.vehicleStatusActive).toBe(10);
    expect(component.vehicleStatusAvailableForDuty).toBe(20);
    expect(component.vehicleStatusNotAvailable).toBe(5);
    expect(component.maintenanceUpToDate).toBe(15);
    expect(component.maintenanceScheduled).toBe(3);
    expect(component.maintenanceDue).toBe(2);
    expect(component.maintenanceOverDue).toBe(1);

    // Optionally verify that the service method was called with the correct fleetId
    expect(mockFleetResourceService.getAllVehicleHealthByFleetIdUsingGET).toHaveBeenCalledWith('12345');
  });



});

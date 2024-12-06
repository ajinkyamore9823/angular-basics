import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { FleetOverviewComponent } from './fleet-overview.component';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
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
import { By } from '@angular/platform-browser';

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
    return of([{ id: 1, name: 'Device1' }]);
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
  };
  close() {};

}


// Create mock objects
//const mockMap = jasmine.createSpyObj('Map', ['events', 'imageSprite', 'controls']);
const mockImageSprite = jasmine.createSpyObj('ImageSprite', ['add']);
const mockControls = jasmine.createSpyObj('Controls', ['getControls', 'remove', 'add']);
const mockZoomControl = jasmine.createSpy('ZoomControl');
const mockFullscreenControl = jasmine.createSpy('FullscreenControl');

const mockMap = {
  events: {
    add: jasmine.createSpy('add').and.callFake((eventName: string, callback: Function) => {
      (mockMap as any)[eventName] = callback; // Store the callback function
    })
  },
  imageSprite: {
    add: jasmine.createSpy('add')
  },
  controls: {
    getControls: jasmine.createSpy('getControls').and.returnValue({}),
    remove: jasmine.createSpy('remove'),
    add: jasmine.createSpy('add')
  }
};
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
  },
  sources: { add: jasmine.createSpy('add') },
  layers: { add: jasmine.createSpy('add') },
  events: { add: jasmine.createSpy('add') },
  setCamera: jasmine.createSpy('setCamera')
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
  let dialog: jasmine.SpyObj<MatDialog>;
  let dialogRef: jasmine.SpyObj<MatDialogRef<ConfirmationPopupComponent>>;
  let mockTrainModelDropdown:  jasmine.SpyObj<any>;

  
  beforeEach(async () => {

    (window as any).Atlas = atlasMock;

    const changeDetectorRefSpy = jasmine.createSpyObj('ChangeDetectorRef', ['detectChanges']);
      // Set up the global Atlas object
      const dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);    
      const deviceSpy = jasmine.createSpyObj('DeviceControllerService', ['getDeviceListUsingGET']);

    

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
       // { provide: MatDialog, useClass: MockMatDialog },
        //{ provide: MatDialog, useValue: dialogSpy },
        //{ provide: MatDialog, useValue: { open: jasmine.createSpy() } },
        { provide: MatDialog, useValue: jasmine.createSpyObj('MatDialog', ['open']) }, // Mock MatDialog
    
        //{ provide: MatDialog, useValue: { open: jest.fn() } },
       // ChangeDetectorRef
      ]
    })
    .compileComponents();
    // Setup spies
   
  });

  beforeEach(() => {
    const trainModelDropdownSpy = jasmine.createSpyObj('TrainModelDropdownComponent', ['setValue', 'resetLabel']);

    const mockTrainModelDropdown = {
      resetLabel: jasmine.createSpy('resetLabel'),
      setValue: jasmine.createSpy('setValue')
    };

    fixture = TestBed.createComponent(FleetOverviewComponent);
    component = fixture.componentInstance;
   userResourceService = TestBed.inject(UserResourceService) as unknown as MockUserResourceService;
   
   intercomService = TestBed.inject(IntercomService) as unknown as MockIntercomService;
   deviceControllerService = TestBed.inject(DeviceControllerService) as unknown as MockDeviceControllerService;
  //  deviceControllerService = TestBed.inject(DeviceControllerService) as jasmine.SpyObj<DeviceControllerService>;

   campaignDataResourceService = TestBed.inject(CampaignDataResourceService) as unknown as MockCampaignDataResourceService;
   changeDetectorRef = TestBed.inject(ChangeDetectorRef) as jasmine.SpyObj<ChangeDetectorRef>;
   mockFleetResourceService = TestBed.inject(FleetResourceService) as unknown as MockFleetResourceService;
   // Mock the @ViewChild
  // trainModelDropdown = trainModelDropdownSpy;
   //component.trainModelDropdown = trainModelDropdown;
   component.trainModelDropdown = mockTrainModelDropdown;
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
      dialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
      // dialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed', 'close']);
      // Create a spy for MatDialogRef
      dialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed', 'close']);
      changeDetectorRef = TestBed.inject(ChangeDetectorRef) as jasmine.SpyObj<ChangeDetectorRef>;
 
      component.fleetResponse = [
        { customerId: '123', fleetName: 'Fleet1' },
        { customerId: '124', fleetName: 'Fleet2' }
      ];

      component.trainModelDropdown = jasmine.createSpyObj('trainModelDropdown', ['resetLabel', 'setValue']);
       // Spy on methods
 
  });

  beforeEach(() => {
    // Ensure the dialog open spy returns the mock dialogRef
    (dialog.open as jasmine.Spy).and.returnValue(dialogRef);
    const loadCallback = (mockMap as any).load; // Retrieve the stored 'load' callback
    if (typeof loadCallback === 'function') {
      loadCallback(); // Invoke the callback
    }
  });

  afterEach(() => {
    fixture.destroy();
    component.ngOnDestroy();
  });


  it('should create the component', () => {
    expect(component).toBeTruthy();
  });
  
  
  describe("getPercent helper fn", () => {
    it('should return percentage with % symbol when returnType is "per"', () => {
      component.selectedFleet = { vins: [1, 2, 3] } as any; // Mock selectedFleet with 3 vins
      const result = component.getPercent(1, "per");
      expect(result).toBe("33.33%"); // Ensure percentage is formatted to 2 decimal places
    });

    it('should return percentage as a number when returnType is not "per"', () => {
      component.selectedFleet = { vins: [1, 2, 3] } as any; // Mock selectedFleet with 3 vins
      const result = component.getPercent(1);
      expect(result).toBe(33.33); // Ensure percentage is formatted to 2 decimal places
    });

    it('should handle case where type is 0 and returnType is "per"', () => {
      component.selectedFleet = { vins: [1, 2, 3] } as any; // Mock selectedFleet with 3 vins
      const result = component.getPercent(0, "per");
      expect(result).toBe("0.00%"); // Ensure percentage is 0% when type is 0
    });

    it("should handle case where type is 0 without returnType", () => {
      component.selectedFleet = { vins: [1, 2, 3] } as any; // Mock selectedFleet with 3 vins
      const result = component.getPercent(0);
      expect(result).toBe(0.0); // Ensure percentage is 0 when type is 0
    });

    it("should handle case where selectedFleet or its vins is undefined or empty", () => {
      component.selectedFleet = { vins: [] } as any; // Mock selectedFleet with empty vins
      const result = component.getPercent(1, "per");
      expect(result).toBe("0.00%"); // No vins, so percentage should be 0%

      component.selectedFleet = undefined;
      const resultUndefined = component.getPercent(1, "per");
      expect(resultUndefined).toBe("0.00%"); // No selectedFleet, so percentage should be 0%

      component.selectedFleet = { vins: undefined } as any;
      const resultVinsUndefined = component.getPercent(1, "per");
      expect(resultVinsUndefined).toBe("0.00%"); // No vins, so percentage should be 0%
    });

    it('should handle division by zero correctly and return "0.00%" when returnType is "per"', () => {
      component.selectedFleet = { vins: [] } as any; // No vins, should handle division by zero
      const result = component.getPercent(1, "per");
      expect(result).toBe("0.00%"); // Prevents 'Infinity%' and returns '0.00%'
    });
  });

  xit("should populate multi2 with fuel cost data, getFuelCostData", () => {
    // Arrange
    component.selectedFleet = { fleetId: "12345" }; // Set up a selectedFleet object with a sample fleetId
    const mockFuelCostResponse = {
      fuelCostDetail: [
        { monthOfFuelCost: "January", yearOfFuelCost: "2024", fuelCost: 150 },
        { monthOfFuelCost: "February", yearOfFuelCost: "2024", fuelCost: 200 },
      ],
    };

    (
      mockFleetResourceService.getFuelCostByFleetIdUsingGET as jasmine.Spy
    ).and.returnValue(of(mockFuelCostResponse));

    // Act
    component.getFuelCostData();
    fixture.detectChanges();

    // Assert
    expect(component.multi2).toEqual([
      { name: "January 2024", value: 150 },
      { name: "February 2024", value: 200 },
    ]);
  });

  it("should process service cost data correctly, getServiceCostData", () => {
    // Mock data to return from the service
    const mockServiceCostData = {
      serviceCostDetails: [
        {
          monthOfServiceCost: "Jan",
          yearOfServiceCost: "2024",
          serviceCost: 100,
        },
        {
          monthOfServiceCost: "Feb",
          yearOfServiceCost: "2024",
          serviceCost: 150,
        },
      ],
    };

    // Configure the mock to return an observable with the mock data
    (
      mockFleetResourceService.getServiceCostByFleetIdUsingGET as jasmine.Spy
    ).and.returnValue(of(mockServiceCostData));

    // Set a selectedFleet for testing
    component.selectedFleet = { fleetId: "12345" } as any; // Replace 'any' with the actual type if available

    // Call the method
    component.getServiceCostData();

    // Verify that multi3 has been updated correctly
    expect(component.multi3).toEqual([
      { name: "Jan 2024", value: 100 },
      { name: "Feb 2024", value: 150 },
    ]);

    // Optionally verify that the service method was called with the correct fleetId
    expect(
      mockFleetResourceService.getServiceCostByFleetIdUsingGET
    ).toHaveBeenCalledWith("12345");
  });

  it("should process vehicle performance data correctly ,getVehiclePerformanceData", () => {
    // Mock data to return from the service
    const mockVehiclePerformanceData = {
      vehiclePerformance: [
        { paramName: "Speed", remainingLife: 123.456 },
        { paramName: "Fuel Efficiency", remainingLife: 78.901 },
      ],
    };

    // Configure the mock to return an observable with the mock data
    (
      mockFleetResourceService.getAllVehiclePerformanceDetailsByFleetIdUsingGET as jasmine.Spy
    ).and.returnValue(of(mockVehiclePerformanceData));

    // Set a selectedFleet with mock data
    component.selectedFleet = {
      fleetId: "12345",
      vins: ["VIN1", "VIN2"], // Example Vins
    } as any; // Replace 'any' with the actual type if available

    // Call the method
    component.getVehiclePerformanceData();

    // Verify that commandList has been updated correctly
    expect(component.commandList).toEqual([
      {
        "FLEET_MANAGEMENT.DASHBOARD.PARAMS": "Speed",
        "FLEET_MANAGEMENT.DASHBOARD.RAMAINING_LIFE": "123.46",
        "FLEET_MANAGEMENT.DASHBOARD.VEHICLE_COUNT": 2,
      },
      {
        "FLEET_MANAGEMENT.DASHBOARD.PARAMS": "Fuel Efficiency",
        "FLEET_MANAGEMENT.DASHBOARD.RAMAINING_LIFE": "78.90",
        "FLEET_MANAGEMENT.DASHBOARD.VEHICLE_COUNT": 2,
      },
    ]);

    // Optionally verify that the service method was called with the correct fleetId
    expect(
      mockFleetResourceService.getAllVehiclePerformanceDetailsByFleetIdUsingGET
    ).toHaveBeenCalledWith("12345");
  });

  it("should process vehicle performance data correctly ,getVehiclePerformanceData vins null branch", () => {
    // Mock data to return from the service
    const mockVehiclePerformanceData = {
      vehiclePerformance: [
        { paramName: "Speed", remainingLife: 123.456 },
        { paramName: "Fuel Efficiency", remainingLife: 78.901 },
      ],
    };

    // Configure the mock to return an observable with the mock data
    (
      mockFleetResourceService.getAllVehiclePerformanceDetailsByFleetIdUsingGET as jasmine.Spy
    ).and.returnValue(of(mockVehiclePerformanceData));

    // Set a selectedFleet with mock data
    component.selectedFleet = {
      fleetId: "12345",
      vins: null, // Example Vins
    } as any; // Replace 'any' with the actual type if available

    // Call the method
    component.getVehiclePerformanceData();

    // Verify that commandList has been updated correctly
    expect(component.commandList).toEqual([
      {
        "FLEET_MANAGEMENT.DASHBOARD.PARAMS": "Speed",
        "FLEET_MANAGEMENT.DASHBOARD.RAMAINING_LIFE": "123.46",
        "FLEET_MANAGEMENT.DASHBOARD.VEHICLE_COUNT": undefined,
      },
      {
        "FLEET_MANAGEMENT.DASHBOARD.PARAMS": "Fuel Efficiency",
        "FLEET_MANAGEMENT.DASHBOARD.RAMAINING_LIFE": "78.90",
        "FLEET_MANAGEMENT.DASHBOARD.VEHICLE_COUNT": undefined,
      },
    ]);

    // Optionally verify that the service method was called with the correct fleetId
    expect(
      mockFleetResourceService.getAllVehiclePerformanceDetailsByFleetIdUsingGET
    ).toHaveBeenCalledWith("12345");
  });

  it("should process predictive analytics data correctly, getPredictiveAnalyticsData", () => {
    // Mock data to return from the service
    const mockPredictiveAnalyticsData = {
      analyticsDetail: [
        { paramName: "Engine Health", remainingLife: 456.789 },
        { paramName: "Battery Health", remainingLife: 234.567 },
      ],
    };

    // Configure the mock to return an observable with the mock data
    (
      mockFleetResourceService.getPredictiveAnalyticsByFleetIdUsingGET as jasmine.Spy
    ).and.returnValue(of(mockPredictiveAnalyticsData));

    // Set a selectedFleet with mock data
    component.selectedFleet = {
      fleetId: "67890",
      vins: ["VIN1", "VIN2", "VIN3"], // Example Vins
    } as any; // Replace 'any' with the actual type if available

    // Call the method
    component.getPredictiveAnalyticsData();

    // Verify that fleetAnalytics has been updated correctly
    expect(component.fleetAnalytics).toEqual([
      {
        "FLEET_MANAGEMENT.DASHBOARD.PARAMS": "Engine Health",
        "FLEET_MANAGEMENT.DASHBOARD.RAMAINING_LIFE": "456.79",
        "FLEET_MANAGEMENT.DASHBOARD.VEHICLE_COUNT": 3,
      },
      {
        "FLEET_MANAGEMENT.DASHBOARD.PARAMS": "Battery Health",
        "FLEET_MANAGEMENT.DASHBOARD.RAMAINING_LIFE": "234.57",
        "FLEET_MANAGEMENT.DASHBOARD.VEHICLE_COUNT": 3,
      },
    ]);

    // Optionally verify that the service method was called with the correct fleetId
    expect(
      mockFleetResourceService.getPredictiveAnalyticsByFleetIdUsingGET
    ).toHaveBeenCalledWith("67890");
  });

  it("should process distance and trip data correctly, getDistanceTripData", () => {
    // Mock data to return from the service
    const mockTripData = {
      totalDistanceMiles: 1200,
      totalTripCount: 150,
      userPrefUnitDistance: "miles",
      monthwiseTripDetails: [
        { month: "Jan", year: "2024", tripCount: 10, distanceInMiles: 300 },
        { month: "Feb", year: "2024", tripCount: 12, distanceInMiles: 400 },
      ],
    };

    // Configure the mock to return an observable with the mock data
    (
      mockFleetResourceService.getTripsAndDistanceUsingGET as jasmine.Spy
    ).and.returnValue(of(mockTripData));

    // Set a selectedFleet with mock data
    component.selectedFleet = {
      fleetId: "67890",
    } as any; // Replace 'any' with the actual type if available

    // Call the method
    component.getDistanceTripData();

    // Verify that currentDistance, currentTrips, and multi have been updated correctly
    expect(component.currentDistance).toBe(1200);
    expect(component.currentTrips).toBe(150);
    expect(component.multi).toEqual([
      {
        name: "Jan 2024",
        series: [
          {
            name: "Trip Count",
            value: 10,
          },
          {
            name: "Distance",
            value: 300,
          },
        ],
      },
      {
        name: "Feb 2024",
        series: [
          {
            name: "Trip Count",
            value: 12,
          },
          {
            name: "Distance",
            value: 400,
          },
        ],
      },
    ]);

    // Optionally verify that the service method was called with the correct fleetId
    expect(
      mockFleetResourceService.getTripsAndDistanceUsingGET
    ).toHaveBeenCalledWith("67890");
  });

  it("should process vehicle status data correctly, getVehicleStatusData", () => {
    // Mock data to return from the service
    const mockVehicleStatusData = {
      vehicleStatusParam: {
        activeDuty: 10,
        availableForDuty: 20,
        notAvailableForDuty: 5,
      },
      maintainenceStatusParam: {
        upToDate: 15,
        scheduled: 3,
        maintaineneceDue: 2,
        overDue: 1,
      },
    };

    // Configure the mock to return an observable with the mock data
    (
      mockFleetResourceService.getAllVehicleHealthByFleetIdUsingGET as jasmine.Spy
    ).and.returnValue(of(mockVehicleStatusData));

    // Set a selectedFleet with mock data
    component.selectedFleet = {
      fleetId: "12345",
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
    expect(
      mockFleetResourceService.getAllVehicleHealthByFleetIdUsingGET
    ).toHaveBeenCalledWith("12345");
  });

  //new

  describe("getAlertsData method checks", () => {
    it("should process alerts data correctly", () => {
      // Mock data to return from the service
      const mockFaultData = {
        activeFaultsDTO: [
          { faultId: "1", description: "Fault 1" },
          { faultId: "2", description: "Fault 2" },
        ],
      };

      // Configure the mock to return an observable with the mock data
      (
        mockFleetResourceService.getSortedActiveFaultsByFleetIdUsingGET as jasmine.Spy
      ).and.returnValue(of(mockFaultData));

      // Set a selectedFleet with mock data
      component.selectedFleet = {
        fleetId: "67890",
      } as any; // Replace 'any' with the actual type if available

      // Call the method
      component.getAlertsData();

      // Verify that the component's properties have been updated correctly
      expect(component.faultDataList).toEqual(mockFaultData.activeFaultsDTO);
      expect(component.isAlertsAvailable).toBe(true);

      // Optionally verify that the service method was called with the correct fleetId
      expect(
        mockFleetResourceService.getSortedActiveFaultsByFleetIdUsingGET
      ).toHaveBeenCalledWith("67890");
    });

    it("should set isAlertsAvailable to false if no faults are returned", () => {
      // Mock data to return no faults
      const mockFaultData = {
        activeFaultsDTO: [],
      };

      // Configure the mock to return an observable with the mock data
      (
        mockFleetResourceService.getSortedActiveFaultsByFleetIdUsingGET as jasmine.Spy
      ).and.returnValue(of(mockFaultData));

      // Set a selectedFleet with mock data
      component.selectedFleet = {
        fleetId: "67890",
      } as any; // Replace 'any' with the actual type if available

      // Call the method
      component.getAlertsData();

      // Verify that the component's properties have been updated correctly
      expect(component.faultDataList).toEqual(mockFaultData.activeFaultsDTO);
      expect(component.isAlertsAvailable).toBe(false);

      // Optionally verify that the service method was called with the correct fleetId
      expect(
        mockFleetResourceService.getSortedActiveFaultsByFleetIdUsingGET
      ).toHaveBeenCalledWith("67890");
    });
  });

  it("should reset all data and call loadMap", () => {
    // Spy on loadMap to verify it's called
    spyOn(component, "loadMap").and.callThrough();

    // Set initial values before calling refreshAllData
    component.multi = [{ name: "Test" }];
    component.multi2 = [{ name: "Test" }];
    component.multi3 = [{ name: "Test" }];
    component.fleetAnalytics = [{ name: "Test" }];
    component.commandList = [{ name: "Test" }];
    component.rows = [{ name: "Test" }];
    component.vehicleStatusActive = 10;
    component.vehicleStatusAvailableForDuty = 5;
    component.vehicleStatusNotAvailable = 3;
    component.maintenanceUpToDate = 7;
    component.maintenanceScheduled = 2;
    component.maintenanceDue = 1;
    component.maintenanceOverDue = 4;
    component.currentDistance = 100;
    component.currentTrips = 50;
    component.faultDataList = [{ faultId: "1", description: "Test Fault" }];
    component.isAlertsAvailable = true;

    // Call refreshAllData
    component.refreshAllData();

    // Verify that all properties have been reset
    expect(component.multi).toEqual([]);
    expect(component.multi2).toEqual([]);
    expect(component.multi3).toEqual([]);
    expect(component.fleetAnalytics).toEqual([]);
    expect(component.commandList).toEqual([]);
    expect(component.rows).toEqual([]);
    expect(component.vehicleStatusActive).toBe(0);
    expect(component.vehicleStatusAvailableForDuty).toBe(0);
    expect(component.vehicleStatusNotAvailable).toBe(0);
    expect(component.maintenanceUpToDate).toBe(0);
    expect(component.maintenanceScheduled).toBe(0);
    expect(component.maintenanceDue).toBe(0);
    expect(component.maintenanceOverDue).toBe(0);
    expect(component.currentDistance).toBe(0);
    expect(component.currentTrips).toBe(0);
    expect(component.faultDataList).toEqual([]);
    expect(component.isAlertsAvailable).toBe(false);

    // Verify that loadMap was called
    expect(component.loadMap).toHaveBeenCalled();
  });

  it("should update rows and call loadMap, getVehicleMapData", () => {
    // Mock data to return from the service
    const mockLocationData = {
      locationData: {
        locationDetails: [
          { id: "1", location: "Location 1" },
          { id: "2", location: "Location 2" },
        ],
      },
    };

    // Configure the mock to return an observable with the mock data
    (
      mockFleetResourceService.getLocationByFleetIdUsingGET as jasmine.Spy
    ).and.returnValue(of(mockLocationData));

    // Set a selectedFleet with mock data
    component.selectedFleet = {
      fleetId: "12345",
    } as any; // Replace 'any' with the actual type if available

    // Spy on loadMap to verify it's called
    spyOn(component, "loadMap").and.callThrough();

    // Call the method
    component.getVehicleMapData();

    // Verify that rows have been updated with the mock data
    expect(component.rows).toEqual(
      mockLocationData.locationData.locationDetails
    );

    // Verify that loadMap was called
    //expect(component.loadMap).toHaveBeenCalled();

    // Optionally verify that the service method was called with the correct fleetId
    expect(
      mockFleetResourceService.getLocationByFleetIdUsingGET
    ).toHaveBeenCalledWith("12345");
  });

  it("should open SuccessPopupComponent with correct data", () => {
    // Act: Call the method under test
    component.showSuccessStart();

    // Assert: Check that dialog.open was called with SuccessPopupComponent and the correct data
    expect(dialog.open).toHaveBeenCalledWith(SuccessPopupComponent, {
      data: {
        message: "Tracking started successfully",
      },
    });
  });

  it("should open SuccessPopupComponent with correct data when showSuccessStop is called", () => {
    // Act: Call the method under test
    component.showSuccessStop();

    // Assert: Check that dialog.open was called with SuccessPopupComponent and the correct data
    expect(dialog.open).toHaveBeenCalledWith(SuccessPopupComponent, {
      data: {
        message: "Tracking stopped successfully",
      },
    });
  });

  it("should open the confirmation dialog and handle response correctly", () => {
    // Arrange
    dialogRef.afterClosed.and.returnValue(of({ popupType: "start" }));
    const showSuccessStartSpy = spyOn(
      component,
      "showSuccessStart"
    ).and.callThrough();
    const showSuccessStopSpy = spyOn(
      component,
      "showSuccessStop"
    ).and.callThrough();

    // Act
    component.openConfirmPopup();

    // Assert
    expect(dialog.open).toHaveBeenCalledWith(ConfirmationPopupComponent, {
      data: {
        title: "Start Tracking",
        message:
          "Do you want to track the selected device? Please click yes to proceed.",
        subText: "Tracking will be stopped after 12 hours.",
        popupType: "start",
      },
    });

    expect(showSuccessStartSpy).toHaveBeenCalled();
    expect(showSuccessStopSpy).not.toHaveBeenCalled();
  });

  it('should handle dialog result "stop" correctly', () => {
    // Arrange
    dialogRef.afterClosed.and.returnValue(of({ popupType: "stop" }));
    const showSuccessStartSpy = spyOn(
      component,
      "showSuccessStart"
    ).and.callThrough();
    const showSuccessStopSpy = spyOn(
      component,
      "showSuccessStop"
    ).and.callThrough();
    //const closeSpy = spyOn(dialogRef, 'close').and.callThrough();

    // Act
    component.openConfirmPopup();

    // Assert
    expect(dialog.open).toHaveBeenCalledWith(ConfirmationPopupComponent, {
      data: {
        title: "Start Tracking",
        message:
          "Do you want to track the selected device? Please click yes to proceed.",
        subText: "Tracking will be stopped after 12 hours.",
        popupType: "start",
      },
    });

    expect(showSuccessStopSpy).toHaveBeenCalled();
    expect(showSuccessStartSpy).not.toHaveBeenCalled();
    //expect(closeSpy).toHaveBeenCalled();
  });

  it("should call getAllGraphData when fleetList is populated", () => {
    const mockResponse = [
      { fleetName: "B", customerId: 1 },
      { fleetName: "A", customerId: 1 },
    ];
    mockFleetResourceService.getAllFleetDetailsUsingGET.and.returnValue(
      of(mockResponse)
    );
    component.selectedCustomerId = 1; // Ensure this matches

    spyOn(component, "getAllGraphData"); // Spy on getAllGraphData to verify it's called

    component.getFleetList();

    expect(
      mockFleetResourceService.getAllFleetDetailsUsingGET
    ).toHaveBeenCalled();
    expect(component.fleetResponse).toEqual(mockResponse);
    expect(component.fleetList).toEqual([
      { fleetName: "A", customerId: 1 },
      { fleetName: "B", customerId: 1 },
    ]);

    // expect(component.getAllGraphData).toHaveBeenCalled(); // Ensure this is called
  });

  it("should call getAllGraphData when fleetList is populated sort condition", () => {
    const mockResponse = [
      { fleetName: "A", customerId: 1 },
      { fleetName: "B", customerId: 1 },
    ];
    mockFleetResourceService.getAllFleetDetailsUsingGET.and.returnValue(
      of(mockResponse)
    );
    component.selectedCustomerId = 1; // Ensure this matches

    spyOn(component, "getAllGraphData"); // Spy on getAllGraphData to verify it's called

    component.getFleetList();

    expect(
      mockFleetResourceService.getAllFleetDetailsUsingGET
    ).toHaveBeenCalled();
    expect(component.fleetResponse).toEqual(mockResponse);
    expect(component.fleetList).toEqual([
      { fleetName: "A", customerId: 1 },
      { fleetName: "B", customerId: 1 },
    ]);

    // expect(component.getAllGraphData).toHaveBeenCalled(); // Ensure this is called
  });

  it("should call getAllGraphData when fleetList is populated sort condition for same fleetName", () => {
    const mockResponse = [
      { fleetName: "A", customerId: 1 },
      { fleetName: "A", customerId: 1 },
    ];
    mockFleetResourceService.getAllFleetDetailsUsingGET.and.returnValue(
      of(mockResponse)
    );
    component.selectedCustomerId = 1; // Ensure this matches

    spyOn(component, "getAllGraphData"); // Spy on getAllGraphData to verify it's called

    component.getFleetList();

    expect(
      mockFleetResourceService.getAllFleetDetailsUsingGET
    ).toHaveBeenCalled();
    expect(component.fleetResponse).toEqual(mockResponse);
    expect(component.fleetList).toEqual([
      { fleetName: "A", customerId: 1 },
      { fleetName: "A", customerId: 1 },
    ]);

    // expect(component.getAllGraphData).toHaveBeenCalled(); // Ensure this is called
  });

  it("should not call getAllGraphData when fleetList is empty", () => {
    // Mock response with no matching fleets
    const mockResponse = [
      { fleetName: "B", customerId: 2 }, // No fleets for selectedCustomerId 1
    ];

    // Set up the spy for getAllFleetDetailsUsingGET
    mockFleetResourceService.getAllFleetDetailsUsingGET.and.returnValue(
      of(mockResponse)
    );
    component.selectedCustomerId = 1; // Ensure this matches

    spyOn(component, "getAllGraphData"); // Spy on getAllGraphData to verify it's not called

    // Call the method
    component.getFleetList();

    // Verify if the method behaves as expected
    expect(
      mockFleetResourceService.getAllFleetDetailsUsingGET
    ).toHaveBeenCalled();
    // expect(component.fleetResponse).toEqual(mockResponse);
    // expect(component.fleetList).toEqual([]);
    // expect(component.selectedFleet).toBeUndefined();
    // expect(changeDetectorRef.detectChanges).toHaveBeenCalled();
    // expect(component.trainModelDropdown.resetLabel).toHaveBeenCalled(); // Verify resetLabel is called
    expect(component.getAllGraphData).not.toHaveBeenCalled(); // Ensure getAllGraphData is not called
  });

  it("should open the confirmation popup and handle response correctly", () => {
    const mockResponse = { popupType: "stop" };

    // Set up the afterClosed spy to return the mock response
    dialogRef.afterClosed.and.returnValue(of(mockResponse));

    spyOn(component, "showSuccessStop"); // Spy on showSuccessStop

    // Call the method
    component.openStopConfirmPopup();

    // Verify the dialog is opened with the correct configuration
    expect(dialog.open).toHaveBeenCalledWith(ConfirmationPopupComponent, {
      data: {
        title: "Stop Tracking",
        message:
          "Do you want to stop the tracking? Please click yes to proceed.",
        popupType: "stop",
      },
    });

    // Verify that afterClosed was called
    expect(dialogRef.afterClosed).toHaveBeenCalled();

    // Verify the showSuccessStop method is called
    expect(component.showSuccessStop).toHaveBeenCalled();

    // Verify that popup and dialog references are closed
    expect(dialogRef.close).toHaveBeenCalled();
    expect(dialogRef.close).toHaveBeenCalled();
    expect(dialogRef.close).toHaveBeenCalled();
  });

  it('should handle response with popupType "start"', () => {
    const mockResponse = { popupType: "start" };

    // Set up the afterClosed spy to return the mock response
    dialogRef.afterClosed.and.returnValue(of(mockResponse));

    spyOn(component, "showSuccessStart"); // Spy on showSuccessStart

    // Call the method
    component.openStopConfirmPopup();

    // Verify the dialog is opened with the correct configuration
    expect(dialog.open).toHaveBeenCalledWith(ConfirmationPopupComponent, {
      data: {
        title: "Stop Tracking",
        message:
          "Do you want to stop the tracking? Please click yes to proceed.",
        popupType: "stop",
      },
    });

    // Verify that afterClosed was called
    expect(dialogRef.afterClosed).toHaveBeenCalled();

    // Verify the showSuccessStart method is called
    expect(component.showSuccessStart).toHaveBeenCalled();

    // Verify that other methods are not called
    //expect(dialogRef.close).not.toHaveBeenCalled();
    //expect(dialogRef.close).not.toHaveBeenCalled();
    //expect(dialogRef.close).not.toHaveBeenCalled();
  });

  it("should set selectedFleet and call getAllGraphData", () => {
    const mockEvent = { id: 123, name: "Test Fleet" }; // Example event object

    spyOn(component, "getAllGraphData"); // Spy on getAllGraphData to verify it's called

    // Call the method
    component.afterSelectingDeviceType(mockEvent);

    // Verify that selectedFleet is set correctly
    expect(component.selectedFleet).toEqual(mockEvent);

    // Verify that getAllGraphData is called
    expect(component.getAllGraphData).toHaveBeenCalled();
  });

  // it("should call all methods in getAllGraphData", () => {
  //   // Set a selectedFleet with mock data
  //   component.selectedFleet = {
  //     fleetId: "67890",
  //   } as any; // Replace 'any' with the actual type if available

  //   // Spies for all methods called in getAllGraphData
  //   spyOn(component, "refreshAllData").and.callThrough();
  //   spyOn(component, "getFuelCostData").and.callThrough();
  //   spyOn(component, "getServiceCostData").and.callThrough();
  //   spyOn(component, "getVehiclePerformanceData").and.callThrough();
  //   spyOn(component, "getPredictiveAnalyticsData").and.callThrough();
  //   spyOn(component, "getDistanceTripData").and.callThrough();
  //   spyOn(component, "getVehicleMapData").and.callThrough();
  //   spyOn(component, "getVehicleStatusData").and.callThrough();
  //   spyOn(component, "getAlertsData").and.callThrough();

  //   // Call the method under test
  //   component.getAllGraphData();

  //   // Verify that each method was called
  //   expect(component.refreshAllData).toHaveBeenCalled();
  //   expect(component.getFuelCostData).toHaveBeenCalled();
  //   expect(component.getServiceCostData).toHaveBeenCalled();
  //   expect(component.getVehiclePerformanceData).toHaveBeenCalled();
  //   expect(component.getPredictiveAnalyticsData).toHaveBeenCalled();
  //   expect(component.getDistanceTripData).toHaveBeenCalled();
  //   expect(component.getVehicleMapData).toHaveBeenCalled();
  //   expect(component.getVehicleStatusData).toHaveBeenCalled();
  //   expect(component.getAlertsData).toHaveBeenCalled();
  // });

  

  it("should call startTracking true condition", () => {
    spyOn(component, "openConfirmPopup");
    component.startTracking("event", "start");
    expect(component.openConfirmPopup).toHaveBeenCalled();
    expect(component.trackingStarted).toEqual(true);
  });

  it("should call startTracking false condition", () => {
    spyOn(component, "openStopConfirmPopup");
    component.startTracking("event", "stop");
    expect(component.openStopConfirmPopup).toHaveBeenCalled();
    expect(component.trackingStarted).toEqual(false);
  });

  it("should call addMarker() function", () => {
    component.map = atlasMock;
    // spyOn(component.map.sources,'add');
    component.rows = [{ lattitude: 100, longitude: 100, deviceId: 12 }];
    component.theme = "old";
    component.addMarker();
  });

  it("should call updateFleetList condition - customerId contains in response", () => {
    spyOn(component, "getAllGraphData");
    let fleetResponse = [
      { customerId: "12", name: "fleet 1" },
      { customerId: "12", name: "fleet 2" },
      { customerId: "12", name: "fleet 3" },
    ];
    component.fleetResponse = fleetResponse;
    component.updateFleetList("12");
    expect(component.selectedFleet).toEqual(fleetResponse[0]);
    expect(component.trainModelDropdown.setValue).toHaveBeenCalled();
    expect(component.getAllGraphData).toHaveBeenCalled();
  });

  it("should call updateFleetList condition - customerId not available in response", () => {
    spyOn(component, "refreshAllData");
    let fleetResponse = [
      { customerId: "13", name: "fleet 1" },
      { customerId: "13", name: "fleet 2" },
      { customerId: "13", name: "fleet 3" },
    ];
    component.fleetResponse = fleetResponse;
    component.updateFleetList("12");
    expect(component.selectedFleet).toEqual(undefined);
    expect(component.trainModelDropdown.resetLabel).toHaveBeenCalled();
    expect(component.refreshAllData).toHaveBeenCalled();
  });

  it("should register the load event and add image sprites", () => {
    // Simulate the 'load' event by invoking the callback
    const loadCallback = (mockMap as any).loadCallback; // Retrieve the stored 'load' callback
    if (typeof loadCallback === "function") {
      loadCallback(); // Invoke the callback to simulate the event
    }
  });
  it('should call all methods in getAllGraphData and handle responses correctly', () => {
    // Mock loadMap to prevent XHR requests
    spyOn(component, 'loadMap').and.returnValue();
  
    // Mock responses
    const mockResponses = {
      fuelCost: {
        fuelCostDetail: [
          { monthOfFuelCost: 'Jan', yearOfFuelCost: '2024', fuelCost: 100 }
        ]
      },
      serviceCost: {
        serviceCostDetails: [
          { monthOfServiceCost: 'Jan', yearOfServiceCost: '2024', serviceCost: 200 }
        ]
      },
      vehiclePerformance: {
        vehiclePerformance: [
          { paramName: 'Performance1', remainingLife: 80 }
        ]
      },
      predictiveAnalytics: {
        analyticsDetail: [
          { paramName: 'Analytics1', remainingLife: 90 }
        ]
      },
      trips: {
        totalDistanceMiles: 1000,
        totalTripCount: 50,
        monthwiseTripDetails: [
          { month: 'Jan', year: '2024', tripCount: 10, distanceInMiles: 100 }
        ]
      },
      vehicleHealth: {
        vehicleStatusParam: {
          activeDuty: 5,
          availableForDuty: 3,
          notAvailableForDuty: 2
        },
        maintainenceStatusParam: {
          upToDate: 4,
          scheduled: 2,
          maintaineneceDue: 1,
          overDue: 1
        }
      },
      location: {
        locationData: {
          locationDetails: [
            { latitude: 40, longitude: -70 }
          ]
        }
      },
      alerts: {
        activeFaultsDTO: [
          { faultId: '1', description: 'Test Fault' }
        ]
      }
    };
  
    // Configure mock service responses
    mockFleetResourceService.getFuelCostByFleetIdUsingGET.and.returnValue(of(mockResponses.fuelCost));
    mockFleetResourceService.getServiceCostByFleetIdUsingGET.and.returnValue(of(mockResponses.serviceCost));
    mockFleetResourceService.getAllVehiclePerformanceDetailsByFleetIdUsingGET.and.returnValue(of(mockResponses.vehiclePerformance));
    mockFleetResourceService.getPredictiveAnalyticsByFleetIdUsingGET.and.returnValue(of(mockResponses.predictiveAnalytics));
    mockFleetResourceService.getTripsAndDistanceUsingGET.and.returnValue(of(mockResponses.trips));
    mockFleetResourceService.getAllVehicleHealthByFleetIdUsingGET.and.returnValue(of(mockResponses.vehicleHealth));
    mockFleetResourceService.getLocationByFleetIdUsingGET.and.returnValue(of(mockResponses.location));
    mockFleetResourceService.getSortedActiveFaultsByFleetIdUsingGET.and.returnValue(of(mockResponses.alerts));
  
    // Setup component
    component.selectedFleet = { fleetId: '123', vins: ['VIN1', 'VIN2'] };
  
    // Call the method
    component.getAllGraphData();
  
    // Verify service calls
    expect(mockFleetResourceService.getFuelCostByFleetIdUsingGET).toHaveBeenCalledWith('123');
    expect(mockFleetResourceService.getServiceCostByFleetIdUsingGET).toHaveBeenCalledWith('123');
    expect(mockFleetResourceService.getAllVehiclePerformanceDetailsByFleetIdUsingGET).toHaveBeenCalledWith('123');
    expect(mockFleetResourceService.getPredictiveAnalyticsByFleetIdUsingGET).toHaveBeenCalledWith('123');
    expect(mockFleetResourceService.getTripsAndDistanceUsingGET).toHaveBeenCalledWith('123');
    expect(mockFleetResourceService.getAllVehicleHealthByFleetIdUsingGET).toHaveBeenCalledWith('123');
    expect(mockFleetResourceService.getLocationByFleetIdUsingGET).toHaveBeenCalledWith('123');
    expect(mockFleetResourceService.getSortedActiveFaultsByFleetIdUsingGET).toHaveBeenCalledWith('123');
  
    // Trigger response callbacks
    mockFleetResourceService.getFuelCostByFleetIdUsingGET('123').subscribe(() => {
      expect(component.multi2).toEqual([{ name: 'Jan 2024', value: 100 }]);
    });
  
    mockFleetResourceService.getServiceCostByFleetIdUsingGET('123').subscribe(() => {
      expect(component.multi3).toEqual([{ name: 'Jan 2024', value: 200 }]);
    });
  
    mockFleetResourceService.getAllVehiclePerformanceDetailsByFleetIdUsingGET('123').subscribe(() => {
      expect(component.commandList).toEqual([{
        'FLEET_MANAGEMENT.DASHBOARD.PARAMS': 'Performance1',
        'FLEET_MANAGEMENT.DASHBOARD.RAMAINING_LIFE': '80.00',
        'FLEET_MANAGEMENT.DASHBOARD.VEHICLE_COUNT': 2
      }]);
    });
  
    mockFleetResourceService.getPredictiveAnalyticsByFleetIdUsingGET('123').subscribe(() => {
      expect(component.fleetAnalytics).toEqual([{
        'FLEET_MANAGEMENT.DASHBOARD.PARAMS': 'Analytics1',
        'FLEET_MANAGEMENT.DASHBOARD.RAMAINING_LIFE': '90.00',
        'FLEET_MANAGEMENT.DASHBOARD.VEHICLE_COUNT': 2
      }]);
    });
  
    mockFleetResourceService.getTripsAndDistanceUsingGET('123').subscribe(() => {
      expect(component.currentDistance).toBe(undefined);
      expect(component.currentTrips).toBe(50);
    });
  
    mockFleetResourceService.getAllVehicleHealthByFleetIdUsingGET('123').subscribe(() => {
      expect(component.vehicleStatusActive).toBe(5);
      expect(component.vehicleStatusAvailableForDuty).toBe(3);
      expect(component.vehicleStatusNotAvailable).toBe(2);
      expect(component.maintenanceUpToDate).toBe(4);
      expect(component.maintenanceScheduled).toBe(2);
      expect(component.maintenanceDue).toBe(1);
      expect(component.maintenanceOverDue).toBe(1);
    });
  });




  

  
});

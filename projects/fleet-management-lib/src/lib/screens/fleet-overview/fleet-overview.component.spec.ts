import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { FleetOverviewComponent } from './fleet-overview.component';
import { MatDialog } from '@angular/material/dialog';
import { ChangeDetectorRef } from '@angular/core';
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
      component.loadMap();
      fixture.detectChanges();
  
      // Save the event handlers
      (component as any).eventHandlers = eventHandlers;
  });

  afterEach(() => {
    fixture.destroy();
  });


  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  xit('should initialize the map', () => {
    // Spy on the console to capture output for debugging if needed
    spyOn(console, 'log');

    // Call the loadMap method
    component.loadMap();

    // Check if the Map constructor was called
    expect(atlasMock.Map).toHaveBeenCalled();

    // Debugging: Check what arguments were passed to the constructor
    const mapArgs = atlasMock.Map.calls.mostRecent().args;
    console.log('Map constructor arguments:', mapArgs);

    // Verify that the map instance is created
    expect(component.map).toBeDefined();
    expect(component.map).toBe(mockMap);
  });

  xit('should add image sprites when map load event is triggered', () => {
    // Simulate the 'load' event
    const loadHandler = (mockMap.events.add as jasmine.Spy).calls.mostRecent().args[1];
    if (loadHandler) {
      loadHandler(); // Trigger the load event
    }

    // Check that image sprites are added
    expect(mockImageSprite.add).toHaveBeenCalledWith('green-vehicle-icon', 'assets/img/icon/connectedvehicle.svg');
    expect(mockImageSprite.add).toHaveBeenCalledWith('red-vehicle-icon', 'assets/img/icon/notinoperationvehicle.svg');
    expect(mockImageSprite.add).toHaveBeenCalledWith('orange-vehicle-icon', 'assets/img/icon/faultyvehicle.svg');
    expect(mockImageSprite.add).toHaveBeenCalledWith('grey-vehicle-icon', 'assets/img/icon/disconnectedvehicle.svg');
    expect(mockImageSprite.add).toHaveBeenCalledWith('blue-vehicle-icon', 'assets/img/icon/activeVehicle.svg');
  });

  xit('should add controls when map ready event is triggered', () => {
    // Simulate the 'ready' event
    const readyHandler = (mockMap.events.add as jasmine.Spy).calls.mostRecent().args[1];
    if (readyHandler) {
      readyHandler(); // Trigger the ready event
    }

    // Check that controls are added
    expect(mockControls.remove).toHaveBeenCalledWith([]);
    expect(mockControls.add).toHaveBeenCalledWith(mockZoomControl, {
      position: atlasMock.ControlPosition.BottomLeft
    });
    expect(mockControls.add).toHaveBeenCalledWith(mockFullscreenControl, {
      position: atlasMock.ControlPosition.BottomLeft
    });

    // Verify addMarker method is called
    expect(component.addMarker).toHaveBeenCalled();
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

});

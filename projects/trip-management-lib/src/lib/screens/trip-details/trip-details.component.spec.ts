import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TripDetailsComponent } from './trip-details.component';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { TrackVehicleControllerService, TripSessionControllerService, VehicleResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import * as moment from 'moment';

// Mock classes
class MockRouter {
  navigate = jasmine.createSpy('navigate');
}

class MockTripSessionControllerService {
  getAllTrackingSessionsUsingGET = jasmine.createSpy('getAllTrackingSessionsUsingGET').and.returnValue(of([]));
}

class MockTrackVehicleControllerService {
  getAllLocationsForVehicleSessionUsingGET = jasmine.createSpy('getAllLocationsForVehicleSessionUsingGET').and.returnValue(of([]));
  getVehicleAdtnlDetailsUsingGET = jasmine.createSpy('getVehicleAdtnlDetailsUsingGET').and.returnValue(of({}));
  getTrackingSessionsForVehicleUsingGET = jasmine.createSpy('getTrackingSessionsForVehicleUsingGET').and.returnValue(of({}));
}

class MockVehicleResourceService {
  getVehicleUsingGET = jasmine.createSpy('getVehicleUsingGET').and.returnValue(of([]));
}

class MockIntercomService {
  setSelectedModule = jasmine.createSpy('setSelectedModule');
  getPersist = jasmine.createSpy('getPersist').and.returnValue({});
  setPersist = jasmine.createSpy('setPersist');
}

describe('TripDetailsComponent', () => {
  let component: TripDetailsComponent;
  let fixture: ComponentFixture<TripDetailsComponent>;
  let router: MockRouter;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TripDetailsComponent],
      providers: [
        TranslateService,
        { provide: Router, useClass: MockRouter },
        { provide: TripSessionControllerService, useClass: MockTripSessionControllerService },
        { provide: TrackVehicleControllerService, useClass: MockTrackVehicleControllerService },
        { provide: VehicleResourceService, useClass: MockVehicleResourceService },
        { provide: IntercomService, useClass: MockIntercomService }
      ],
      imports: [
        TranslateModule.forRoot()
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TripDetailsComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router) as unknown as MockRouter;

    // Reset all spies before each test
    TestBed.resetTestingModule();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call getToFromDates on ngOnInit', () => {
    spyOn(component, 'getToFromDates');
    component.ngOnInit();
    expect(component.getToFromDates).toHaveBeenCalled();
  });

  it('should set selectedVehicle and update listOptions on ngOnInit', () => {
    const mockResponse = [{ vehicleId: 1 }];
    (component.tripSessionControllerService.getAllTrackingSessionsUsingGET as jasmine.Spy).and.returnValue(of(mockResponse));
    component.ngOnInit();
    expect(component.getIntercomService().setPersist).toHaveBeenCalledWith('selectedVehicle1', component.selectedTrip);
    expect(component.listOptions.list).toEqual(mockResponse);
  });

  it('should handle errors in loadMap', () => {
    const vehicleId = 1;
    const selectedTripDetails = { trackingSessionId: '123' };
    (component.trackVehicleControllerService.getAllLocationsForVehicleSessionUsingGET as jasmine.Spy).and.returnValue(throwError('Error'));
    
    component.loadMap(vehicleId, selectedTripDetails);
    
    expect(component.routeArr).toEqual([]);
  });

  it('should redirect to driver score screen', () => {
    component.redirectToDriverscoreScreen();
    expect(router.navigate).toHaveBeenCalledWith(['/screens/driver-mgmt/driver-monitoring']);
  });

  it('should update selectedTrip and call getTripSessions on onSelectItem', () => {
    const event = { vehicleId: '1' };
    const vehicleResponse = [{ vehicleId: '1', vin: 'vin123' }];
    const additionalDetailsResponse = { friendlyName: 'Vehicle Name', licenceNo: 'ABC123' };

    (component.vehicleResourceService.getVehicleUsingGET as jasmine.Spy).and.returnValue(of(vehicleResponse));
    (component.trackVehicleControllerService.getVehicleAdtnlDetailsUsingGET as jasmine.Spy).and.returnValue(of(additionalDetailsResponse));
    
    spyOn(component, 'getTripSessions');
    
    component.onSelectItem(event);

    expect(component.vehicleResourceService.getVehicleUsingGET).toHaveBeenCalledWith('1');
    expect(component.getTripSessions).toHaveBeenCalled();
    expect(component.selectedTrip).toEqual(vehicleResponse[0]);
    expect(component.trackVehicleControllerService.getVehicleAdtnlDetailsUsingGET).toHaveBeenCalledWith('vin123');
  });

  it('should update activeSlide when afterTabSelected is called', () => {
    const newLabel = 'Details';
    component.afterTabSelected(newLabel);
    expect(component.activeSlide).toBe(newLabel);
  });

  it('should correctly populate fSpeedArr in getSpeedPoint', () => {
    const mockArray = [
      { speed: 10 },
      { speed: 20 },
      { speed: 30 }
    ];
    component.selectedTrip = { vehicleId: 'vehicle123' };

    component.getSpeedPoint(mockArray);

    const expectedSpeedArr = [
      {
        name: 'vehicle123',
        series: [
          { value: 10, name: 1 },
          { value: 20, name: 2 },
          { value: 30, name: 3 }
        ]
      }
    ];

    expect(component.fSpeedArr).toEqual(expectedSpeedArr);
  });

  it('should call createMarker and setAttributes for each path element', () => {
    const mockChart = {
      chartElement: {
        nativeElement: {
          getElementsByClassName: jasmine.createSpy().and.callFake((className: string) => {
            if (className === 'area-series') {
              return [
                {
                  getAttribute: jasmine.createSpy().and.returnValue('red'),
                  getElementsByTagName: jasmine.createSpy().and.returnValue([{}])
                },
                {
                  getAttribute: jasmine.createSpy().and.returnValue('blue'),
                  getElementsByTagName: jasmine.createSpy().and.returnValue([{}])
                }
              ] as any;
            }
            return [];
          })
        }
      }
    };

    spyOn(component, 'createMarker');
    spyOn(component, 'setAttributes');

    component.showDots(mockChart);

    const paths = mockChart.chartElement.nativeElement.getElementsByClassName('area-series');
    const colors = mockChart.chartElement.nativeElement.getElementsByClassName('area-series');

    for (let index = 0; index < paths.length; index++) {
      const pathElement = paths[index].getElementsByTagName('path')[0];
      const expectedAttributes = {
        'marker-start': `url(#dot${index})`,
        'marker-mid': `url(#dot${index})`,
        'marker-end': `url(#dot${index})`
      };

      expect(component.createMarker).toHaveBeenCalledWith(mockChart, colors[index].getAttribute('ng-reflect-fill'), index);
      expect(component.setAttributes).toHaveBeenCalledWith(pathElement, expectedAttributes);
    }
  });

  it('should set fromDate and toDate correctly when timeSpan is not "month" or "week"', () => {
    const timeSpan = 'day'; // any value other than 'month' or 'week'
    const currentDate = moment().utc();
    const expectedFromDate = currentDate.format('YYYY-MM-DD 00:00:00');
    const expectedToDate = currentDate.format('YYYY-MM-DD HH:mm:ss');

    component.getToFromDates(timeSpan);

    expect(component.fromDate).toBe(expectedFromDate);
    expect(component.toDate).toBe(expectedToDate);
  });


  it("Test for API getTripSessions with Success", () => {
    const selectedVehicle = { vehicleId: "1" };
    const mocksession: any = {
      vehicle: 123,
      content: [
        {
          trackingSessionId: 123,
          distance: "100.00",
          durationHours: 1,
          avgSpeed: 40,
          sessionStatus: "COMPLETED",
          sessionStartedAt: "Jan 1, 1970, 5:29:57 am",
          sessionEndedAt: "Jan 1, 1970, 5:29:57 am",
          fuelConsumption: 20,
          alerts: 4,
          driverName: "abc",
          tripScore: 9,
          stops: 1,
        },
      ],
    };
    const mockTrackSession = [
      {
        "Distance in Km": "100.00",
        "Duration in Hrs": 1,
        "Avg Speed kph": 40,
        trackingSessionId: 123,
        Status: "COMPLETED",
        "Start Time": moment("Jan 1, 1970, 5:29:57 am").format(
          "MMM D, YYYY, h:mm:ss a"
        ),
        "End Time": moment("Jan 1, 1970, 5:29:57 am").format(
          "MMM D, YYYY, h:mm:ss a"
        ),
        FuelConsumption: "20.55",
        Alerts: 4,
        "Driver Name": "abc",
        "Overall trip score": 9,
        DriverId: 2,
        MaxSpeed: 90,
      },
    ];
    component.selectedTrip = selectedVehicle;

    const getTripSessionsSpy = spyOn(
      component,
      "getTripSessions"
    ).and.callThrough();
    (
      component.trackVehicleControllerService
        .getTrackingSessionsForVehicleUsingGET as jasmine.Spy
    ).and.returnValue(of(mocksession));
    component.getTripSessions();

    expect(getTripSessionsSpy).toHaveBeenCalled();
    expect(
      component.trackVehicleControllerService
        .getTrackingSessionsForVehicleUsingGET
    ).toHaveBeenCalledWith(
      selectedVehicle.vehicleId,
      null,
      null,
      null,
      null,
      null
    );
  });

  it('should set attributes on an element correctly', () => {
    // Create a mock element
    const mockElement = document.createElement('div');

    // Define attributes to set
    const attributes = {
      id: 'test-id',
      class: 'test-class',
      'data-test': 'test-data',
    };

    // Call setAttributes method
    component.setAttributes(mockElement, attributes);

    // Verify that the attributes are set correctly
    expect(mockElement.getAttribute('id')).toBe('test-id');
    expect(mockElement.getAttribute('class')).toBe('test-class');
    expect(mockElement.getAttribute('data-test')).toBe('test-data');
  });

  it('should handle an empty attributes object', () => {
    // Create a mock element
    const mockElement = document.createElement('div');

    // Define an empty attributes object
    const attributes = {};

    // Call setAttributes method
    component.setAttributes(mockElement, attributes);

    // Verify that no attributes were set
    expect(mockElement.getAttribute('id')).toBeNull();
    expect(mockElement.getAttribute('class')).toBeNull();
    expect(mockElement.getAttribute('data-test')).toBeNull();
  });


  it('should create and set attributes for an SVG marker correctly', () => {
    // may be it give some error
    // Create spies for the elements and their methods
    const mockDefs = { append: jasmine.createSpy('append') };
    const mockMarker = { append: jasmine.createSpy('append'), setAttribute: jasmine.createSpy('setAttribute') };
    const mockCircle = { setAttribute: jasmine.createSpy('setAttribute') };
  
    // Mock the behavior of getElementsByTagName for different tags
    const mockSvg = {
      getElementsByTagName: jasmine.createSpy().and.callFake((tagName: string) => {
        switch (tagName) {
          case 'defs': return [mockDefs];
          case 'marker': return [mockMarker];
          case 'circle': return [mockCircle];
          default: return [];
        }
      })
    };
  
    const mockChart = {
      chartElement: {
        nativeElement: {
          getElementsByTagName: jasmine.createSpy().and.callFake((tagName: string) => {
            return tagName === 'svg' ? [mockSvg] : [];
          })
        }
      }
    };
  
    // Mock createElementNS to return appropriate mocks
    spyOn(document, 'createElementNS').and.callFake((ns: string, tagName: string) => {
      switch (tagName) {
        case 'marker': return mockMarker;
        case 'circle': return mockCircle;
        default: return {} as any;
      }
    });
  
    // Call the method under test
    component.createMarker(mockChart, 'red', 1);
  
    // Verify createElementNS was called with the correct parameters
    expect(document.createElementNS).toHaveBeenCalledWith('http://www.w3.org/2000/svg', 'marker');
    expect(document.createElementNS).toHaveBeenCalledWith('http://www.w3.org/2000/svg', 'circle');
  
    // Verify append was called on marker and circle
    expect(mockDefs.append).toHaveBeenCalledWith(mockMarker);
    expect(mockMarker.append).toHaveBeenCalledWith(mockCircle);
  
    // Define expected attributes for marker and circle
    const expectedMarkerAttributes = {
      id: 'dot1',
      viewBox: '0 0 10 10',
      refX: 5,
      refY: 5,
      markerWidth: 5,
      markerHeight: 5
    };
  
    const expectedCircleAttributes = {
      cx: 5,
      cy: 5,
      r: 5,
      fill: '#C1D82F', // Update if necessary based on the actual implementation
      stroke: '#127ACA'
    };
  
    // Verify setAttribute calls with expected values
    Object.entries(expectedMarkerAttributes).forEach(([attr, value]) => {
      expect(mockMarker.setAttribute).toHaveBeenCalledWith(attr, value);
    });
  
    Object.entries(expectedCircleAttributes).forEach(([attr, value]) => {
      expect(mockCircle.setAttribute).toHaveBeenCalledWith(attr, value);
    });
  });
});
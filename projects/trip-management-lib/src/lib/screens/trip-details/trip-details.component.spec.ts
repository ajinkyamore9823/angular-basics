import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TripDetailsComponent } from './trip-details.component';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { TrackVehicleControllerService, TripSessionControllerService, VehicleResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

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
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // it('should initialize with default values', () => {
  //   component.ngOnInit(); // Ensure ngOnInit is called if it initializes these properties
  //   const nowDate = new Date();
  //   const mon = (Number(nowDate.getMonth() + 1)) > 9 ? '' : '0';
  //   const dateTemp = (Number(nowDate.getDate())) > 9 ? '' : '0';
  //   const todayDate = nowDate.getFullYear()+'-'+ mon + (nowDate.getMonth()+1)+'-'+dateTemp+nowDate.getDate()+ ' 00:00:00';
  //   expect(component.rows).toEqual([]);
  //   expect(component.routeArr).toEqual([]);
  //   // expect(component.fromDate).toBe('2024-08-01 00:00:00'); // Update based on actual initialization
  //   expect(component.toDate).toBe(todayDate); // Update based on actual initialization
  //   expect(component.selectedTrip).toEqual({});
  //   expect(component.selectedTripDetails).toEqual({});
  //   expect(component.content).toEqual([]);
  //   expect(component.map).toBeUndefined();
  //   expect(component.geoFenceMap).toBeUndefined();
  //   expect(component.listOptions).toEqual({
  //     sortKeys: ['vehicleFriendlyName', 'tripName'],
  //     sortLabels: ['Trips', 'Total'],
  //     list: [],
  //     onSelectItem: jasmine.any(Function),
  //     paginationEnabled: true
  //   });
  //   expect(component.activeSlide).toBe('Overview');
  // });

  it('should call getToFromDates on ngOnInit', () => {
    spyOn(component, 'getToFromDates');
    component.ngOnInit();
    expect(component.getToFromDates).toHaveBeenCalled(); // Adjust if needed based on method signature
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
    expect(router.navigate).toHaveBeenCalledWith(['/screens/driver-mgmt/driver-details']);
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

});

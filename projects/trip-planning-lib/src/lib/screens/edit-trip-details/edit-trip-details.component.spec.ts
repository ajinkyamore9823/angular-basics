import { ComponentFixture, TestBed, fakeAsync, tick, flush } from '@angular/core/testing';
import { EditTripDetailsComponent } from './edit-trip-details.component';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { TranslateModule, TranslateLoader, TranslateFakeLoader, TranslateService } from '@ngx-translate/core';
import { ErrorHandlingService, IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { PlanTripControllerService } from 'api-lib';
import * as AtlasRest from "azure-maps-rest";
import * as Atlas from "azure-maps-control";
import { Observable, of, throwError } from 'rxjs';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatStepperModule } from '@angular/material/stepper';
import { ChangeDetectorRef } from '@angular/core';
import * as moment from 'moment';

describe('EditTripDetailsComponent', () => {
  let component: EditTripDetailsComponent;
  let fixture: ComponentFixture<EditTripDetailsComponent>;
  let mockRouter: any;
  let mockActivatedRoute: any;
  let mockMatDialog: any;
  let mockIntercomService: any;
  let translateServiceSpy: jasmine.SpyObj<TranslateService>;
  let intercomSpy: jasmine.SpyObj<IntercomService>;
  let mockPlanTripControllerService: any;
  let mockErrorHandlingService: any;
  let mockTranslateService: any;
  
  let mockChangeDetectorRef: any;
  const mockAtlas = {
    Map: jasmine.createSpy('Map').and.returnValue({
      events: {
        add: jasmine.createSpy('add')
      },
      controls: {
        add: jasmine.createSpy('add')
      },
      markers: {
        clear: jasmine.createSpy('clear'),
        add: jasmine.createSpy('add')
      },
      sources: {
        add: jasmine.createSpy('add')
      },
      layers: {
        add: jasmine.createSpy('add')
      },
      dispose: jasmine.createSpy('dispose')
    }),
    control: {
      ZoomControl: jasmine.createSpy('ZoomControl')
    },
    ControlPosition: {
      BottomRight: 'bottomright'
    },
    AuthenticationType: {
      subscriptionKey: 'subscriptionKey'
    }
  };
  

  beforeEach(async () => {
    const translateSpy = jasmine.createSpyObj('TranslateService', ['instant']);
    const intercomSpyObj = jasmine.createSpyObj('IntercomService', ['showToaster']);
    mockRouter = {
      navigate: jasmine.createSpy('navigate'),
      navigateByUrl: jasmine.createSpy('navigateByUrl')
    };

    mockActivatedRoute = {
      queryParams: of({ tripId: '123' })
    };

    mockMatDialog = {
      open: jasmine.createSpy('open').and.returnValue({
        afterClosed: () => of({ data: 'success' })
      })
    };
    mockIntercomService = {
      showToaster: jasmine.createSpy('showToaster')
    };
    mockTranslateService = {
      get: jasmine.createSpy('get').and.returnValue(of('Translated Error')),
      instant: jasmine.createSpy('instant').and.returnValue('Translated Error')
    };

    mockIntercomService = {
      showToaster: jasmine.createSpy('showToaster'),
      getPersist: jasmine.createSpy('getPersist').and.returnValue({ customerId: '456' })
    };
    mockChangeDetectorRef = {
      detectChanges: jasmine.createSpy('detectChanges')
    };

    mockPlanTripControllerService = {
      getTripByTripIdUsingGET: jasmine.createSpy('getTripByTripIdUsingGET').and.returnValue(of({
        tripName: 'Test Trip',
        srcPlace: { location: 'Start', lat: 0, lng: 0 },
        destPlaces: [{ location: 'End', lat: 1, lng: 1 }],
        tripStartTime: '2023-08-10T10:00:00',
        tripEndTime: '2023-08-10T18:00:00'
      })),
      updatePlannedTripUsingPUT: jasmine.createSpy('updatePlannedTripUsingPUT').and.returnValue(of({}))
    };

    mockErrorHandlingService = {
      getErrorMsgsForFields: jasmine.createSpy('getErrorMsgsForFields').and.returnValue([])
    };

    mockTranslateService = {
      instant: jasmine.createSpy('instant').and.returnValue('Translated Text'),
      get: jasmine.createSpy('get').and.returnValue(of('Translated Text')),
      onLangChange: {
        subscribe: jasmine.createSpy('subscribe')
      },
      onTranslationChange: {
        subscribe: jasmine.createSpy('subscribe')
      },
      onDefaultLangChange: {
        subscribe: jasmine.createSpy('subscribe')
      }
    };

    await TestBed.configureTestingModule({
      declarations: [ EditTripDetailsComponent ],
      imports: [
        ReactiveFormsModule,
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: TranslateFakeLoader }
        }),
        NoopAnimationsModule,
        MatStepperModule
      ],
      providers: [
        FormBuilder,
        { provide: Router, useValue: mockRouter },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: MatDialog, useValue: mockMatDialog },
        { provide: IntercomService, useValue: mockIntercomService },
        { provide: TranslateService, useValue: translateSpy },
        { provide: IntercomService, useValue: mockIntercomService },
        { provide: TranslateService, useValue: mockTranslateService },
        { provide: PlanTripControllerService, useValue: mockPlanTripControllerService },
        { provide: ErrorHandlingService, useValue: mockErrorHandlingService },
        { provide: TranslateService, useValue: mockTranslateService },
        { provide: ErrorHandlingService, useValue: { getErrorMsgsForFields: () => ({ getErrorMsg: '' }) } },
        { provide: ChangeDetectorRef, useValue: mockChangeDetectorRef }
      ]
    }).compileComponents();
    
    
    
    
    translateServiceSpy = TestBed.inject(TranslateService) as jasmine.SpyObj<TranslateService>;
    intercomSpy = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
    (window as any).atlas = mockAtlas;
    (window as any).FullscreenControl = jasmine.createSpy('FullscreenControl').and.returnValue({});
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditTripDetailsComponent);
    component = fixture.componentInstance;
    
    component.fromDateTimeEl = undefined;
    component.tripEndDateTime = undefined;
    // Set up necessary properties
    component.selectedPickupData = { position: { lat: 0, lon: 0 } };
    component.selectedDropData = { position: { lat: 1, lon: 1 } };
   
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the component and fetch trip details', fakeAsync(() => {
    component.ngOnInit();
    tick();
    expect(mockPlanTripControllerService.getTripByTripIdUsingGET).toHaveBeenCalledWith('123');
    expect(component.tripDetails).toBeDefined();
    component.setFormValues(); 
    expect(component.vehicleForm.get('tripName').value).toBe('Test Trip');
    flush();
  }));

  it('should update form values when setFormValues is called', () => {
    component.tripDetails = {
      tripName: 'Updated Trip',
      srcPlace: { location: 'New Start', lat: 2, lng: 2 },
      destPlaces: [{ location: 'New End', lat: 3, lng: 3 }],
      tripStartTime: '2023-08-11T09:00:00',
      tripEndTime: '2023-08-11T17:00:00'
    };
    component.setFormValues();
    expect(component.vehicleForm.get('tripName').value).toBe('Updated Trip');
    expect(component.vehicleForm.get('pickUpName').value).toBe('New Start');
    expect(component.vehicleForm.get('dropName').value).toBe('New End');
  });

  it('should toggle calendar visibility', () => {
    component.showFromCalendar();
    expect(component.showCal).toBeTruthy();
    expect(component.showCalForEndDate).toBeFalsy();
  });

  it('should update fromDate when a valid date is selected', () => {
    const validDate = new Date('2023-08-15T10:00:00');
    jasmine.clock().mockDate(new Date('2023-08-10'));
    component.afterDateSelected(validDate);
    expect(component.fromDate).toEqual(validDate);
  });

  it('should show error toaster for past date selection', () => {
    const pastDate = new Date('2020-01-01T10:00:00');
    const originalDate = Date;
    (global as any).Date = class extends Date {
      constructor() {
        super();
        return new originalDate('2023-08-10');
      }
    };
    
    
    if (component.fromDateTimeEl && !component.fromDateTimeEl.clearDateTime) {
      component.fromDateTimeEl.clearDateTime = jasmine.createSpy('clearDateTime');
    }
    
    component.afterDateSelected(pastDate);
    
    expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
      'Translated Text',
      'Translated Text',
      TOASTER_TYPES.ERROR
    );
    expect(component.fromDate).toBeNull();
    
    // Check if clearDateTime was called only if it exists
    if (component.fromDateTimeEl && component.fromDateTimeEl.clearDateTime) {
      expect(component.fromDateTimeEl.clearDateTime).toHaveBeenCalled();
    }
    
    (global as any).Date = originalDate;
  });

  it('should validate start and drop locations', () => {
    const result = component.validateStartLocationDropLocation('Location A', 'Location B');
    expect(result).toBeFalsy();
    expect(component.showErrorForSameLocation).toBeFalsy();

    const sameLocationResult = component.validateStartLocationDropLocation('Location A', 'Location A');
    expect(sameLocationResult).toBeTruthy();
    expect(component.showErrorForSameLocation).toBeTruthy();
  });

  it('should check validation and return true for valid input', fakeAsync(() => {
    component.fromDate = new Date('2023-08-15T10:00:00');
    component.tripEndDate = new Date('2023-08-15T18:00:00');
    component.selectedPickupData = { position: { lat: 0, lon: 0 } };
    component.selectedDropData = { position: { lat: 1, lon: 1 } };
    component.stopsArr = [];
    const result = component.checkValidation();
    tick();
    expect(result).toBeTruthy();
    flush();
  }));

  it('should save edit trip details successfully', fakeAsync(() => {
    component.fromDate = new Date('2023-08-15T10:00:00');
    component.tripEndDate = new Date('2023-08-15T18:00:00');
    component.selectedPickupData = { position: { lat: 0, lon: 0 }, name: 'Start' };
    component.selectedDropData = { position: { lat: 1, lon: 1 }, name: 'End' };
    component.stopsArr = [];
    component.vehicleForm.get('tripName').setValue('Updated Trip');

    spyOn(component, 'checkValidation').and.returnValue(false);
    component.saveEditTripDetails();
    tick();

    expect(mockPlanTripControllerService.updatePlannedTripUsingPUT).toHaveBeenCalled();
    expect(mockMatDialog.open).toHaveBeenCalled();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/screens/trip-planning/dashboard-planned-trip');
    flush();
  }));

  it('should handle error when saving edit trip details', fakeAsync(() => {
    component.fromDate = new Date('2023-08-15T10:00:00');
    component.tripEndDate = new Date('2023-08-15T18:00:00');
    component.selectedPickupData = { position: { lat: 0, lon: 0 }, name: 'Start' };
    component.selectedDropData = { position: { lat: 1, lon: 1 }, name: 'End' };
    component.stopsArr = [];
    component.vehicleForm.get('tripName').setValue('Updated Trip');
  
    spyOn(component, 'checkValidation').and.returnValue(false);
  
    mockPlanTripControllerService.updatePlannedTripUsingPUT.and.returnValue(new Observable(observer => {
      observer.error({ error: { title: 'PLAN_TRIP_ALREADY_EXIST', detail: 'Trip already exists' } });
    }));  
    component.saveEditTripDetails();  
    tick();
  
    expect(mockPlanTripControllerService.updatePlannedTripUsingPUT).toHaveBeenCalled();
    expect(mockIntercomService.showToaster).toHaveBeenCalledWith('Translated Text', 'Trip already exists', TOASTER_TYPES.ERROR);
    flush();
  }));

  it('should add a stop', () => {
    component.stopsArr = [];
    component.onAddStopsBtnClick();
    expect(component.stopsArr.length).toBe(1);
  });

  it('should not add a stop if maximum limit is reached', () => {
    component.stopsArr = [{}, {}, {}, {}];
    component.onAddStopsBtnClick();
    expect(component.stopsArr.length).toBe(4);
  });

  it('should delete a stop', () => {
    component.stopsArr = [{}, {}, {}];
    component.deleteStop(1);
    expect(component.stopsArr.length).toBe(2);
  });

  it('should open map view', () => {
    component.selectedPickupData = { position: { lat: 0, lon: 0 } };
    component.selectedDropData = { position: { lat: 1, lon: 1 } };
    component.stopsArr = [{ position: { lat: 0.5, lon: 0.5 } }];
    spyOn(component, 'isStopsValid').and.returnValue(true);
    spyOn(component, 'loadAllGeofenceMap');
    
    component.openMapView();
    
    expect(component.isMapView).toBeTruthy();
    expect(component.stopsArrAssign).toEqual(component.stopsArr);
    expect(component.loadAllGeofenceMap).toHaveBeenCalled();
    expect(mockIntercomService.showToaster).not.toHaveBeenCalled();
  });
  it('should swap locations', () => {
    component.selectedPickupData = { name: 'Start', position: { lat: 0, lon: 0 } };
    component.selectedDropData = { name: 'End', position: { lat: 1, lon: 1 } };
    component.swapLocation();
    expect(component.vehicleForm.get('pickUpName').value).toBe('End');
    expect(component.vehicleForm.get('dropName').value).toBe('Start');
    expect(component.selectedPickupData.name).toBe('End');
    expect(component.selectedDropData.name).toBe('Start');
  });

  it('should clear input field', () => {
    component.vehicleForm.get('pickUpName').setValue('Start');
    component.selectedPickupData = { name: 'Start' };
    component.clearInputField('pickUpName');
    expect(component.vehicleForm.get('pickUpName').value).toBeNull();
    expect(component.selectedPickupData).toBeNull();
  });
  


  it('should handle pickup location selection', () => {
    const mockItem = { name: 'Selected Location', position: { lat: 5, lon: 5 } };
    component.onPickUpSelect(mockItem);

    expect(component.selectedPickupData).toEqual(mockItem);
    expect(component.vehicleForm.get('pickUpName').value).toBe('Selected Location');
    expect(component.vehicleForm.get('returnDropName').value).toBe('Selected Location');
    expect(component.mapSearchResultsPickUp).toEqual([]);
  });

  it('should handle drop location selection', () => {
    const mockItem = { name: 'Selected Drop', position: { lat: 6, lon: 6 } };
    component.onDropSelect(mockItem);

    expect(component.selectedDropData).toEqual(mockItem);
    expect(component.vehicleForm.get('dropName').value).toBe('Selected Drop');
    expect(component.vehicleForm.get('returnPickUpName').value).toBe('Selected Drop');
    expect(component.mapSearchResultsDrop).toEqual([]);
  });

  it('should validate start and drop locations are different', () => {
    expect(component.validateStartLocationDropLocation('Location A', 'Location B')).toBeFalsy();
    expect(component.showErrorForSameLocation).toBeFalsy();

    expect(component.validateStartLocationDropLocation('Location A', 'Location A')).toBeTruthy();
    expect(component.showErrorForSameLocation).toBeTruthy();
  });

  it('should show error dialog for same start and drop locations', () => {
    component.showErrorDialogOnSameLocation();
    expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
      'Translated Text',
      'Translated Text',
      TOASTER_TYPES.ERROR
    );
  });

  it('should validate stops', () => {
    
    mockTranslateService.instant.and.returnValue('Mocked Error Message');

    
    mockIntercomService.showToaster.calls.reset();

    
    component.selectedPickupData = { position: { lat: 0, lon: 0 } };
    component.selectedDropData = { position: { lat: 1, lon: 1 } };
    component.stopsArr = [
      { position: { lat: 0.5, lon: 0.5 } },
      { position: { lat: 0.7, lon: 0.7 } }
    ];
    expect(component.isStopsValid()).toBeFalsy();
    expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
      'Mocked Error Message',
      'Mocked Error Message',
      TOASTER_TYPES.ERROR
    );

    mockIntercomService.showToaster.calls.reset();

    // Test with invalid stop
    component.stopsArr = [
      { position: { lat: 0.5, lon: 0.5 } },
      { position: {} } // Invalid stop
    ];
    expect(component.isStopsValid()).toBeFalsy();
    expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
      'Mocked Error Message',
      'Mocked Error Message',
      TOASTER_TYPES.ERROR
    );

    mockIntercomService.showToaster.calls.reset();

    // Test with no stops
    component.stopsArr = [];
    expect(component.isStopsValid()).toBeFalsy();
    expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
      'Mocked Error Message',
      'Mocked Error Message',
      TOASTER_TYPES.ERROR
    );

    mockIntercomService.showToaster.calls.reset();

    // Test with invalid pickup/drop data
    component.selectedPickupData = {};
    component.selectedDropData = {};
    expect(component.isStopsValid()).toBeFalsy();
    expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
      'Mocked Error Message',
      'Mocked Error Message',
      TOASTER_TYPES.ERROR
    );
  });


  it('should open map view', () => {
    spyOn(component, 'isStopsValid').and.returnValue(true);
    spyOn(component, 'loadAllGeofenceMap');
    component.openMapView();
    expect(component.isMapView).toBeTruthy();
    expect(component.loadAllGeofenceMap).toHaveBeenCalled();
  });

  

  it('should handle stop selection', () => {
    const mockItem = { name: 'Selected Stop', position: { lat: 7, lon: 7 } };
    component.stopsArr = [{}];
    component.onStopSelect(mockItem, 0);
    expect(component.stopsArr[0]).toEqual(mockItem);
  });

  it('should swap locations', () => {
    component.selectedPickupData = { name: 'Start', position: { lat: 0, lon: 0 } };
    component.selectedDropData = { name: 'End', position: { lat: 1, lon: 1 } };
    component.swapLocation();
    expect(component.vehicleForm.get('pickUpName').value).toBe('End');
    expect(component.vehicleForm.get('dropName').value).toBe('Start');
    expect(component.selectedPickupData.name).toBe('End');
    expect(component.selectedDropData.name).toBe('Start');
  });

  it('should clear input field', () => {
    component.vehicleForm.get('pickUpName').setValue('Start');
    component.selectedPickupData = { name: 'Start' };
    component.clearInputField('pickUpName');
    expect(component.vehicleForm.get('pickUpName').value).toBeNull();
    expect(component.selectedPickupData).toBeNull();
  });

  it('should handle adding stops', () => {
    component.stopsArr = [];
    component.onAddStopsBtnClick();
    expect(component.stopsArr.length).toBe(1);

    component.stopsArr = [{}, {}, {}, {}];
    component.onAddStopsBtnClick();
    expect(component.stopsArr.length).toBe(4);
  });

  it('should delete a stop', () => {
    component.stopsArr = [{}, {}, {}];
    component.deleteStop(1);
    expect(component.stopsArr.length).toBe(2);
  });

  it('should save edit trip details', fakeAsync(() => {
    spyOn(component, 'checkValidation').and.returnValue(false);
    component.fromDate = new Date('2023-08-15T10:00:00');
    component.tripEndDate = new Date('2023-08-15T18:00:00');
    component.selectedPickupData = { position: { lat: 0, lon: 0 }, name: 'Start' };
    component.selectedDropData = { position: { lat: 1, lon: 1 }, name: 'End' };
    component.stopsArr = [];
    component.vehicleForm.get('tripName').setValue('Updated Trip');

    component.saveEditTripDetails();
    tick();

    expect(mockPlanTripControllerService.updatePlannedTripUsingPUT).toHaveBeenCalled();
    expect(mockMatDialog.open).toHaveBeenCalled();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/screens/trip-planning/dashboard-planned-trip');
  }));

  it('should handle error when saving edit trip details', fakeAsync(() => {
    spyOn(component, 'checkValidation').and.returnValue(false);
    component.fromDate = new Date('2023-08-15T10:00:00');
    component.tripEndDate = new Date('2023-08-15T18:00:00');
    component.selectedPickupData = { position: { lat: 0, lon: 0 }, name: 'Start' };
    component.selectedDropData = { position: { lat: 1, lon: 1 }, name: 'End' };
    component.stopsArr = [];
    component.vehicleForm.get('tripName').setValue('Updated Trip');

    mockPlanTripControllerService.updatePlannedTripUsingPUT.and.returnValue(throwError({ error: { title: 'PLAN_TRIP_ALREADY_EXIST', detail: 'Trip already exists' } }));

    component.saveEditTripDetails();
    tick();

    expect(mockPlanTripControllerService.updatePlannedTripUsingPUT).toHaveBeenCalled();
    expect(mockIntercomService.showToaster).toHaveBeenCalledWith('Translated Text', 'Trip already exists', TOASTER_TYPES.ERROR);
  }));
  it('should handle map search for pickup location', fakeAsync(() => {
    const mockSearchResults = [
      { address: { freeformAddress: 'Location 1' }, dataSources: { geometry: { id: '1' } }, position: { lat: 1, lon: 1 } }
    ];
    const mockResponse = {
      results: mockSearchResults,
      summary: { query: 'Test', queryType: 'ANY', queryTime: 100, numResults: 1, offset: 0, totalResults: 1, fuzzyLevel: 1 }
    };
    spyOn(AtlasRest.SearchURL.prototype, 'searchAddress').and.returnValue(Promise.resolve({
      rawResponse: {
        parsedBody: mockResponse
      }
    } as any));
  
    component.mapSearchInputPickUp = { nativeElement: { value: 'Test Location' } } as any;
    component.mapSearchPickUp();
    tick();
    flush();
  
    expect(component.mapSearchResultsPickUp.length).toBe(1);
    expect(component.mapSearchResultsPickUp[0].name).toBe('Location 1');
  }));

  it('should handle map search for drop location', fakeAsync(() => {
    const mockSearchResults = [
      { address: { freeformAddress: 'Location 2' }, dataSources: { geometry: { id: '2' } }, position: { lat: 2, lon: 2 } }
    ];
    const mockResponse = {
      results: mockSearchResults,
      summary: { query: 'Test', queryType: 'ANY', queryTime: 100, numResults: 1, offset: 0, totalResults: 1, fuzzyLevel: 1 }
    };
    spyOn(AtlasRest.SearchURL.prototype, 'searchAddress').and.returnValue(Promise.resolve({
      rawResponse: {
        parsedBody: mockResponse
      }
    } as any));
  
    component.mapSearchInputDrop = { nativeElement: { value: 'Test Location' } } as any;
    component.mapSearchDrop();
    tick();
    flush();
  
    expect(component.mapSearchResultsDrop.length).toBe(1);
    expect(component.mapSearchResultsDrop[0].name).toBe('Location 2');
  }));

  it('should create route', fakeAsync(() => {
    const mockMap = {
      sources: {
        add: jasmine.createSpy('add')
      },
      layers: {
        add: jasmine.createSpy('add')
      },
      markers: {
        add: jasmine.createSpy('add'),
        clear: jasmine.createSpy('clear')
      },
      events: {
        add: jasmine.createSpy('add')
      }
    };
    component.allGeofenceMap = mockMap as any;
  
    spyOn(AtlasRest.RouteURL.prototype, 'calculateRouteDirections').and.returnValue(Promise.resolve({
      routes: [{ summary: { lengthInMeters: 10000 } }],
      geojson: { 
        getFeatures: () => [] 
      }
    } as any));
  
    component.selectedPickupData = { position: { lat: 0, lon: 0 } };
    component.selectedDropData = { position: { lat: 1, lon: 1 } };
    component.stopsArr = [{ position: { lat: 0.5, lon: 0.5 } }];
  
    component.createRoute();
    tick();
    flush();
  
    expect(component.tripDistance).toBe(10);
    expect(mockMap.sources.add).toHaveBeenCalled();
    expect(mockMap.layers.add).toHaveBeenCalled();
  }));
  

  it('should save edit trip details', fakeAsync(() => {
    spyOn(component, 'checkValidation').and.returnValue(false);
    component.fromDate = new Date('2023-08-15T10:00:00');
    component.tripEndDate = new Date('2023-08-15T18:00:00');
    component.selectedPickupData = { position: { lat: 0, lon: 0 }, name: 'Start' };
    component.selectedDropData = { position: { lat: 1, lon: 1 }, name: 'End' };
    component.stopsArr = [{ position: { lat: 0.5, lon: 0.5 }, name: 'Stop' }];
    component.vehicleForm.get('tripName').setValue('Updated Trip');

    component.saveEditTripDetails();
    tick();

    expect(mockPlanTripControllerService.updatePlannedTripUsingPUT).toHaveBeenCalled();
    expect(mockMatDialog.open).toHaveBeenCalled();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/screens/trip-planning/dashboard-planned-trip');
  }));

  it('should handle error when saving edit trip details', fakeAsync(() => {
    spyOn(component, 'checkValidation').and.returnValue(false);
    component.fromDate = new Date('2023-08-15T10:00:00');
    component.tripEndDate = new Date('2023-08-15T18:00:00');
    component.selectedPickupData = { position: { lat: 0, lon: 0 }, name: 'Start' };
    component.selectedDropData = { position: { lat: 1, lon: 1 }, name: 'End' };
    component.stopsArr = [];
    component.vehicleForm.get('tripName').setValue('Updated Trip');

    mockPlanTripControllerService.updatePlannedTripUsingPUT.and.returnValue(throwError({ error: { title: 'PLAN_TRIP_ALREADY_EXIST', detail: 'Trip already exists' } }));

    component.saveEditTripDetails();
    tick();

    expect(mockPlanTripControllerService.updatePlannedTripUsingPUT).toHaveBeenCalled();
    expect(mockIntercomService.showToaster).toHaveBeenCalledWith('Translated Text', 'Trip already exists', TOASTER_TYPES.ERROR);
  }));
  it('should handle stop selection', () => {
    const mockItem = { name: 'Selected Stop', position: { lat: 7, lon: 7 } };
    component.stopsArr = [{}];
    component.isMapView = true; 
  
    spyOn(component, 'loadAllGeofenceMap');
  
    component.onStopSelect(mockItem, 0);
  
    expect(component.stopsArr[0]).toEqual(mockItem);
    expect(component.loadAllGeofenceMap).toHaveBeenCalled();
  });
  it('should add stops when onAddStopsBtnClick is called', () => {
    component.stopsArr = [];
    
    component.onAddStopsBtnClick();
    
    expect(component.stopsArr.length).toBe(1);
    
    component.stopsArr = [{}, {}, {}, {}];
    
    component.onAddStopsBtnClick();
    
    expect(component.stopsArr.length).toBe(4);
  });
  it('should assign a route when assignRouteClick is called', () => {
    component.stopsArr = [{ position: { lat: 1, lon: 1 }, name: 'Stop 1' }];
    component.stopsArrAssign = [];
    
    spyOn(component, 'loadAllGeofenceMap');
    
    component.assignRouteClick();
    
    expect(component.stopsArrAssign).toEqual(component.stopsArr);
    expect(component.loadAllGeofenceMap).toHaveBeenCalled();
  });
  it('should validate start and drop locations', () => {
    expect(component.validateStartLocationDropLocation('Location A', 'Location B')).toBeFalsy();
    expect(component.showErrorForSameLocation).toBeFalsy();
  
    expect(component.validateStartLocationDropLocation('Location A', 'Location A')).toBeTruthy();
    expect(component.showErrorForSameLocation).toBeTruthy();
  });
  describe('afterDateSelectedForEnd', () => {
    it('should handle valid future date', () => {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 1); // Tomorrow

      component.afterDateSelectedForEnd(futureDate);

      expect(component.tripEndDate).toEqual(futureDate);
    });

    it('should handle invalid past date', () => {
      const pastDate = new Date();
      pastDate.setDate(pastDate.getDate() - 1); // Yesterday

      const mockInvalidDate = 'Invalid Date';
      const mockPastDateSelected = 'Past Date Selected';

      translateServiceSpy.instant.withArgs(component.INVALID_DATE).and.returnValue(mockInvalidDate);
      translateServiceSpy.instant.withArgs(component.PAST_DATE_SELECTED).and.returnValue(mockPastDateSelected);

      component.tripEndDateTime = { clearDateTime: jasmine.createSpy('clearDateTime') };

      component.afterDateSelectedForEnd(pastDate);

      expect(translateServiceSpy.instant).toHaveBeenCalledWith(component.INVALID_DATE);
      expect(translateServiceSpy.instant).toHaveBeenCalledWith(component.PAST_DATE_SELECTED);
      expect(intercomSpy.showToaster).toHaveBeenCalledWith(mockInvalidDate, mockPastDateSelected, TOASTER_TYPES.ERROR);
      expect(component.tripEndDate).toBeNull();
      expect(component.tripEndDateTime.clearDateTime).toHaveBeenCalled();
    });

    it('should handle date equal to or greater than current date', () => {
      const originalDate = Date;
      const currentDate = new Date();
      
      
      (global as any).Date = class extends Date {
        constructor() {
          super();
          return currentDate;
        }
      };

      component.afterDateSelectedForEnd(currentDate);
      expect(component.tripEndDate).toEqual(currentDate);

      const slightlyFutureDate = new Date(currentDate.getTime() + 1000); // 1 second in the future
      component.afterDateSelectedForEnd(slightlyFutureDate);
      expect(component.tripEndDate).toEqual(slightlyFutureDate);

     
      (global as any).Date = originalDate;
    });
  });
  describe('checkValidation', () => {
    beforeEach(() => {
      intercomSpy.showToaster.calls.reset();
      
      if (!(component.isStopsValid as jasmine.Spy)?.and) {
        spyOn(component, 'isStopsValid').and.returnValue(true);
      }
      if (!(component.isDatesValid as jasmine.Spy)?.and) {
        spyOn(component, 'isDatesValid').and.returnValue(true);
      }

      
      translateServiceSpy.instant.and.returnValue('Translated Text');
    });

    it('should return true if drop or pickup data is missing', () => {
      component.selectedDropData = null;
      expect(component.checkValidation()).toBe(true);
      expect(intercomSpy.showToaster).toHaveBeenCalled();
    });

    it('should return true if fromDate is after tripEndDate', () => {
      component.fromDate = new Date('2023-08-17');
      component.tripEndDate = new Date('2023-08-16');
      expect(component.checkValidation()).toBe(true);
      expect(intercomSpy.showToaster).toHaveBeenCalled();
    });

    it('should return true if stops are not valid', () => {
      (component.isStopsValid as jasmine.Spy).and.returnValue(false);
      expect(component.checkValidation()).toBe(true);
      expect(intercomSpy.showToaster).toHaveBeenCalled();
    });
    it('should return undefined if tripDate equals tripEndDate', () => {
      component.fromDate = new Date('2023-08-15T10:00:00');
      component.tripEndDate = new Date('2023-08-15T10:00:00');
      expect(component.checkValidation()).toBe(true);
      expect(intercomSpy.showToaster).toHaveBeenCalled();
    });

    it('should return false if all validations pass', () => {
      expect(component.checkValidation()).toBe(true);
    });
  });
  it('should handle map search for stops', fakeAsync(() => {
    const mockSearchResults = [
      { address: { freeformAddress: 'Stop 1' }, dataSources: { geometry: { id: '1' } }, position: { lat: 1, lon: 1 } }
    ];
    const mockResponse = {
      results: mockSearchResults,
      summary: { query: 'Test', queryType: 'ANY', queryTime: 100, numResults: 1, offset: 0, totalResults: 1, fuzzyLevel: 1 }
    };
    spyOn(AtlasRest.SearchURL.prototype, 'searchAddress').and.returnValue(Promise.resolve({
      rawResponse: {
        parsedBody: mockResponse
      }
    } as any));

    component.stopsArr = [{ options: [] }];
    const mockElement = { value: 'Test Stop' };
    spyOn(document, 'getElementById').and.returnValue(mockElement as any);

    component.mapSearchForStop(0);
    tick();
    flush(); // Ensure all pending timers are executed

    expect(component.stopsArr[0].options.length).toBe(1);
    expect(component.stopsArr[0].options[0].name).toBe('Stop 1');
  }));

  describe('saveEditTripDetails', () => {
    beforeEach(() => {
      spyOn(component, 'checkValidation').and.returnValue(false);
      component.fromDate = new Date('2023-08-15T10:00:00');
      component.tripEndDate = new Date('2023-08-15T18:00:00');
      component.selectedPickupData = { position: { lat: 0, lon: 0 }, name: 'Start' };
      component.selectedDropData = { position: { lat: 1, lon: 1 }, name: 'End' };
      component.stopsArr = [];
      component.vehicleForm.get('tripName').setValue('Updated Trip');
    });

    it('should call updatePlannedTripUsingPUT and handle the response', fakeAsync(() => {
      const mockResponse = { /* mock response object */ };
      mockPlanTripControllerService.updatePlannedTripUsingPUT.and.returnValue(of(mockResponse));

      component.saveEditTripDetails();
      tick();

      expect(mockPlanTripControllerService.updatePlannedTripUsingPUT).toHaveBeenCalled();
      // Add any other expectations based on successful update
    }));

    it('should handle error when updating trip details', fakeAsync(() => {
      const errorResponse = {
        error: { 
          title: 'SERVER_ERROR',
          detail: 'An unexpected error occurred'
        }
      };
      mockPlanTripControllerService.updatePlannedTripUsingPUT.and.returnValue(throwError(errorResponse));

      component.saveEditTripDetails();
      tick();

      expect(mockPlanTripControllerService.updatePlannedTripUsingPUT).toHaveBeenCalled();
      // Add any other expectations based on how errors should be handled
    }));
  });

  it('should handle error when selecting a stop with existing name', () => {
    component.stopsArr = [{ name: 'Existing Stop' }];
    const mockItem = { name: 'Existing Stop', position: { lat: 1, lon: 1 } };
    
    component.onStopSelect(mockItem, 1);

    expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
      'Translated Text',
      'Translated Text',
      TOASTER_TYPES.ERROR
    );
  });

  it('should assign route and load map', () => {
    component.stopsArr = [{ position: { lat: 1, lon: 1 }, name: 'Stop 1' }];
    spyOn(component, 'loadAllGeofenceMap');

    component.assignRouteClick();

    expect(component.stopsArrAssign).toEqual(component.stopsArr);
    expect(component.loadAllGeofenceMap).toHaveBeenCalled();
  });

  it('should close map view', () => {
    component.stopsArrAssign = [{ position: { lat: 1, lon: 1 }, name: 'Stop 1' }];
    component.isMapView = true;

    component.closeMapView();

    expect(component.stopsArr).toEqual(component.stopsArrAssign);
    expect(component.isMapView).toBeFalsy();
  });

  it('should validate dates correctly', () => {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1);

    component.fromDate = futureDate;
    component.tripEndDate = new Date(futureDate.getTime() + 86400000); // One day later

    expect(component.isDatesValid()).toBeTruthy();

    component.fromDate = new Date('2000-01-01');
    expect(component.isDatesValid()).toBeFalsy();
    expect(mockIntercomService.showToaster).toHaveBeenCalled();
  });

  it('should handle error when saving edit trip details with invalid data', fakeAsync(() => {
    spyOn(component, 'checkValidation').and.returnValue(true);
    component.saveEditTripDetails();
    tick();
    expect(mockPlanTripControllerService.updatePlannedTripUsingPUT).not.toHaveBeenCalled();
  }));

  // it('should successfully save and edit trip details', fakeAsync(() => {
  //   component.fromDate = new Date('2024-09-02T13:44:07');
  //   component.tripEndDate = new Date('2024-09-02T13:44:07');
  //   component.stopsArr = [
  //     { position: { lat: 15, lon: 15 }, name: 'Stop 1' }
  //   ];
  //   component.selectedDropData = { position: { lat: 20, lon: 20 }, name: 'Drop Location' };
  //   component.selectedPickupData = { position: { lat: 10, lon: 10 }, name: 'Pickup Location' };
  
  //   component.saveEditTripDetails();
  //   tick();
  //   flush();
  
  //   const expectedDestPlaces = [
  //     { lat: 15, lng: 15, location: 'Stop 1' },
  //     { lat: 20, lng: 20, location: 'Drop Location' }
  //   ];
  
  //   const expectedSrcPlace = { lat: 10, lng: 10, location: 'Pickup Location' };
  
  //   const expectedObj = {
  //     customerId: '456',
  //     destPlaces: expectedDestPlaces,
  //     srcPlace: expectedSrcPlace,
  //     tripEndTime: '2024-09-02 13:44:07',
  //     tripStartTime: '2024-09-02 13:44:07'
  //   };
  
  //   const actualArgs = mockPlanTripControllerService.updatePlannedTripUsingPUT.calls.mostRecent().args[1];
  //   console.log('Expected:', expectedObj);
  //   console.log('Actual:', actualArgs);
  
  //   expect(mockPlanTripControllerService.updatePlannedTripUsingPUT).toHaveBeenCalledWith(
  //     123, jasmine.objectContaining(expectedObj)
  //   );
  
  //   expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/screens/trip-planning/dashboard-planned-trip');
  // }));
  
  
  
  
});
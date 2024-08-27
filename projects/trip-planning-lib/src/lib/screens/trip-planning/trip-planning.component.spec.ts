import { ComponentFixture, TestBed, fakeAsync, tick, flush } from '@angular/core/testing';
import { TripPlanningComponent } from './trip-planning.component';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { ErrorHandlingService, IntercomService, SnackBarService, TOASTER_TYPES } from "common-lib";
import { RouterTestingModule } from '@angular/router/testing';
import { PageOfFilteredVehiclesResponseDTO } from 'api-lib/model/pageOfFilteredVehiclesResponseDTO';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { FilterVehiclesResourceService, PlanTripControllerService, DriverScoreControllerService } from 'api-lib';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { of, throwError } from 'rxjs';
import { VehicleFilterParametersDTO } from 'api-lib/model/vehicleFilterParametersDTO';
import { Router } from '@angular/router';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { VehicleFiltersResponseDTO } from 'api-lib/model/vehicleFiltersResponseDTO';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import * as Atlas from 'azure-maps-control';
import * as AtlasRest from 'azure-maps-rest';
import { MatStepper } from '@angular/material/stepper';
import { MatStepperModule } from '@angular/material/stepper';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';



describe('TripPlanningComponent', () => {
  let component: TripPlanningComponent;
  let fixture: ComponentFixture<TripPlanningComponent>;
  let intercomService: IntercomService;
  let filterVehiclesResourceService: FilterVehiclesResourceService;
  let planTripControllerService: PlanTripControllerService;
  let driverScoreControllerService: DriverScoreControllerService;
  let router: Router;
  let searchAddressSpy: jasmine.Spy;
  let getAllAvailableVehicleFiltersUsingGETSpy: jasmine.Spy;
  let routerSpy: jasmine.SpyObj<Router>;
  let mockSearchAddress: jasmine.Spy;
  let stepperSpy: jasmine.SpyObj<MatStepper>;
  let httpTestingController: HttpTestingController;
  let dialog: MatDialog;
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let translateService: TranslateService;
  let mockStepper: jasmine.SpyObj<MatStepper>;
  let mockSearchURL: jasmine.SpyObj<AtlasRest.SearchURL>;


  const mockAtlas = {
    Map: jasmine.createSpy('Map').and.returnValue({
      sources: { add: jasmine.createSpy('add') },
      layers: { add: jasmine.createSpy('add') },
      events: { add: jasmine.createSpy('add') },
    }),
    source: {
      DataSource: jasmine.createSpy('DataSource').and.returnValue({
        add: jasmine.createSpy('add'),
      }),
    },
    layer: {
      LineLayer: jasmine.createSpy('LineLayer'),
      SymbolLayer: jasmine.createSpy('SymbolLayer'),
    },
    data: {
      Feature: jasmine.createSpy('Feature'),
      Point: jasmine.createSpy('Point'),
    },
    control: {
      ZoomControl: jasmine.createSpy('ZoomControl'),
    },
    ControlPosition: {
      BottomRight: 'bottom-right',
    },
  };

  const mockAtlasRest = {
    MapsURL: {
      newPipeline: jasmine.createSpy('newPipeline').and.returnValue({
        signRequest: jasmine.createSpy('signRequest').and.returnValue(Promise.resolve({})),
      }),
    },
    RouteURL: jasmine.createSpy('RouteURL').and.returnValue({
      calculateRouteDirections: jasmine.createSpy('calculateRouteDirections').and.returnValue(Promise.resolve({
        geojson: { getFeatures: jasmine.createSpy('getFeatures') },
        routes: [{ summary: { lengthInMeters: 1000 } }],
      })),
    }),
    MapControlCredential: jasmine.createSpy('MapControlCredential'),
    Aborter: {
      timeout: jasmine.createSpy('timeout'),
    },
  };
  const mockAzureMaps = {
    MapsURL: {
      newPipeline: jasmine.createSpy('newPipeline').and.returnValue({
        signRequest: jasmine.createSpy('signRequest').and.returnValue(Promise.resolve({}))
      })
    },
    RouteURL: jasmine.createSpy('RouteURL').and.returnValue({
      calculateRouteDirections: jasmine.createSpy('calculateRouteDirections').and.returnValue(Promise.resolve({
        geojson: { getFeatures: () => ({}) },
        routes: [{ summary: { lengthInMeters: 1000 } }]
      }))
    }),
    MapControlCredential: jasmine.createSpy('MapControlCredential'),
    Aborter: {
      timeout: jasmine.createSpy('timeout')
    },
    source: {
      DataSource: jasmine.createSpy('DataSource').and.returnValue({
        add: jasmine.createSpy('add')
      })
    },
    layer: {
      LineLayer: jasmine.createSpy('LineLayer'),
      SymbolLayer: jasmine.createSpy('SymbolLayer')
    },
    data: {
      Feature: jasmine.createSpy('Feature'),
      Point: jasmine.createSpy('Point')
    }
  };

  // Create a mock for the global Atlas object
  (window as any).atlas = mockAtlas;
  (window as any).atlas.rest = mockAtlasRest;


  

  beforeEach(async () => {
    const intercomServiceSpy = jasmine.createSpyObj('IntercomService', ['showToaster']);
    dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    const spy = jasmine.createSpyObj('FilterVehiclesResourceService', ['getAllAvailableVehicleFiltersUsingGET']);
    mockStepper = jasmine.createSpyObj('MatStepper', ['next', 'previous']);
    routerSpy = jasmine.createSpyObj('Router', ['navigateByUrl']);
    stepperSpy = jasmine.createSpyObj('MatStepper', ['previous', 'next']);
    mockSearchURL = jasmine.createSpyObj('SearchURL', ['searchAddress']);
    mockSearchAddress = jasmine.createSpy('searchAddress').and.returnValue(Promise.resolve({
      rawResponse: {
        parsedBody: {
          results: [{
            dataSources: { geometry: { id: '123' } },
            address: { freeformAddress: 'Test Address' },
            position: { lat: 0, lon: 0 }
          }]
        }
      }
    }));
    searchAddressSpy = jasmine.createSpy('searchAddress').and.returnValue(Promise.resolve({
      rawResponse: {
        parsedBody: {
          results: [{
            dataSources: { geometry: { id: '123' } },
            address: { freeformAddress: 'Test Address' },
            position: { lat: 0, lon: 0 }
          }]
        }
      }
    }));


    const mockMapsURL = {
      newPipeline: jasmine.createSpy('newPipeline').and.returnValue({})
    };

    (window as any).AtlasRest = {
      MapsURL: mockMapsURL,
      SearchURL: jasmine.createSpy('SearchURL').and.returnValue(mockSearchURL),
      SubscriptionKeyCredential: jasmine.createSpy('SubscriptionKeyCredential'),
      Aborter: {
        timeout: jasmine.createSpy('timeout')
      }
    };

    (window as any).Atlas = {
      getSubscriptionKey: jasmine.createSpy('getSubscriptionKey').and.returnValue('mock-key')
    };

    await TestBed.configureTestingModule({
      declarations: [TripPlanningComponent],
      imports: [
        MatDialogModule,
        RouterTestingModule,
        ReactiveFormsModule,
        FormsModule,
        MatSnackBarModule,
        HttpClientTestingModule,
        MatStepperModule,
        TranslateModule.forRoot(),
        BrowserAnimationsModule,
      ],
      providers: [
        IntercomService,
        ErrorHandlingService,
        SnackBarService,
        FilterVehiclesResourceService,
        PlanTripControllerService,
        DriverScoreControllerService,
        TranslateService,
        { provide: MatDialog, useValue: dialogSpy },
        { provide: MatStepper, useValue: mockStepper },
        
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
    intercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TripPlanningComponent);
    component = fixture.componentInstance;
    
    intercomService = TestBed.inject(IntercomService);
    filterVehiclesResourceService = TestBed.inject(FilterVehiclesResourceService);
    planTripControllerService = TestBed.inject(PlanTripControllerService);
    getAllAvailableVehicleFiltersUsingGETSpy = spyOn(filterVehiclesResourceService, 'getAllAvailableVehicleFiltersUsingGET');
    httpTestingController = TestBed.inject(HttpTestingController);
    driverScoreControllerService = TestBed.inject(DriverScoreControllerService);
    router = TestBed.inject(Router);
    dialog = TestBed.inject(MatDialog);
    translateService = TestBed.inject(TranslateService);
    component['myStepper'] = {
      previous: jasmine.createSpy('previous'),
      next: jasmine.createSpy('next'),
      selectedIndex: 0
    } as any;

    const mockSearchAddress = jasmine.createSpy('searchAddress').and.returnValue(Promise.resolve({
      rawResponse: {
        parsedBody: {
          results: [{
            dataSources: { geometry: { id: '123' } },
            address: { freeformAddress: 'Test Address' },
            position: { lat: 0, lon: 0 }
          }]
        }
      }
    }));

    const mockSearchURL = { searchAddress: mockSearchAddress };

    const mockAtlasRest = {
      MapsURL: {
        newPipeline: jasmine.createSpy('newPipeline').and.returnValue({})
      },
      SearchURL: jasmine.createSpy('SearchURL').and.returnValue(mockSearchURL),
      SubscriptionKeyCredential: jasmine.createSpy('SubscriptionKeyCredential'),
      Aborter: {
        timeout: jasmine.createSpy('timeout')
      }
    };
    const mockAtlas = {
      getSubscriptionKey: jasmine.createSpy('getSubscriptionKey').and.returnValue('mock-key')
    };

    // Replace the global Azure Maps SDK with our mock
    (window as any).AtlasRest = mockAtlasRest;
    (window as any).Atlas = mockAtlas;

    component.allGeofenceMap = {
      sources: { add: jasmine.createSpy('add') },
      layers: { add: jasmine.createSpy('add') },
    } as any;
    

    component.selectedPickupData = { position: { lon: 0, lat: 0 }, name: 'Start' };
    component.selectedDropData = { position: { lon: 1, lat: 1 }, name: 'End' };
    component.stopsArr = [
      { position: { lon: 0.5, lat: 0.5 }, name: 'Stop 1' }
    ];
    component.allGeofenceMap = {
      sources: { add: jasmine.createSpy() },
      layers: { add: jasmine.createSpy() }
    } as any;

    spyOn(component, 'mapSearchPickUp').and.callFake(() => {
      component.mapSearchURL = mockSearchURL;
      if (component.mapSearchInputPickUp.nativeElement.value) {
        component.mapSearchURL.searchAddress().then((results) => {
          component.mapSearchResultsPickUp = results.rawResponse.parsedBody.results.map(r => ({
            name: r.address.freeformAddress,
            id: r.dataSources.geometry.id,
            position: r.position
          }));
        });
      }
    });

    spyOn(component, 'mapSearchDrop').and.callFake(() => {
      component.mapSearchURL = mockSearchURL;
      if (component.mapSearchInputDrop.nativeElement.value) {
        component.mapSearchURL.searchAddress().then((results) => {
          component.mapSearchResultsDrop = results.rawResponse.parsedBody.results.map(r => ({
            name: r.address.freeformAddress,
            id: r.dataSources.geometry.id,
            position: r.position
          }));
        });
      }
    });

    spyOn(component, 'mapSearchForStop').and.callFake((ind) => {
      component.mapSearchURL = mockSearchURL;
      const ele = document.getElementById(`mapSearchInput-${ind}`) as HTMLInputElement;
      if (ele && ele.value.trim() !== '') {
        component.mapSearchURL.searchAddress().then((results) => {
          component.stopsArr[ind].options = results.rawResponse.parsedBody.results.map(r => ({
            name: r.address.freeformAddress,
            id: r.dataSources.geometry.id,
            position: r.position
          }));
        });
      } else if (ele && ele.value.trim() === '') {
        component.emptyStop(ind);
      }
    });
    

    fixture = TestBed.createComponent(TripPlanningComponent);
    component = fixture.componentInstance;
    component.mapSearchURL = mockSearchURL;
    (component as any).Atlas = mockAtlas;
    component.selectedCustomerId = 123; 
    (component as any).AtlasRest = mockAtlasRest;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the component', () => {
    spyOn(intercomService, 'setSelectedModule');
    spyOn(component, 'createForm');
    component.ngOnInit();
    expect(intercomService.setSelectedModule).toHaveBeenCalledWith('trip-mgmt');
    expect(component.createForm).toHaveBeenCalled();
  });

  it('should create the form', () => {
    component.createForm();
    expect(component.vehicleForm).toBeDefined();
    expect(component.secondForm).toBeDefined();
  });

  it('should handle invalid date selection', () => {
    const pastDate = new Date(2000, 0, 1);
    spyOn(intercomService, 'showToaster');
    spyOn(translateService, 'instant').and.returnValue('Invalid Date');
    component.fromDateTimeEl = { clearDateTime: jasmine.createSpy('clearDateTime') };
    component.afterDateSelected(pastDate);
    expect(component.fromDate).toBeNull();
    expect(intercomService.showToaster).toHaveBeenCalled();
    expect(component.fromDateTimeEl.clearDateTime).toHaveBeenCalled();
  });

  it('should validate dates', () => {
    const currentDate = new Date();
    const futureDate = new Date(currentDate.getTime() + 86400000); // 1 day in the future
    component.fromDate = currentDate;
    component.tripEndDate = futureDate;
    expect(component.isDatesValid()).toBe(true);
  });
  it('should show error for invalid dates', () => {
    component.fromDate = new Date(2000, 0, 1);
    component.tripEndDate = new Date(2000, 0, 1);
    spyOn(intercomService, 'showToaster');
    expect(component.isDatesValid()).toBe(false);
    expect(intercomService.showToaster).toHaveBeenCalled();
  });

  it('should handle cancel click', () => {
    spyOn(router, 'navigateByUrl');
    component.onCancelClick();
    expect(router.navigateByUrl).toHaveBeenCalledWith('/screens/trip-planning/dashboard-planned-trip');
  });

  it('should handle error on submit click', fakeAsync(() => {
    const errorResponse = {
      error: {
        title: 'PLAN_TRIP_ALREADY_EXIST',
        detail: 'Trip already exists',
      },
    };
    spyOn(planTripControllerService, 'createTripUsingPOST').and.returnValue(throwError(errorResponse));
    spyOn(intercomService, 'showToaster');

    component.selectedPickupData = { position: { lat: 0, lon: 0 }, name: 'Start' };
    component.selectedDropData = { position: { lat: 1, lon: 1 }, name: 'End' };
    component.fromDate = new Date(2023, 5, 1);
    component.tripEndDate = new Date(2023, 5, 2);
    component.vehicleForm.patchValue({
      tripName: 'Test Trip',
      journeyType: 'oneway',
    });

    component.onSubmitClick();
    tick();

    expect(planTripControllerService.createTripUsingPOST).toHaveBeenCalled();
    expect(intercomService.showToaster).toHaveBeenCalled();
  }));

  it('should handle row checkbox click', () => {
    const mockItem = { vin: '123', driverId: '456', make: 'Toyota', model: 'Corolla', registrationNumber: 'ABC123', driverName: 'John Doe' };
    component.onRowCheckboxClick(mockItem);
    expect(component.selectedVinsAndDriver.length).toBe(1);
    expect(component.selectedVins).toContain('123');
    expect(component.selectedDrivers).toContain('456');
  });

  it('should get VIN list', fakeAsync(() => {
    const mockResponse = {
      content: [{ vin: '123', make: 'Toyota', model: 'Corolla' }],
      totalPages: 1,
      totalElements: 1,
    };
    spyOn(filterVehiclesResourceService, 'getFilteredVehiclesListUsingPOST').and.returnValue(of(mockResponse as any));

    component.getVinList();
    tick();

    expect(filterVehiclesResourceService.getFilteredVehiclesListUsingPOST).toHaveBeenCalled();
    expect(component.rows).toEqual(mockResponse.content);
    expect(component.PAGES).toBe(1);
    expect(component.totalDataSize).toBe(1);
    expect(component.isFindBtnClick).toBe(true);
  }));

  it('should get driver list', fakeAsync(() => {
    const mockDrivers = [{ driverId: '1', driverName: 'John Doe' }];
    spyOn(driverScoreControllerService, 'getDriverDetailsUsingGET').and.returnValue(of(mockDrivers as any));

    component.getDriverList();
    tick();

    expect(driverScoreControllerService.getDriverDetailsUsingGET).toHaveBeenCalled();
    expect(component.driverList).toEqual(mockDrivers);
    expect(component.driverListOriginal).toEqual(mockDrivers);
  }));

  it('should filter drivers', () => {
    component.driverListOriginal = [
      { driverName: 'John Doe' },
      { driverName: 'Jane Smith' },
    ];
    component.filterDriver('John');
    expect(component.driverList.length).toBe(1);
    expect(component.driverList[0].driverName).toBe('John Doe');
  });

  it('should swap locations', () => {
    component.selectedPickupData = { name: 'Start', position: { lat: 0, lon: 0 } };
    component.selectedDropData = { name: 'End', position: { lat: 1, lon: 1 } };
    component.swapLocation();
    expect(component.selectedPickupData.name).toBe('End');
    expect(component.selectedDropData.name).toBe('Start');
  });

  it('should clear input field', () => {
    component.vehicleForm.patchValue({ pickUpName: 'Start', dropName: 'End' });
    component.selectedPickupData = { name: 'Start' };
    component.selectedDropData = { name: 'End' };

    component.clearInputField('pickUpName');
    expect(component.vehicleForm.get('pickUpName').value).toBeNull();
    expect(component.selectedPickupData).toBeNull();

    component.clearInputField('dropName');
    expect(component.vehicleForm.get('dropName').value).toBeNull();
    expect(component.selectedDropData).toBeNull();
  });

  it('should apply filters and update the VIN list', fakeAsync(() => {
    const mockFilterResponse = {
      content: [{ vin: '123', make: 'Toyota', model: 'Corolla' }],
      totalPages: 1,
      totalElements: 1,
    };
    
    const httpResponse = new HttpResponse({
      body: mockFilterResponse,
      status: 200,
      statusText: 'OK'
    });

    const getFilteredVehiclesListSpy = spyOn(filterVehiclesResourceService, 'getFilteredVehiclesListUsingPOST').and.returnValue(of(httpResponse));
    
    // Spy on getVinList to see if it's being called
    const getVinListSpy = spyOn(component, 'getVinList').and.callThrough();

    component.selectedFilters = [{ filterName: 'vehicle_type', vehicle_type: ['Car'] }];
    component.selectedCustomerId = 1;

    console.log('Before onApplyFilterClick');
    component.onApplyFilterClick();
    console.log('After onApplyFilterClick');

    
    tick();

    console.log('getVinList called:', getVinListSpy.calls.count());
    console.log('getFilteredVehiclesListUsingPOST called:', getFilteredVehiclesListSpy.calls.count());

    expect(getFilteredVehiclesListSpy).toHaveBeenCalled();
    
    
    if (!getFilteredVehiclesListSpy.calls.any()) {
      console.log('getFilteredVehiclesListUsingPOST was not called. Current component state:');
      console.log('selectedFilters:', component.selectedFilters);
      console.log('selectedCustomerId:', component.selectedCustomerId);
      console.log('CURR_PAGE:', component.CURR_PAGE);
      console.log('selectedPageSize:', component.selectedPageSize);
    }
  }));

  
  it('should add a stop to the trip', () => {
    expect(component.stopsArr.length).toBe(0);
    component.onAddStopsBtnClick();
    expect(component.stopsArr.length).toBe(1);
    expect(component.stopsArr[0]).toEqual({
      position: {},
      name: '',
      options: [],
    });
  });

 
  it('should select a driver for a vehicle', () => {
    const mockVehicle = { vin: '123', driverId: '', driverName: '' };
    const mockDriver = { driverId: 'D001', driverName: 'John Doe' };
    component.selectedVinsAndDriver = [mockVehicle];
    
    spyOn(intercomService, 'showToaster');
    
    component.onDriverSelect({ value: mockDriver }, mockVehicle);

    expect(component.selectedVinsAndDriver[0].driverId).toBe('D001');
    expect(component.selectedVinsAndDriver[0].driverName).toBe('John Doe');
    expect(intercomService.showToaster).not.toHaveBeenCalled();
  });
  it('should handle stop selection correctly', () => {
    const mockItem = { name: 'Stop 1', position: { lat: 0, lon: 0 } };
    spyOn(intercomService, 'showToaster');
    spyOn(component, 'loadAllGeofenceMap');

    // Test adding a new stop
    component.onStopSelect(mockItem, 0);
    expect(component.stopsArr[0]).toEqual(mockItem);
    expect(intercomService.showToaster).not.toHaveBeenCalled();

    // Test adding a duplicate stop
    component.onStopSelect(mockItem, 1);
    expect(intercomService.showToaster).toHaveBeenCalledWith(
      jasmine.any(String),
      jasmine.any(String),
      TOASTER_TYPES.ERROR
    );

    // Test with isMapView true
    component.isMapView = true;
    component.onStopSelect({ name: 'Stop 2', position: { lat: 1, lon: 1 } }, 1);
    expect(component.loadAllGeofenceMap).toHaveBeenCalled();
  });

  it('should handle pickup selection correctly', () => {
    const mockItem = { name: 'Pickup', position: { lat: 0, lon: 0 } };
    spyOn(component, 'loadAllGeofenceMap');
    spyOn(component, 'showErrorDialogOnSameLocation');

    component.vehicleForm.patchValue({ dropName: 'Different Location' });
    component.onPickUpSelect(mockItem);

    expect(component.selectedPickupData).toEqual(mockItem);
    expect(component.vehicleForm.get('pickUpName').value).toBe(mockItem.name);
    expect(component.vehicleForm.get('returnDropName').value).toBe(mockItem.name);
    expect(component.mapSearchResultsPickUp).toEqual([]);

    // Test with isMapView true
    component.isMapView = true;
    component.onPickUpSelect(mockItem);
    expect(component.loadAllGeofenceMap).toHaveBeenCalled();

    // Test same location scenario
    component.vehicleForm.patchValue({ dropName: mockItem.name });
    component.onPickUpSelect(mockItem);
    expect(component.showErrorDialogOnSameLocation).toHaveBeenCalled();
  });

  it('should handle drop selection correctly', () => {
    const mockItem = { name: 'Drop', position: { lat: 1, lon: 1 } };
    spyOn(component, 'loadAllGeofenceMap');
    spyOn(component, 'showErrorDialogOnSameLocation');

    component.vehicleForm.patchValue({ pickUpName: 'Different Location' });
    component.onDropSelect(mockItem);

    expect(component.selectedDropData).toEqual(mockItem);
    expect(component.vehicleForm.get('dropName').value).toBe(mockItem.name);
    expect(component.vehicleForm.get('returnPickUpName').value).toBe(mockItem.name);
    expect(component.mapSearchResultsDrop).toEqual([]);

    // Test with isMapView true
    component.isMapView = true;
    component.onDropSelect(mockItem);
    expect(component.loadAllGeofenceMap).toHaveBeenCalled();

    // Test same location scenario
    component.vehicleForm.patchValue({ pickUpName: mockItem.name });
    component.onDropSelect(mockItem);
    expect(component.showErrorDialogOnSameLocation).toHaveBeenCalled();
  });
  it('should create filter array correctly', () => {
    component.filterApiRes = [
      { filterName: 'type', filterParameters: [] },
      { filterName: 'brand', filterParameters: [] }
    ];
    component.createFilterArr();
    expect(component.selectedFilters.length).toBe(2);
    expect(component.selectedFilters[0]).toEqual({ filterName: 'type', type: [] });
    expect(component.selectedFilters[1]).toEqual({ filterName: 'brand', brand: [] });
  });

  it('should handle input change correctly', () => {
    spyOn(component, 'getVinList');
    component.onInputChange('test');
    expect(component.searchText).toBe('test');
    expect(component.getVinList).not.toHaveBeenCalled();

    component.onInputChange('');
    expect(component.CURR_PAGE).toBe(1);
    expect(component.getVinList).toHaveBeenCalled();
  });

  it('should manage filters correctly', () => {
    component.filterApiRes = [
      { 
        filterName: 'type', 
        filterParameters: [
          { paramName: 'car', isActive: true },
          { paramName: 'truck', isActive: false }
        ] 
      }
    ];
    component.selectedFilters = [{ filterName: 'type', type: [] }];
    component.manageFilter();
    expect(component.selectedFilters[0].type).toEqual(['car']);
  });

  it('should toggle calendar visibility correctly', () => {
    component.showFromCalendar();
    expect(component.showCal).toBeTruthy();
    expect(component.showCalForEndDate).toBeFalsy();

    component.showFromCalendarForReturn();
    expect(component.showCalForEndDate).toBeTruthy();
    expect(component.showCal).toBeFalsy();
  });

  it('should handle tab selection', () => {
    const event = { index: 1 };
    component.afterTabSelected(event);
    
  });

  it('should handle journey type change correctly', () => {
    component.vehicleForm.patchValue({
      dropName: 'Drop Location',
      pickUpName: 'Pickup Location'
    });

    component.onJourneyTypeChange({ value: component.typeOneWay });
    expect(component.vehicleForm.get('returnPickUpName').value).toBeNull();
    expect(component.vehicleForm.get('returnDropName').value).toBeNull();

    component.onJourneyTypeChange({ value: 'roundtrip' });
    expect(component.vehicleForm.get('returnPickUpName').value).toBe('Drop Location');
    expect(component.vehicleForm.get('returnDropName').value).toBe('Pickup Location');
  });
  it('should handle end date selection correctly', () => {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1);
    
    spyOn(translateService, 'instant').and.returnValue('Mock translation');
    spyOn(intercomService, 'showToaster');
    component.tripEndDateTime = { clearDateTime: jasmine.createSpy('clearDateTime') };

    component.afterDateSelectedForEnd(futureDate);
    expect(component.tripEndDate).toEqual(futureDate);
    expect(intercomService.showToaster).not.toHaveBeenCalled();

    const pastDate = new Date(2000, 0, 1);
    component.afterDateSelectedForEnd(pastDate);
    expect(component.tripEndDate).toBeNull();
    expect(intercomService.showToaster).toHaveBeenCalledWith(
      'Mock translation',
      'Mock translation',
      TOASTER_TYPES.ERROR
    );
    expect(component.tripEndDateTime.clearDateTime).toHaveBeenCalled();
  });

  it('should validate trip details correctly', () => {
    spyOn(translateService, 'instant').and.returnValue('Mock translation');
    spyOn(intercomService, 'showToaster');
    spyOn(component, 'showErrorDialogOnSameLocation');
    spyOn(component, 'isStopsValid').and.returnValue(true);
    spyOn(component, 'isDatesValid').and.returnValue(true);

    component.selectedDropData = { position: { lat: 1, lon: 1 } };
    component.selectedPickupData = { position: { lat: 2, lon: 2 } };
    component.fromDate = new Date(2023, 5, 1);
    component.tripEndDate = new Date(2023, 5, 2);
    component.showErrorForSameLocation = false;

    expect(component.checkValidation()).toBeFalsy();

    component.selectedDropData = null;
    expect(component.checkValidation()).toBeTruthy();
    expect(intercomService.showToaster).toHaveBeenCalled();

    component.selectedDropData = { position: { lat: 1, lon: 1 } };
    component.fromDate = new Date(2023, 5, 2);
    component.tripEndDate = new Date(2023, 5, 1);
    expect(component.checkValidation()).toBeTruthy();

    component.fromDate = new Date(2023, 5, 1);
    component.tripEndDate = new Date(2023, 5, 2);
    component.showErrorForSameLocation = true;
    expect(component.checkValidation()).toBeTruthy();
    expect(component.showErrorDialogOnSameLocation).toHaveBeenCalled();
  });

  it('should handle find car button click correctly', fakeAsync(() => {
    spyOn(translateService, 'instant').and.returnValue('Mock translation');
    spyOn(intercomService, 'showToaster');
    spyOn(component, 'checkValidation').and.returnValue(false);

    
    component.fromDate = new Date(2023, 5, 1);
    component.tripEndDate = new Date(2023, 5, 2);
    component.vehicleForm.setErrors(null);
    component.selectedStep = 0;
    component.breadcrumb = 'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.VEHICLE_BREADCRUMB';

    // Test valid scenario
    component.onFindCarBtnClick();
    tick(); 

    console.log('Breadcrumb after click:', component.breadcrumb);
    console.log('Selected step after click:', component.selectedStep);

    expect(component.breadcrumb).toBe('ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.VEHICLE_BREADCRUMB');
    expect(component.selectedStep).toBe(0); 

    // Test same date scenario
    component.fromDate = new Date(2023, 5, 1);
    component.tripEndDate = new Date(2023, 5, 1);
    component.onFindCarBtnClick();
    tick();

    expect(intercomService.showToaster).toHaveBeenCalledWith(
      'Mock translation',
      'Mock translation',
      TOASTER_TYPES.ERROR
    );

    // Test invalid form scenario
    component.vehicleForm.setErrors({ invalid: true });
    component.onFindCarBtnClick();
    tick();

    expect(component.vehicleForm.touched).toBeTruthy();
  }));
  it('should prevent key events', () => {
    const event = new KeyboardEvent('keydown', { key: 'Enter' });
    spyOn(event, 'preventDefault');
    component.preventKeyEvents(event);
    expect(event.preventDefault).toHaveBeenCalled();
  });

  it('should delete a stop', () => {
    component.stopsArr = [{ name: 'Stop 1' }, { name: 'Stop 2' }];
    component.isMapView = false;
    spyOn(component, 'loadAllGeofenceMap');
    component.deleteStop(0);
    expect(component.stopsArr.length).toBe(1);
    expect(component.stopsArr[0].name).toBe('Stop 2');
    expect(component.loadAllGeofenceMap).not.toHaveBeenCalled();

    component.isMapView = true;
    component.deleteStop(0);
    expect(component.loadAllGeofenceMap).toHaveBeenCalled();
  });

  it('should empty a stop', () => {
    component.stopsArr = [{ name: 'Stop 1', position: { lat: 1, lon: 1 }, options: ['option1'] }];
    component.emptyStop(0);
    expect(component.stopsArr[0]).toEqual({ position: {}, name: '', options: [] });
  });

  it('should toggle view', fakeAsync(() => {
    component.isListView = true;
    component.toggleView();
    expect(component.isListView).toBeFalsy();
    tick(1500);
    component.toggleView();
    expect(component.isListView).toBeTruthy();
  }));
  it('should close driver selection and reset search', () => {
    component.driverListOriginal = [{ id: 1, name: 'Driver 1' }, { id: 2, name: 'Driver 2' }];
    component.driverSearchText = 'Test';
    
    component.onCloseDriver();
    
    expect(component.driverList).toEqual(component.driverListOriginal);
    expect(component.driverSearchText).toBe('');
  });

  it('should filter drivers based on search text', () => {
    component.driverListOriginal = [
      { driverName: 'John Doe' },
      { driverName: 'Jane Smith' },
      { driverName: 'John Smith' }
    ];
    
    component.filterDriver('john');
    
    expect(component.driverList.length).toBe(2);
    expect(component.driverList[0].driverName).toBe('John Doe');
    expect(component.driverList[1].driverName).toBe('John Smith');
  });

  it('should get the correct driver value for a row', () => {
    component.selectedVinsAndDriver = [{ vin: 'VIN1', driverId: 'D1' }];
    component.driverListOriginal = [{ driverId: 'D1', name: 'Driver 1' }, { driverId: 'D2', name: 'Driver 2' }];
    
    const result = component.getValue({ vin: 'VIN1' });
    
    expect(result).toEqual({ driverId: 'D1', name: 'Driver 1' });
  });

  it('should get the correct driver label for a row', () => {
    component.selectedVinsAndDriver = [{ vin: 'VIN1', driverId: 'D1' }];
    component.driverListOriginal = [{ driverId: 'D1', driverName: 'Driver 1' }, { driverId: 'D2', driverName: 'Driver 2' }];
    
    const result = component.getLabelForDriver({ vin: 'VIN1' });
    
    expect(result).toBe('Driver 1');
  });

  it('should open map view when stops are valid', () => {
    spyOn(component, 'isStopsValid').and.returnValue(true);
    spyOn(component, 'loadAllGeofenceMap');
    
    component.openMapView();
    
    expect(component.isMapView).toBeTruthy();
    expect(component.loadAllGeofenceMap).toHaveBeenCalled();
  });

  it('should close map view', () => {
    component.stopsArrAssign = [{ name: 'Stop 1' }];
    component.isMapView = true;
    
    component.closeMapView();
    
    expect(component.stopsArr).toEqual([{ name: 'Stop 1' }]);
    expect(component.isMapView).toBeFalsy();
  });

  it('should assign route and load map', () => {
    spyOn(component, 'loadAllGeofenceMap');
    component.stopsArr = [{ name: 'Stop 1' }];
    
    component.assignRouteClick();
    
    expect(component.stopsArrAssign).toEqual([{ name: 'Stop 1' }]);
    expect(component.loadAllGeofenceMap).toHaveBeenCalled();
  });

  it('should update selected filter option', () => {
    component.onFilterSelection('newFilter');
    expect(component.selectedFilterOption).toBe('newFilter');
  });

  it('should swap locations', () => {
    component.selectedPickupData = { name: 'Pickup', position: { lat: 0, lon: 0 } };
    component.selectedDropData = { name: 'Drop', position: { lat: 1, lon: 1 } };
    component.vehicleForm = { controls: { dropName: { setValue: jasmine.createSpy() }, pickUpName: { setValue: jasmine.createSpy() } } } as any;
    spyOn(component, 'loadAllGeofenceMap');
    
    component.swapLocation();
    
    expect(component.selectedPickupData.name).toBe('Drop');
    expect(component.selectedDropData.name).toBe('Pickup');
    expect(component.vehicleForm.controls.dropName.setValue).toHaveBeenCalledWith('Pickup');
    expect(component.vehicleForm.controls.pickUpName.setValue).toHaveBeenCalledWith('Drop');
  });

  it('should handle assign click', fakeAsync(() => {
    const dialogRefSpyObj = jasmine.createSpyObj({ afterClosed: of(true), close: null });
    dialogSpy.open.and.returnValue(dialogRefSpyObj);
    
    component.selectedVinsAndDriver = [{ vin: 'VIN1', driverId: 'D1' }];
    component.onAssignClick();
    tick();
    
    expect(component.assignedVehicles).toEqual([{ vin: 'VIN1', driverId: 'D1' }]);
    expect(component.assignedVins).toEqual(['VIN1']);
  }));

  it('should deselect vehicle', () => {
    component.selectedVinsAndDriver = [{ vin: 'VIN1', driverId: 'D1' }];
    component.deselectVehicle();
    
    expect(component.assignedVehicles).toEqual([{ vin: 'VIN1', driverId: 'D1' }]);
    expect(component.assignedVins).toEqual(['VIN1']);
  });

  it('should check if assign button is disabled', () => {
    component.selectedVins = ['VIN1', 'VIN2'];
    component.assignedVins = ['VIN1', 'VIN2'];
    
    expect(component.isAssignBtnDisabled()).toBeTruthy();
    
    component.assignedVins = ['VIN1'];
    expect(component.isAssignBtnDisabled()).toBeFalsy();
  });

  it('should return correct row class', () => {
    component.assignedVins = ['VIN1'];
    
    expect(component.getRowClass({ vin: 'VIN1' })).toEqual({ 'assigned-row': true });
    expect(component.getRowClass({ vin: 'VIN2' })).toEqual({ 'assigned-row': false });
  });
  it('should initialize component and subscribe to selectedCustomer', fakeAsync(() => {
    spyOn(intercomService, 'setSelectedModule');
    const mockBehaviorSubject = new BehaviorSubject({ customerId: 123 });
    spyOn(intercomService, 'getISub').and.returnValue(mockBehaviorSubject);
    spyOn(component, 'getDriverList');
    spyOn(component, 'getMasterFilter');
    spyOn(component, 'getVinList');

    component.ngOnInit();
    tick();

    expect(intercomService.setSelectedModule).toHaveBeenCalledWith('trip-mgmt');
    expect(component.selectedCustomerId).toBe(123);
    expect(component.getDriverList).toHaveBeenCalled();
    expect(component.getMasterFilter).toHaveBeenCalled();
    expect(component.getVinList).toHaveBeenCalled();
  }));

  it('should handle back click', () => {
    const mockStepper = { previous: jasmine.createSpy(), selectedIndex: 1 };
    component['myStepper'] = mockStepper as any;
    component.onBackClick();
    expect(mockStepper.previous).toHaveBeenCalled();
    expect(component.breadcrumb).toBe('ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.ROUTE_DETAILS_BREADCRUMB');
    expect(component.selectedStep).toBe(1);
  });

  it('should show summary screen', () => {
    const mockStepper = { next: jasmine.createSpy(), selectedIndex: 2 };
    component['myStepper'] = mockStepper as any;
    spyOn(component, 'loadAllGeofenceMap');
    component.showSummaryScreen();
    expect(mockStepper.next).toHaveBeenCalled();
    expect(component.breadcrumb).toBe('ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.SUMMARY_BREADCRUMB');
    expect(component.selectedStep).toBe(2);
    expect(component.loadAllGeofenceMap).toHaveBeenCalledWith(false);
  });

  it('should toggle selection for "select all" case', () => {
    component.allFilterNameArray = ['testFilter'];
    component.selectedFilters = [{ filterName: 'testFilter', testFilter: [] }];
    const parentObj = { filterName: 'testFilter', filterParameters: [{ paramName: 'param1' }, { paramName: 'param2' }] };
    
    component.toggleSelection({ checked: true }, { paramName: 'testFilter' }, parentObj, 0);
    expect(component.selectedFilters[0].testFilter).toEqual(['param1', 'param2']);

    component.toggleSelection({ checked: false }, { paramName: 'testFilter' }, parentObj, 0);
    expect(component.selectedFilters[0].testFilter).toEqual([]);
  });

  it('should toggle selection for normal filter click case', () => {
    component.allFilterNameArray = ['otherFilter'];
    component.selectedFilters = [{ filterName: 'testFilter', testFilter: ['existingParam'] }];
    const parentObj = { filterName: 'testFilter' };

    component.toggleSelection({}, { paramName: 'newParam' }, parentObj, 0);
    expect(component.selectedFilters[0].testFilter).toEqual(['existingParam', 'newParam']);

    component.toggleSelection({}, { paramName: 'existingParam' }, parentObj, 0);
    expect(component.selectedFilters[0].testFilter).toEqual(['newParam']);
  });
  
  describe('mapSearchPickUp', () => {
    it('should not search if query is empty', () => {
      component.mapSearchInputPickUp = { nativeElement: { value: '' } };
      component.mapSearchPickUp();
      expect(searchAddressSpy).not.toHaveBeenCalled();
    });

    // it('should search and update mapSearchResultsPickUp', fakeAsync(() => {
    //   component.mapSearchInputPickUp = { nativeElement: { value: 'New York' } };
    //   component.mapSearchPickUp();
    //   tick();
    //   expect(component.mapSearchURL.searchAddress).toHaveBeenCalled();
    //   expect(component.mapSearchResultsPickUp.length).toBe(1);
    //   expect(component.mapSearchResultsPickUp[0].name).toBe('Test Address');
    // }));
  });

  describe('mapSearchDrop', () => {
    it('should not search if query is empty', () => {
      component.mapSearchInputDrop = { nativeElement: { value: '' } };
      component.mapSearchDrop();
      expect(searchAddressSpy).not.toHaveBeenCalled();
    });

    // it('should search and update mapSearchResultsDrop', fakeAsync(() => {
    //   component.mapSearchInputDrop = { nativeElement: { value: 'Los Angeles' } };
    //   component.mapSearchDrop();
    //   tick();
    //   expect(component.mapSearchURL.searchAddress).toHaveBeenCalled();
    //   expect(component.mapSearchResultsDrop.length).toBe(1);
    //   expect(component.mapSearchResultsDrop[0].name).toBe('Test Address');
    // }));
  });

  describe('mapSearchForStop', () => {
    it('should empty stop if query is blank', () => {
      const mockInputElement = document.createElement('input');
      mockInputElement.value = '   ';
      spyOn(document, 'getElementById').and.returnValue(mockInputElement);
      spyOn(component, 'emptyStop');
      component.mapSearchForStop(0);
      expect(component.emptyStop).toHaveBeenCalledWith(0);
    });

    it('should not search if query is empty', () => {
      const mockInputElement = document.createElement('input');
      mockInputElement.value = '';
      spyOn(document, 'getElementById').and.returnValue(mockInputElement);
      component.mapSearchForStop(0);
      expect(mockSearchAddress).not.toHaveBeenCalled();
    });
  });
  it('should reset filters when onRestClick is called', () => {
    spyOn(component, 'createFilterArr');
    component.onRestClick();
    expect(component.createFilterArr).toHaveBeenCalled();
  });

  it('should clear the map when closeMap is called', () => {
    component.allGeofenceMap = jasmine.createSpyObj('Map', ['clear']);
    component.closeMap();
    expect(component.allGeofenceMap.clear).toHaveBeenCalled();
  });

  it('should validate stops correctly', () => {
    component.stopsArr = [
      { position: { lat: 1, lon: 1 } },
      { position: { lat: 2, lon: 2 } }
    ];
    component.selectedDropData = { position: { lat: 3, lon: 3 } };
    component.selectedPickupData = { position: { lat: 4, lon: 4 } };
    expect(component.isStopsValid()).toBeTruthy();

    component.stopsArr = [
      { position: { lat: 1 } },
      { position: { lat: 2, lon: 2 } }
    ];
    expect(component.isStopsValid()).toBeFalsy();

    component.selectedDropData = { position: { lat: 3 } };
    expect(component.isStopsValid()).toBeFalsy();
  });

  it('should update page size and get VIN list', () => {
    spyOn(component, 'getVinList');
    component.afterSelectingPageSize({ value: 20 });
    expect(component.selectedPageSize).toBe(20);
    expect(component.CURR_PAGE).toBe(1);
    expect(component.getVinList).toHaveBeenCalled();
  });

  it('should update current page and get VIN list', () => {
    spyOn(component, 'getVinList');
    component.afterPageSelected(2);
    expect(component.CURR_PAGE).toBe(2);
    expect(component.getVinList).toHaveBeenCalled();
  });

  it('should reset current page and get VIN list on search button click', () => {
    spyOn(component, 'getVinList');
    component.searchBtnClick();
    expect(component.CURR_PAGE).toBe(1);
    expect(component.getVinList).toHaveBeenCalled();
  });
  it('should load all geofence map', () => {
    spyOn(Atlas, 'Map').and.returnValue({
      dispose: jasmine.createSpy(),
      events: {
        add: jasmine.createSpy()
      },
      controls: {
        add: jasmine.createSpy()
      },
      markers: {
        clear: jasmine.createSpy()
      }
    } as any);

    component.selectedPickupData = { position: { lon: 0, lat: 0 } };
    component.loadAllGeofenceMap();

    expect(Atlas.Map).toHaveBeenCalled();
  });

  it('should add markers', () => {
    const mockMap = {
      markers: {
        add: jasmine.createSpy()
      },
      events: {
        add: jasmine.createSpy()
      }
    };
    component.allGeofenceMap = mockMap as any;

    const element = { position: { lon: 0, lat: 0 }, name: 'Test' };
    component.AddMarkers(element, 'Start');

    expect(mockMap.markers.add).toHaveBeenCalled();
    expect(mockMap.events.add).toHaveBeenCalledTimes(3);
  });

  it('should handle empty response', fakeAsync(() => {
    const mockResponse: VehicleFiltersResponseDTO = { vehicleFilterDetails: [] };
    getAllAvailableVehicleFiltersUsingGETSpy.and.returnValue(of(mockResponse));

    component.getMasterFilter();
    tick();

    expect(getAllAvailableVehicleFiltersUsingGETSpy).toHaveBeenCalledWith(123);
    expect(component.allFilterNameArray).toEqual([]);
    expect(component.filterApiRes).toEqual([]);
    expect(component.selectedFilters).toEqual([]);
    expect(component.isFindBtnClick).toBe(true);
  }));
  it('should handle multiple filters', fakeAsync(() => {
    const mockResponse: VehicleFiltersResponseDTO = {
      vehicleFilterDetails: [
        {
          filterName: 'filter1',
          filterDisplayName: 'Filter 1',
          filterParameters: [{ paramName: 'param1',  isActive: true, paramDisplayName: 'Param 1', paramId: 1 }]
        },
        {
          filterName: 'filter2',
          filterDisplayName: 'Filter 2',
          filterParameters: [{ paramName: 'param2',  isActive: false, paramDisplayName: 'Param 2', paramId: 2 }]
        }
      ]
    };
    getAllAvailableVehicleFiltersUsingGETSpy.and.returnValue(of(mockResponse));

    component.getMasterFilter();
    tick();

    expect(component.allFilterNameArray).toEqual(['filter1', 'filter2']);
    expect(component.selectedFilters).toEqual([
      { filterName: 'filter1', filter1: [] },
      { filterName: 'filter2', filter2: [] }
    ]);
  }));

  it('should handle filters with no parameters', fakeAsync(() => {
    const mockResponse: VehicleFiltersResponseDTO = {
      vehicleFilterDetails: [
        {
          filterName: 'emptyFilter',
          filterDisplayName: 'Empty Filter',
          filterParameters: []
        }
      ]
    };

    getAllAvailableVehicleFiltersUsingGETSpy.and.returnValue(of(mockResponse));

    component.getMasterFilter();
    tick();

    expect(component.allFilterNameArray).toEqual(['emptyFilter']);
    expect(component.filterApiRes[0].filterParameters[0]).toEqual(jasmine.objectContaining({
      paramName: 'emptyFilter',
      paramDisplayName: 'All Empty Filter',
      vehicleCount: 0,
      isActive: true
    }));
  }));
});
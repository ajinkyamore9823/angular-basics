import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { DashboardPlannedTripComponent } from './dashboard-planned-trip.component';
import { Router } from '@angular/router';
import { PlanTripControllerService } from 'api-lib';
import { MatDialog } from '@angular/material/dialog';
import { TranslateService, TranslateModule, TranslatePipe } from '@ngx-translate/core';
import { IntercomService } from 'common-lib';
import { CUSTOM_ELEMENTS_SCHEMA, Pipe, PipeTransform } from '@angular/core';
import { MatMenuModule } from '@angular/material/menu';
import * as AtlasRest from "azure-maps-rest";
import * as Atlas from "azure-maps-control";
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { of, BehaviorSubject } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { throwError } from 'rxjs';
import { PlanTripResponseDTO } from 'api-lib/model/planTripResponseDTO';
import { HttpResponse , HttpErrorResponse} from '@angular/common/http';
import { DeletePlanTripsResponseDTO } from 'api-lib/model/deletePlanTripsResponseDTO';


@Pipe({name: 'translate'})
class MockTranslatePipe implements PipeTransform {
  transform(value: string): string {
    return value;
  }
}

describe('DashboardPlannedTripComponent', () => {
  let component: DashboardPlannedTripComponent;
  let fixture: ComponentFixture<DashboardPlannedTripComponent>;
  let router: jasmine.SpyObj<Router>;
  let translateService: jasmine.SpyObj<TranslateService>;
  let intercomService: jasmine.SpyObj<IntercomService>;
  let planTripControllerService: jasmine.SpyObj<PlanTripControllerService>;
  let dialog: jasmine.SpyObj<MatDialog>;
  let intercomServiceSpy: jasmine.SpyObj<IntercomService>;
  let planTripControllerServiceSpy: jasmine.SpyObj<PlanTripControllerService>;
  

  beforeEach(async () => {
    
    const routerSpy = jasmine.createSpyObj('Router', ['navigateByUrl', 'navigate']);
    const planTripControllerServiceSpy = jasmine.createSpyObj('PlanTripControllerService', [
      'getAllPlanTripsBycustomerIdUsingGET',
      'deletePlannedTripByTripIdUsingDELETE' 
    ]);
   
    const intercomServiceSpy = jasmine.createSpyObj('IntercomService', ['getISub', 'showToaster']);
    const translateServiceSpy = jasmine.createSpyObj('TranslateService', ['get', 'instant']);
    const dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);

    const mockCustomerIdSubject = new BehaviorSubject({ customerId: 1 });
    intercomServiceSpy.getISub.and.returnValue(mockCustomerIdSubject);
    
    translateServiceSpy.get.and.returnValue(of('translated value'));
    translateServiceSpy.instant.and.returnValue('instant translated value');

    planTripControllerServiceSpy.getAllPlanTripsBycustomerIdUsingGET.and.returnValue(of([]));
    planTripControllerServiceSpy.deletePlannedTripByTripIdUsingDELETE.and.returnValue(of({ success: true }));
    

    await TestBed.configureTestingModule({
      declarations: [ DashboardPlannedTripComponent, MockTranslatePipe ],
      imports: [ 
        MatMenuModule,
        NoopAnimationsModule
      ],
      providers: [
        { provide: Router, useValue: routerSpy },
        { provide: PlanTripControllerService, useValue: planTripControllerServiceSpy },
        { provide: MatDialog, useValue: dialogSpy },
        { provide: IntercomService, useValue: intercomServiceSpy },
        { provide: TranslateService, useValue: translateServiceSpy }
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    }).compileComponents();

    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    translateService = TestBed.inject(TranslateService) as jasmine.SpyObj<TranslateService>;
    intercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
    planTripControllerService = TestBed.inject(PlanTripControllerService) as jasmine.SpyObj<PlanTripControllerService>;
    dialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DashboardPlannedTripComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', fakeAsync(() => {
    tick();
    expect(component).toBeTruthy();
  }));

  it('should navigate to assign-trip page when onCreateTripClick is called', fakeAsync(() => {
    tick();
    component.onCreateTripClick();
    expect(router.navigateByUrl).toHaveBeenCalledWith('/screens/trip-planning/assign-trip');
  }));

  it('should fetch trips on init', fakeAsync(() => {
    tick();
    expect(planTripControllerService.getAllPlanTripsBycustomerIdUsingGET).toHaveBeenCalledWith(1);
  }));
  it('should navigate to edit trip page when onEditClick is called', fakeAsync(() => {
    const mockRow = { tripId: 123 };
    component.onEditClick(mockRow);
    tick();
    expect(router.navigate).toHaveBeenCalledWith(
      ['/screens/trip-planning/edit-trip-vehicle-details'],
      { queryParams: { tripId: 123 } }
    );
  }));

  it('should filter rows when updateSearchModel is called', fakeAsync(() => {
    component.rows = [
      { tripName: 'Trip A' },
      { tripName: 'Trip B' },
      { tripName: 'Other Trip' }
    ];
    component.selectedPageSize = 10; 
    
    component.updateSearchModel('Trip');
    tick();

    expect(component.rows1.length).toBe(3);
    expect(component.paginatedRows[0].length).toBe(3);
    expect(component.paginatedRows[0][0].tripName).toBe('Trip A');
    expect(component.paginatedRows[0][1].tripName).toBe('Trip B');
    expect(component.activeSortBy).toBe('');
  }));

  it('should update selection state when selectAll is called', () => {
    component.paginatedRows = [[
      { tripStatus: 'Planned', isSelected: false },
      { tripStatus: 'In-Progress', isSelected: false },
      { tripStatus: 'Completed', isSelected: false }
    ]];
    component.CURR_PAGE = 1;
    component.selectedPageSize = 10;

    component.selectAll({ checked: true });

    expect(component.paginatedRows[0][0].isSelected).toBe(true);
    expect(component.paginatedRows[0][1].isSelected).toBe(false); // In-Progress should not be selected
    expect(component.paginatedRows[0][2].isSelected).toBe(true);
  });

  it('should sort rows when filterClickHandle is called', () => {
    component.rows = [
      { tripStartTime: '2023-05-03', location: 'B' },
      { tripStartTime: '2023-05-01', location: 'A' },
      { tripStartTime: '2023-05-02', location: 'C' }
    ];

    component.filterClickHandle(component.SORT_BY_START_DATE);

    expect(component.rows1[0].tripStartTime).toBe('2023-05-01');
    expect(component.activeSortBy).toBe(component.SORT_BY_START_DATE);

    component.filterClickHandle(component.SORT_BY_START_LOCATION);

    expect(component.rows1[0].location).toBe('A');
    expect(component.activeSortBy).toBe(component.SORT_BY_START_LOCATION);
  });
  it('should navigate to assign driver page when onDriverChange is called', fakeAsync(() => {
    const mockRow = { tripId: 123 };
    const mockInnerRow = { vin: 'ABC123', make: 'Toyota', model: 'Camry' };
    const expectedQueryParams = {
      vin: 'ABC123',
      makeAndModel: 'Toyota Camry',
      tripId: 123
    };
  
    component.onDriverChange(mockRow, mockInnerRow);
    tick();
  
    expect(router.navigate).toHaveBeenCalledWith(
      ['/screens/trip-planning/assign-driver'],
      { queryParams: expectedQueryParams }
    );
  }));
  
  it('should return the correct color class based on trip status', () => {
    expect(component.getColorClass('Completed')).toBe('color-green');
    expect(component.getColorClass('In-Progress')).toBe('color-blue');
    expect(component.getColorClass('Planned')).toBe('color-yellow');
    expect(component.getColorClass('Cancelled')).toBe('color-red');
  });
  
  it('should toggle expand row when toggleExpandRow is called', () => {
    const mockRow = { id: 1 };
    const mockTableRef = {
      rowDetail: {
        toggleExpandRow: jasmine.createSpy('toggleExpandRow')
      }
    };
    component.table = mockTableRef;
  
    component.toggleExpandRow(mockRow);
  
    expect(mockTableRef.rowDetail.toggleExpandRow).toHaveBeenCalledWith(mockRow);
  });
  it('should create array for table correctly', () => {
    component.rows = [
      {
        destPlaces: [{ location: 'Destination 1' }, { location: 'Destination 2' }],
        srcPlace: { location: 'Source' }
      },
      {
        destPlaces: [{ location: 'Destination 3' }],
        srcPlace: { location: 'Another Source' }
      }
    ];

    component.createArrayForTable();

    expect(component.rows[0].destination).toEqual({ location: 'Destination 2' });
    expect(component.rows[0].location).toBe('Source');
    expect(component.rows[1].destination).toEqual({ location: 'Destination 3' });
    expect(component.rows[1].location).toBe('Another Source');
  });

  it('should load all geofence map correctly', () => {
    const mockRow = {
      srcPlace: { lng: '10', lat: '20', location: 'Start' },
      destination: { lng: '30', lat: '40', location: 'End' }
    };
    
    let readyEventCallback;
    const mockMap = {
      events: { 
        add: jasmine.createSpy().and.callFake((eventName, callback) => {
          if (eventName === 'ready') {
            readyEventCallback = callback;
          }
        })
      },
      controls: { add: jasmine.createSpy() },
      markers: { clear: jasmine.createSpy() }
    };

    spyOn(Atlas, 'Map').and.returnValue(mockMap as any);
    spyOn(component, 'AddMarkers');
    spyOn(component, 'createRoute');

    component.loadAllGeofenceMap(mockRow);

    expect(Atlas.Map).toHaveBeenCalled();
    expect(component.selectedPickupData).toEqual(mockRow.srcPlace);
    expect(component.selectedDropData).toEqual(mockRow.destination);
    expect(mockMap.events.add).toHaveBeenCalledWith('load', jasmine.any(Function));
    expect(mockMap.events.add).toHaveBeenCalledWith('ready', jasmine.any(Function));

    // Manually trigger the 'ready' event
    readyEventCallback();

    expect(mockMap.markers.clear).toHaveBeenCalled();
    expect(component.AddMarkers).toHaveBeenCalledTimes(2);
    expect(component.AddMarkers).toHaveBeenCalledWith(mockRow.srcPlace, 'Start Location');
    expect(component.AddMarkers).toHaveBeenCalledWith(mockRow.destination, 'Destination');
    expect(component.createRoute).toHaveBeenCalled();
  });
  it('should refresh data correctly', () => {
    component.rows = [{ id: 1 }, { id: 2 }, { id: 3 }];
    component.PAGES = 2;
    component.selectedPageSize = 10;

    spyOn(component, 'createPagination');

    component.refreshData();

    expect(component.rows).toEqual([]);
    expect(component.createPagination).toHaveBeenCalled();
  });

  it('should update page size and reset selection when afterSelectingPageSize is called', () => {
    component.selectedPageSize = 10;
    component.paginatedRows = [
      [{ isSelected: true }, { isSelected: true }],
      [{ isSelected: true }, { isSelected: true }]
    ];
    component.CURR_PAGE = 1;

    spyOn(component, 'createPagination');

    const newPageSize = 20;
    component.afterSelectingPageSize({ value: newPageSize });

    expect(component.selectedPageSize).toBe(newPageSize);
    expect(component.paginatedRows[0][0].isSelected).toBe(false);
    expect(component.paginatedRows[0][1].isSelected).toBe(false);
    expect(component.createPagination).toHaveBeenCalled();
  });
  it('should update current page when afterPageSelected is called', () => {
    const initialPage = component.CURR_PAGE;
    const newPage = 3;
    
    component.afterPageSelected(newPage);

    expect(component.CURR_PAGE).not.toBe(initialPage);
    expect(component.CURR_PAGE).toBe(newPage);
  });

  it('should log message when onClickMarker is called', () => {
    spyOn(console, 'log');

    component.onClickMarker();

    expect(console.log).toHaveBeenCalledWith('marker click');
  });
  it('should correctly determine if all selectable rows are selected', () => {
    component.paginatedRows = [[
      { tripStatus: 'Planned', isSelected: true },
      { tripStatus: 'In-Progress', isSelected: false },
      { tripStatus: 'Completed', isSelected: true }
    ]];
    component.CURR_PAGE = 1;

    expect(component.isAllSelected()).toBe(true);

    component.paginatedRows[0][2].isSelected = false;
    expect(component.isAllSelected()).toBe(false);
  });

  it('should reset selection for current page rows', () => {
    component.paginatedRows = [
      [
        { isSelected: true },
        { isSelected: true },
        { isSelected: true }
      ],
      [
        { isSelected: true },
        { isSelected: true }
      ]
    ];
    component.CURR_PAGE = 1;

    component.resetSelection();

    expect(component.paginatedRows[0].every(row => !row.isSelected)).toBe(true);
    expect(component.paginatedRows[1].every(row => row.isSelected)).toBe(true);
  });
  it('should handle onDetailToggle without errors', () => {
    const mockEvent = { some: 'data' };
    expect(() => component.onDetailToggle(mockEvent)).not.toThrow();
  });

  it('should initialize component properties', () => {
    expect(component.rows).toBeDefined();
    expect(component.rows1).toBeDefined();
    expect(component.paginatedRows).toBeDefined();
    expect(component.CURR_PAGE).toBe(1);
    expect(component.PAGES).toBe(1);
    expect(component.selectedPageSize).toBe(10);
  });

  it('should update search model correctly', () => {
    component.rows = [
      { tripName: 'Trip A' },
      { tripName: 'Trip B' },
      { tripName: 'Other Trip' }
    ];
    component.selectedPageSize = 10;

    component.updateSearchModel('Trip');

    expect(component.rows1.length).toBe(3);
    expect(component.paginatedRows[0].length).toBe(3);
    expect(component.paginatedRows[0][0].tripName).toBe('Trip A');
    expect(component.paginatedRows[0][1].tripName).toBe('Trip B');
    expect(component.activeSortBy).toBe('');
  });

  it('should return correct color class based on trip status', () => {
    expect(component.getColorClass('Completed')).toBe('color-green');
    expect(component.getColorClass('In-Progress')).toBe('color-blue');
    expect(component.getColorClass('Planned')).toBe('color-yellow');
    expect(component.getColorClass('Cancelled')).toBe('color-red');
    expect(component.getColorClass('Unknown')).toBeUndefined();
  });

  it('should handle selectAll correctly', () => {
    component.paginatedRows = [[
      { tripStatus: 'Planned', isSelected: false },
      { tripStatus: 'In-Progress', isSelected: false },
      { tripStatus: 'Completed', isSelected: false }
    ]];
    component.CURR_PAGE = 1;
    component.selectedPageSize = 10;

    component.selectAll({ checked: true });

    expect(component.paginatedRows[0][0].isSelected).toBe(true);
    expect(component.paginatedRows[0][1].isSelected).toBe(false); // In-Progress should not be selected
    expect(component.paginatedRows[0][2].isSelected).toBe(true);
  });
  it('should call onDeleteClick and show success toaster on successful deletion', fakeAsync(() => {
    const mockRow = { tripId: 123, tripStatus: 'Planned' };
    const mockDialogRef = { afterClosed: () => of(true) } as MatDialogRef<unknown>;
    dialog.open.and.returnValue(mockDialogRef);

    const mockResponse: HttpResponse<PlanTripResponseDTO> = new HttpResponse({
      body: {
        tripId: mockRow.tripId,
        message: 'Trip deleted successfully'
      },
      status: 200
    });
    const deleteSpy = planTripControllerService.deletePlannedTripByTripIdUsingDELETE.and.returnValue(of(mockResponse));
    const toasterSpy = intercomService.showToaster.and.stub();

    
    spyOn(component, 'getAllTrips').and.stub();

    component.onDeleteClick(mockRow);
    tick();

    expect(dialog.open).toHaveBeenCalledWith(jasmine.any(Function), { data: { selectedNoOfVehicle: 1 } });
    expect(deleteSpy).toHaveBeenCalledWith(mockRow.tripId);
    expect(toasterSpy).toHaveBeenCalledWith(jasmine.any(String), '', 'SUCCESS');
  }));

  it('should call createRoute and set tripDistance correctly', fakeAsync(() => {
    const mockDirections = {
      geojson: { getFeatures: () => [] },
      routes: [{ summary: { lengthInMeters: 10000 } }]
    };
    const mockPipeline = jasmine.createSpyObj('Pipeline', ['factories', 'options', 'toServiceClientOptions']);
    spyOn(AtlasRest.MapsURL, 'newPipeline').and.returnValue(mockPipeline);
    
    const mockRouteURL = jasmine.createSpyObj('RouteURL', ['calculateRouteDirections']);
    mockRouteURL.calculateRouteDirections.and.returnValue(Promise.resolve(mockDirections));
    spyOn(AtlasRest, 'RouteURL').and.returnValue(mockRouteURL);

    component.selectedPickupData = { lng: '10', lat: '20' };
    component.selectedDropData = { lng: '30', lat: '40' };
    component.allGeofenceMap = {
      sources: {
        add: jasmine.createSpy('add')
      },
      layers: {
        add: jasmine.createSpy('add')
      }
    } as any;

    component.createRoute();
    tick(10000); 

    expect(component.tripDistance).toBe(10);
  }));
  it('should clear the map when closeMap is called', () => {
    component.allGeofenceMap = jasmine.createSpyObj('Map', ['clear']);
  
    component.closeMap();
  
    expect(component.allGeofenceMap.clear).toHaveBeenCalled();
  });
  it('should handle onDetailToggle without errors', () => {
    const mockEvent = { some: 'data' };
    expect(() => component.onDetailToggle(mockEvent)).not.toThrow();
  });

  it('should navigate to assign driver page when onDriverChange is called', fakeAsync(() => {
    const mockRow = { tripId: 123 };
    const mockInnerRow = { vin: 'ABC123', make: 'Toyota', model: 'Camry' };
    const expectedQueryParams = {
      vin: 'ABC123',
      makeAndModel: 'Toyota Camry',
      tripId: 123
    };

    component.onDriverChange(mockRow, mockInnerRow);
    tick();

    expect(router.navigate).toHaveBeenCalledWith(
      ['/screens/trip-planning/assign-driver'],
      { queryParams: expectedQueryParams }
    );
  }));
  it('should create pagination correctly', () => {
    component.rows = [
      { id: 1 },
      { id: 2 },
      { id: 3 },
      { id: 4 },
      { id: 5 },
      { id: 6 },
      { id: 7 },
      { id: 8 },
      { id: 9 },
      { id: 10 },
      { id: 11 },
      { id: 12 }
    ];
    component.selectedPageSize = 5;
  
    component.createPagination();
  
    expect(component.PAGES).toBe(3);
    expect(component.paginatedRows.length).toBe(3);
    expect(component.paginatedRows[0].length).toBe(5);
    expect(component.paginatedRows[1].length).toBe(5);
    expect(component.paginatedRows[2].length).toBe(2);
  });
  describe('deleteSelectedTrips error handling', () => {
    let deletePlannedTripsByTripIdsUsingDELETESpy: jasmine.Spy;
    let openDialogSpy: jasmine.Spy;
  
    beforeEach(() => {
      const mockError = { status: 400, error: { detail: 'Error deleting trips' } };
      deletePlannedTripsByTripIdsUsingDELETESpy = jasmine.createSpy('deletePlannedTripsByTripIdsUsingDELETE').and.returnValue(throwError(mockError));
      planTripControllerService.deletePlannedTripsByTripIdsUsingDELETE = deletePlannedTripsByTripIdsUsingDELETESpy;
      openDialogSpy = jasmine.createSpy('open').and.returnValue({ afterClosed: () => of(true) } as MatDialogRef<unknown>);
      dialog.open = openDialogSpy;
    });
  
    it('should handle error when deleteSelectedTrips is called and deletePlannedTripsByTripIdsUsingDELETE fails', fakeAsync(() => {
      component.rows = [{ isSelected: true, tripId: 1 }];
  
      translateService.instant.and.returnValues('Error cancelling route', 'Error cancelling route due to: Error deleting trips');
  
      component.deleteSelectedTrips();
      tick();
  
      expect(planTripControllerService.deletePlannedTripsByTripIdsUsingDELETE).toHaveBeenCalledWith('1');
      expect(translateService.instant).toHaveBeenCalledWith('ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.ROUTE_CANCEL_FAILED');
      expect(translateService.instant).toHaveBeenCalledWith('ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.ROUTE_CANCEL_FAILED_DUE', { errorDetail: 'Error deleting trips' });
      expect(intercomService.showToaster).toHaveBeenCalledWith('Error cancelling route', 'Error cancelling route due to: Error deleting trips', 'ERROR');
    }));
  });
  it('should handle successful trip deletion', fakeAsync(() => {
    const mockRow = { tripId: 123, tripStatus: 'Planned' };
    const mockDialogRef = { afterClosed: () => of(true) } as MatDialogRef<unknown>;
    dialog.open.and.returnValue(mockDialogRef);
    const mockResponse: HttpResponse<PlanTripResponseDTO> = new HttpResponse({
      body: { tripId: 123, message: 'Trip deleted successfully' },
      status: 200
    });
    planTripControllerService.deletePlannedTripByTripIdUsingDELETE.and.returnValue(of(mockResponse));
    spyOn(component, 'getAllTrips');

    component.onDeleteClick(mockRow);
    tick();

    expect(planTripControllerService.deletePlannedTripByTripIdUsingDELETE).toHaveBeenCalledWith(mockRow.tripId);
    expect(intercomService.showToaster).toHaveBeenCalledWith(
      'ROUTE_MANAGEMENT.ROUTE_PLANNING.CREATE_ROUTE.ROUTES_DELETED_SUCCESSFULLY',
      '',
      'SUCCESS'
    );
    expect(component.getAllTrips).toHaveBeenCalled();
  }));

  it('should handle trip deletion error', fakeAsync(() => {
    const mockRow = { tripId: 123, tripStatus: 'Planned' };
    const mockDialogRef = { afterClosed: () => of(true) } as MatDialogRef<unknown>;
    dialog.open.and.returnValue(mockDialogRef);
    const mockError = { status: 400, error: { detail: 'Error deleting trip' } };
    planTripControllerService.deletePlannedTripByTripIdUsingDELETE.and.returnValue(throwError(mockError));
    translateService.instant.and.returnValues('Error Title', 'Error Description');

    component.onDeleteClick(mockRow);
    tick();

    expect(planTripControllerService.deletePlannedTripByTripIdUsingDELETE).toHaveBeenCalledWith(mockRow.tripId);
    expect(intercomService.showToaster).toHaveBeenCalledWith('Error Title', 'Error Description', 'ERROR');
  }));

  it('should handle 403 error during trip deletion', fakeAsync(() => {
    const mockRow = { tripId: 123, tripStatus: 'Planned' };
    const mockDialogRef = { afterClosed: () => of(true) } as MatDialogRef<unknown>;
    dialog.open.and.returnValue(mockDialogRef);
    const mockError = { status: 403, error: { detail: 'Access denied' } };
    planTripControllerService.deletePlannedTripByTripIdUsingDELETE.and.returnValue(throwError(mockError));
    
    // Set up the translateService.instant spy to return appropriate values
    translateService.instant.and.callFake((key: string) => {
      switch(key) {
        case 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.ACCESS_DENIED':
          return 'Access Denied';
        case 'ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.NOT_HAVE_PERMISSION':
          return 'You do not have permission to perform this action';
        default:
          return key; // Return the key if it's not one of the expected values
      }
    });
  
    component.onDeleteClick(mockRow);
    tick();
  
    expect(planTripControllerService.deletePlannedTripByTripIdUsingDELETE).toHaveBeenCalledWith(mockRow.tripId);
    expect(translateService.instant).toHaveBeenCalledWith('ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.ACCESS_DENIED');
    expect(translateService.instant).toHaveBeenCalledWith('ROUTE_MANAGEMENT.ROUTE_PLANNING.DASHBOARD.NOT_HAVE_PERMISSION');
    expect(intercomService.showToaster).toHaveBeenCalledWith(
      'Access Denied',
      'You do not have permission to perform this action',
      'ERROR'
    );
  }));

  it('should handle filterClickHandle for SORT_BY_START_DATE', () => {
    component.rows = [
      { tripStartTime: '2023-05-02' },
      { tripStartTime: '2023-05-01' },
      { tripStartTime: '2023-05-03' }
    ];
    component.SORT_BY_START_DATE = 'Sort by Start Date';
    
    component.filterClickHandle(component.SORT_BY_START_DATE);
    
    expect(component.activeSortBy).toBe('Sort by Start Date');
    expect(component.paginatedRows[0][0].tripStartTime).toBe('2023-05-01');
  });

  it('should handle filterClickHandle for SORT_BY_START_LOCATION', () => {
    component.rows = [
      { location: 'B City' },
      { location: 'A City' },
      { location: 'C City' }
    ];
    component.SORT_BY_START_LOCATION = 'Sort by Start Location';
    
    component.filterClickHandle(component.SORT_BY_START_LOCATION);
    
    expect(component.activeSortBy).toBe('Sort by Start Location');
    expect(component.paginatedRows[0][0].location).toBe('A City');
  });

  it('should handle filterClickHandle for NONE', () => {
    component.rows = [{ id: 1 }, { id: 2 }, { id: 3 }];
    component.NONE = 'None';
    
    component.filterClickHandle(component.NONE);
    
    expect(component.activeSortBy).toBe('None');
    expect(component.searchSelectedModel).toBe('');
    expect(component.paginatedRows[0]).toEqual(component.rows);
  });
  
});
import { ComponentFixture, TestBed, tick, fakeAsync } from '@angular/core/testing';
import { EditTripPlanningComponent } from './edit-trip-planning.component';
import { RouterTestingModule } from '@angular/router/testing';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { TranslateModule, TranslateLoader, TranslateFakeLoader, TranslateService } from '@ngx-translate/core';
import { DriverScoreControllerService, PlanTripControllerService } from 'api-lib';
import { IntercomService , TOASTER_TYPES} from 'common-lib';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { of, throwError } from 'rxjs';  
import { ActivatedRoute } from '@angular/router';

interface DialogData {
  title: string;
  description: string;
  progressTitle: string;
  showLoading: boolean;
  showCompleted: boolean;
  showConfirm: boolean;
  type: string;
}

describe('EditTripPlanningComponent', () => {
  let component: EditTripPlanningComponent;
  let fixture: ComponentFixture<EditTripPlanningComponent>;
  let mockDialog: jasmine.SpyObj<MatDialog>;
  let mockTranslateService: jasmine.SpyObj<TranslateService>;

  const mockPlanTripService = {
    getTripByTripIdUsingGET: jasmine.createSpy('getTripByTripIdUsingGET').and.returnValue(of({
      tripId: 123,
      tripName: 'Test Trip',
      vehicleDriverMappings: [
        { vin: 'VIN1', driverId: 1 },
        { vin: 'VIN2', driverId: 2 }
      ]
    })),
    deleteTripVehicleMappingUsingDELETE: jasmine.createSpy('deleteTripVehicleMappingUsingDELETE').and.returnValue(of({})),
    updateVehicleDriverDetailsUsingPUT: jasmine.createSpy('updateVehicleDriverDetailsUsingPUT').and.returnValue(of({}))
  };

  const mockDriverScoreControllerService = {
    getDriverDetailsUsingGET: jasmine.createSpy('getDriverDetailsUsingGET').and.returnValue(of([
      { driverId: 1, driverName: 'Driver 1', driverScore: 8.5 },
      { driverId: 2, driverName: 'Driver 2', driverScore: 9.0 }
    ]))
  };

  const mockIntercomService = {
    getISub: jasmine.createSpy('getISub').and.returnValue(of({ customerId: '123' })),
    showToaster: jasmine.createSpy('showToaster')
  };

  beforeEach(async () => {
    mockDialog = jasmine.createSpyObj('MatDialog', ['open']);
    mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
    await TestBed.configureTestingModule({
      declarations: [ EditTripPlanningComponent ],
      imports: [
        RouterTestingModule,
        MatDialogModule,
        NoopAnimationsModule,  
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: TranslateFakeLoader }
        })
      ],
      providers: [
        { provide: PlanTripControllerService, useValue: mockPlanTripService },
        { provide: DriverScoreControllerService, useValue: mockDriverScoreControllerService },
        
        { provide: IntercomService, useValue: mockIntercomService },
        
        {
          provide: ActivatedRoute,
          useValue: {
            queryParams: of({ tripId: '123' })
          }
        }
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditTripPlanningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });


  it('should update driver for a vehicle', () => {
    
    component.selectedVinsAndDriver = [
      { vin: 'VIN1', driverId: 1 },
      { vin: 'VIN2', driverId: 2 }
    ];
    
    const newDriver = { driverId: 3, driverName: 'New Driver', driverScore: 9.5 };
    component.onDriverSelect({ value: newDriver }, { vin: 'VIN1' });
    expect(component.enableUpdateButton).toBeTruthy();
    expect(component.selectedVinsAndDriver[0].driverId).toBe(3);
  });

  it('should filter drivers based on search text', () => {
    component.driverListOriginal = [
      { driverId: 1, driverName: 'John Doe', driverScore: 8.5 },
      { driverId: 2, driverName: 'Jane Smith', driverScore: 9.0 }
    ];
    component.filterDriver('John');
    expect(component.driverList.length).toBe(1);
    expect(component.driverList[0].driverName).toBe('John Doe');
  });
  it('should reset driver list and search text on onCloseDriver', () => {
    component.driverListOriginal = [{ driverId: 1, driverName: 'Driver 1' }, { driverId: 2, driverName: 'Driver 2' }];
    component.driverList = [{ driverId: 1, driverName: 'Driver 1' }];
    component.driverSearchText = 'Driver';

    component.onCloseDriver();

    expect(component.driverList).toEqual(component.driverListOriginal);
    expect(component.driverSearchText).toBe('');
  });

  it('should get correct driver value for a given row', () => {
    component.selectedVinsAndDriver = [{ vin: 'VIN1', driverId: 1 }];
    component.driverListOriginal = [
      { driverId: 1, driverName: 'Driver 1' },
      { driverId: 2, driverName: 'Driver 2' }
    ];

    const result1 = component.getValue({ vin: 'VIN1' });
    expect(result1).toEqual({ driverId: 1, driverName: 'Driver 1' });

    const result2 = component.getValue({ vin: 'VIN2', driverId: 2 });
    expect(result2).toEqual({ driverId: 2, driverName: 'Driver 2' });
  });

  it('should get correct driver label for a given row', () => {
    component.selectedVinsAndDriver = [{ vin: 'VIN1', driverId: 1 }];
    component.driverListOriginal = [
      { driverId: 1, driverName: 'Driver 1' },
      { driverId: 2, driverName: 'Driver 2' }
    ];

    const result1 = component.getLabelForDriver({ vin: 'VIN1' });
    expect(result1).toBe('Driver 1');

    const result2 = component.getLabelForDriver({ vin: 'VIN2', driverId: 2 });
    expect(result2).toBe('Driver 2');
  });
  it('should process trip details correctly in getTripDetailsByTripId', fakeAsync(() => {
    const mockTripDetails = {
      tripId: 123,
      tripName: 'Test Trip',
      destPlaces: [
        { location: 'Destination 1' },
        { location: 'Destination 2' },
        { location: 'Final Destination' }
      ],
      vehicleDriverMappings: [
        { vin: 'VIN1', driverId: 1 },
        { vin: 'VIN2', driverId: 2 }
      ]
    };

    mockPlanTripService.getTripByTripIdUsingGET.and.returnValue(of(mockTripDetails));

    component.getTripDetailsByTripId('123');
    tick();

    expect(component.tripDetails).toEqual(mockTripDetails);
    expect(component.tripDetails['destination']).toEqual({ location: 'Final Destination' });
    expect(component.selectedVinsAndDriver).toEqual([
      { vin: 'VIN1', driverId: 1 },
      { vin: 'VIN2', driverId: 2 }
    ]);
    
    // Check if breadcrumb is set without translation
    expect(component.breadcrumb).toBe('ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.ROUTE_NAME_BREADCRUMBTest Trip');
    
    expect(component.mainContentOptions).toEqual({ tabs: ['Test Trip'] });
    expect(component.activeSlide).toBe('Test Trip');

    expect(mockPlanTripService.getTripByTripIdUsingGET).toHaveBeenCalledWith('123');
    
  }));


  it('should not call service when dialog is dismissed', fakeAsync(() => {
    const row = { vin: 'TEST_VIN' };
    const mockDialogRef = { afterClosed: () => of({ data: 'cancel' }) };
    mockDialog.open.and.returnValue(mockDialogRef as any);

    component.deleteVinFromTrip(row);
    tick();

    expect(mockPlanTripService.deleteTripVehicleMappingUsingDELETE).not.toHaveBeenCalled();
    expect(mockIntercomService.showToaster).not.toHaveBeenCalled();
  }));
});
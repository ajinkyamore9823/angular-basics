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
import { ChangeDriverConfirmationComponent } from '../../components/change-driver-confirmation/change-driver-confirmation.component';
import { PopupComponent } from 'common-lib';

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
    deleteTripVehicleMappingUsingDELETE: ('deleteTripVehicleMappingUsingDELETE'),
    updateVehicleDriverDetailsUsingPUT: ('updateVehicleDriverDetailsUsingPUT')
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
    
    
    expect(component.breadcrumb).toBe('ROUTE_MANAGEMENT.ROUTE_PLANNING.EDIT_ROUTE.ROUTE_NAME_BREADCRUMBTest Trip');
    
    expect(component.mainContentOptions).toEqual({ tabs: ['Test Trip'] });
    expect(component.activeSlide).toBe('Test Trip');

    expect(mockPlanTripService.getTripByTripIdUsingGET).toHaveBeenCalledWith('123');
    
  }));

  it('should delete VIN from trip successfully', fakeAsync(() => {
    const row = { vin: 'TEST_VIN' };
    component.deleteVinFromTrip(row);
    tick();
    expect(component.data.tripId).toBe('123');
  }));


  // it('should update vehicle driver for trip successfully', fakeAsync(() => {
  //   component.updateVehicleDriverForTrip();
  //   tick();
  //   expect(component.enableUpdateButton).toBeFalsy();
  // }));

  it('should not update when confirmation dialog is dismissed', fakeAsync(() => {
    const dialog = TestBed.inject(MatDialog);
    spyOn(dialog, 'open').and.returnValue({ afterClosed: () => of(false) } as any);
    component.updateVehicleDriverForTrip();
    tick();
  }));
  it('should handle error when deleting VIN from trip', fakeAsync(() => {
    const row = { vin: 'TEST_VIN' };
    const error = new Error('Test error');
    
    // Simulate the dialog confirmation
    spyOn(component['dialog'], 'open').and.returnValue({
      afterClosed: () => of({ data: 'success' })
    } as any);

    // Force the service method to throw an error
    spyOn(component['planTripService'], 'deleteTripVehicleMappingUsingDELETE').and.returnValue(throwError(error));

    component.deleteVinFromTrip(row);
    tick(); // Process all pending asynchronous activities

    expect(component['intercom'].showToaster).toHaveBeenCalledWith(
      jasmine.any(String),
      jasmine.any(String),
      TOASTER_TYPES.ERROR
    );
  }));

  it('should handle error when updating vehicle driver for trip', fakeAsync(() => {
    const error = new Error('Test error');
    
    // Simulate the dialog confirmation
    spyOn(component['dialog'], 'open').and.returnValue({
      afterClosed: () => of(true)
    } as any);

    
    spyOn(component['planTripService'], 'updateVehicleDriverDetailsUsingPUT').and.returnValue(throwError(error));

    (component.updateVehicleDriverForTrip());
    tick(); // Process all pending asynchronous activities

    expect(component['intercom'].showToaster).toHaveBeenCalledWith(
      jasmine.any(String),
      jasmine.any(String),
      TOASTER_TYPES.ERROR
    );
  }));
});
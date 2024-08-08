import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EditTripPlanningComponent } from './edit-trip-planning.component';
import { RouterTestingModule } from '@angular/router/testing';
import { MatDialogModule } from '@angular/material/dialog';
import { TranslateModule, TranslateLoader, TranslateFakeLoader } from '@ngx-translate/core';
import { DriverScoreControllerService, PlanTripControllerService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { of } from 'rxjs';
import { ActivatedRoute } from '@angular/router';

describe('EditTripPlanningComponent', () => {
  let component: EditTripPlanningComponent;
  let fixture: ComponentFixture<EditTripPlanningComponent>;

  const mockPlanTripService = {
    getTripByTripIdUsingGET: jasmine.createSpy('getTripByTripIdUsingGET').and.returnValue(of({})),
    deleteTripVehicleMappingUsingDELETE: jasmine.createSpy('deleteTripVehicleMappingUsingDELETE').and.returnValue(of({})),
    updateVehicleDriverDetailsUsingPUT: jasmine.createSpy('updateVehicleDriverDetailsUsingPUT').and.returnValue(of({}))
  };

  const mockDriverScoreControllerService = {
    getDriverDetailsUsingGET: jasmine.createSpy('getDriverDetailsUsingGET').and.returnValue(of([]))
  };

  const mockIntercomService = {
    getISub: jasmine.createSpy('getISub').and.returnValue(of({ customerId: '123' })),
    showToaster: jasmine.createSpy('showToaster')
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditTripPlanningComponent ],
      imports: [
        RouterTestingModule,
        MatDialogModule,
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
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditTripPlanningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with trip details', () => {
    expect(mockPlanTripService.getTripByTripIdUsingGET).toHaveBeenCalledWith('123');
  });

  // Add more specific tests here
});
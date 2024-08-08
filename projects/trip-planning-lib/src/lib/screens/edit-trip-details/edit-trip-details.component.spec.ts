import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EditTripDetailsComponent } from './edit-trip-details.component';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { TranslateModule, TranslateLoader, TranslateFakeLoader, TranslateService } from '@ngx-translate/core';
import { ErrorHandlingService, IntercomService } from 'common-lib';
import { PlanTripControllerService } from 'api-lib';
import { of } from 'rxjs';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatStepperModule } from '@angular/material/stepper';

describe('EditTripDetailsComponent', () => {
  let component: EditTripDetailsComponent;
  let fixture: ComponentFixture<EditTripDetailsComponent>;

  const mockRouter = {
    navigate: jasmine.createSpy('navigate'),
    navigateByUrl: jasmine.createSpy('navigateByUrl')
  };

  const mockActivatedRoute = {
    queryParams: of({})
  };

  const mockMatDialog = {
    open: jasmine.createSpy('open').and.returnValue({
      afterClosed: () => of(true)
    })
  };

  const mockIntercomService = {
    setSelectedModule: jasmine.createSpy('setSelectedModule'),
    showToaster: jasmine.createSpy('showToaster'),
    getPersist: jasmine.createSpy('getPersist').and.returnValue({ customerId: '123' })
  };

  const mockPlanTripControllerService = {
    getTripByTripIdUsingGET: jasmine.createSpy('getTripByTripIdUsingGET').and.returnValue(of({})),
    updatePlannedTripUsingPUT: jasmine.createSpy('updatePlannedTripUsingPUT').and.returnValue(of({}))
  };

  const mockErrorHandlingService = {
    getErrorMsgsForFields: jasmine.createSpy('getErrorMsgsForFields').and.returnValue([]),
    // Add any other methods from ErrorHandlingService that are used in the component
  };

  beforeEach(async () => {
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
        { provide: PlanTripControllerService, useValue: mockPlanTripControllerService },
        { provide: ErrorHandlingService, useValue: mockErrorHandlingService },
        TranslateService
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditTripDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // Add more specific tests here
  it('should call getErrorMsgsForFields when validating the form', () => {
    component.vehicleForm.setErrors({ invalidForm: true });
    component.checkValidation();
    expect(mockErrorHandlingService.getErrorMsgsForFields).toHaveBeenCalled();
  });

  // Add more tests as needed
});
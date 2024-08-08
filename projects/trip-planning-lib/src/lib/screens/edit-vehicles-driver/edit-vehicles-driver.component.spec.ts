import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EditVehiclesDriverComponent } from './edit-vehicles-driver.component';
import { FormBuilder, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { DriverScoreControllerService, FilterVehiclesResourceService, PlanTripControllerService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { of } from 'rxjs';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatMenuModule } from '@angular/material/menu';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatButtonToggleModule } from '@angular/material/button-toggle';

describe('EditVehiclesDriverComponent', () => {
  let component: EditVehiclesDriverComponent;
  let fixture: ComponentFixture<EditVehiclesDriverComponent>;

  const mockRouter = {
    navigate: jasmine.createSpy('navigate')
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
    getISub: () => of({ customerId: '123' }),
    showToaster: jasmine.createSpy('showToaster')
  };

  const mockPlanTripControllerService = {
    getTripByTripIdUsingGET: jasmine.createSpy('getTripByTripIdUsingGET').and.returnValue(of({})),
    updateVehicleDriverDetailsUsingPUT: jasmine.createSpy('updateVehicleDriverDetailsUsingPUT').and.returnValue(of({}))
  };

  const mockFilterVehiclesResourceService = {
    getFilteredVehiclesListUsingPOST: jasmine.createSpy('getFilteredVehiclesListUsingPOST').and.returnValue(of({ content: [], totalPages: 0, totalElements: 0 })),
    getAllAvailableVehicleFiltersUsingGET: jasmine.createSpy('getAllAvailableVehicleFiltersUsingGET').and.returnValue(of({ vehicleFilterDetails: [] }))
  };

  const mockDriverScoreControllerService = {
    getDriverDetailsUsingGET: jasmine.createSpy('getDriverDetailsUsingGET').and.returnValue(of([]))
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditVehiclesDriverComponent ],
      imports: [
        ReactiveFormsModule,
        FormsModule,
        TranslateModule.forRoot(),
        NoopAnimationsModule,
        MatMenuModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatSnackBarModule,
        MatButtonToggleModule
      ],
      providers: [
        FormBuilder,
        { provide: Router, useValue: mockRouter },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: MatDialog, useValue: mockMatDialog },
        { provide: IntercomService, useValue: mockIntercomService },
        { provide: PlanTripControllerService, useValue: mockPlanTripControllerService },
        { provide: FilterVehiclesResourceService, useValue: mockFilterVehiclesResourceService },
        { provide: DriverScoreControllerService, useValue: mockDriverScoreControllerService },
        TranslateService
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditVehiclesDriverComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // Add more specific tests here
});
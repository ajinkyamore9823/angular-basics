import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TripPlanningComponent } from './trip-planning.component';
import { MatDialogModule } from '@angular/material/dialog';
import { ErrorHandlingService, IntercomService, PaginationComponent, SnackBarService, TOASTER_TYPES } from "common-lib";
import { RouterTestingModule } from '@angular/router/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { FilterVehiclesResourceService, PlanTripControllerService } from 'api-lib';
import { HttpClientModule } from '@angular/common/http';

describe('TripPlanningComponent', () => {
  let component: TripPlanningComponent;
  let fixture: ComponentFixture<TripPlanningComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TripPlanningComponent],
      imports: [ MatDialogModule ,RouterTestingModule,ReactiveFormsModule,MatSnackBarModule,HttpClientModule],
      providers: [
        IntercomService,ErrorHandlingService, SnackBarService,FilterVehiclesResourceService,PlanTripControllerService
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TripPlanningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});

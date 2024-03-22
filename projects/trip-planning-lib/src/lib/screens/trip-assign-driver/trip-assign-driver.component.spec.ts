import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TripAssignDriverComponent } from './trip-assign-driver.component';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { PlanTripControllerService } from 'api-lib';
import { IntercomService, PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { of } from 'rxjs';


describe('TripAssignDriverComponent', () => {
  let component: TripAssignDriverComponent;
  let fixture: ComponentFixture<TripAssignDriverComponent>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      declarations: [ TripAssignDriverComponent ],
      providers: [
        { provide: ActivatedRoute, useValue: { queryParams: of({ /* your mock data here */ }) } },
        { provide: Router, useValue: {} }, // Mock Router
        { provide: MatDialog, useValue: {} }, // Mock MatDialog
        { provide: PlanTripControllerService, useValue: { getAllAvailableDriversUsingGET: jasmine.createSpy('getAllAvailableDriversUsingGET').and.returnValue(of(/* mock data */)) } },
        { provide: IntercomService, useValue: {} }, // Mock IntercomService
      ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TripAssignDriverComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

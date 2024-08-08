import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardPlannedTripComponent } from './dashboard-planned-trip.component';
import { of } from 'rxjs';
import { PlanTripControllerService } from 'api-lib';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { TranslateService, TranslateModule } from '@ngx-translate/core';
import { MatMenuModule } from '@angular/material/menu';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

class MockPlanTripControllerService {
  getAllPlannedTripsUsingGET() {
    return of(/* mock data or empty data */);
  }
}

class MockRouter {
  navigateByUrl(url: string) {
  }
}

class MockMatDialog {
}

class MockActivatedRoute {
  params = of({}); // If your component relies on route parameters
}

describe('DashboardPlannedTripComponent', () => {
  let component: DashboardPlannedTripComponent;
  let fixture: ComponentFixture<DashboardPlannedTripComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DashboardPlannedTripComponent ],
      imports: [ 
        TranslateModule.forRoot(),
        MatMenuModule,
        NoopAnimationsModule
      ],
      providers: [
        { provide: PlanTripControllerService, useClass: MockPlanTripControllerService },
        { provide: Router, useClass: MockRouter },
        { provide: MatDialog, useClass: MockMatDialog },
        { provide: ActivatedRoute, useClass: MockActivatedRoute },
        TranslateService
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DashboardPlannedTripComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardPlannedTripComponent } from './dashboard-planned-trip.component';

describe('DashboardPlannedTripComponent', () => {
  let component: DashboardPlannedTripComponent;
  let fixture: ComponentFixture<DashboardPlannedTripComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DashboardPlannedTripComponent ]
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

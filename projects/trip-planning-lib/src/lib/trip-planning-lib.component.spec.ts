import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TripPlanningLibComponent } from './trip-planning-lib.component';

describe('TripPlanningLibComponent', () => {
  let component: TripPlanningLibComponent;
  let fixture: ComponentFixture<TripPlanningLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TripPlanningLibComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TripPlanningLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

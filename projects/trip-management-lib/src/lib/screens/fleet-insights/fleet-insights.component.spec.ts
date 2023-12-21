import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FleetInsightsComponent } from './fleet-insights.component';

describe('FleetInsightsComponent', () => {
  let component: FleetInsightsComponent;
  let fixture: ComponentFixture<FleetInsightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FleetInsightsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FleetInsightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

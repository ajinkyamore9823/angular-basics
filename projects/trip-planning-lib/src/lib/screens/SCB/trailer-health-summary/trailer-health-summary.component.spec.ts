import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrailerHealthSummaryComponent } from './trailer-health-summary.component';

describe('TrailerHealthSummaryComponent', () => {
  let component: TrailerHealthSummaryComponent;
  let fixture: ComponentFixture<TrailerHealthSummaryComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TrailerHealthSummaryComponent]
    });
    fixture = TestBed.createComponent(TrailerHealthSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

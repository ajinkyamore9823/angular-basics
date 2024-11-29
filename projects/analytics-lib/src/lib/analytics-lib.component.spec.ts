import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnalyticsLibComponent } from './analytics-lib.component';

describe('AnalyticsLibComponent', () => {
  let component: AnalyticsLibComponent;
  let fixture: ComponentFixture<AnalyticsLibComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AnalyticsLibComponent]
    });
    fixture = TestBed.createComponent(AnalyticsLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

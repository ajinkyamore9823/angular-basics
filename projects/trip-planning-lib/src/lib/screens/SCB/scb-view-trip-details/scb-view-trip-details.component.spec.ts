import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScbViewTripDetailsComponent } from './scb-view-trip-details.component';

describe('ScbViewTripDetailsComponent', () => {
  let component: ScbViewTripDetailsComponent;
  let fixture: ComponentFixture<ScbViewTripDetailsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ScbViewTripDetailsComponent]
    });
    fixture = TestBed.createComponent(ScbViewTripDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

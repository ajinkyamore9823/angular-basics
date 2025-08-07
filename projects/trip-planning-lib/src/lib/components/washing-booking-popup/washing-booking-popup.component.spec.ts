import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WashingBookingPopupComponent } from './washing-booking-popup.component';

describe('WashingBookingPopupComponent', () => {
  let component: WashingBookingPopupComponent;
  let fixture: ComponentFixture<WashingBookingPopupComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WashingBookingPopupComponent]
    });
    fixture = TestBed.createComponent(WashingBookingPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

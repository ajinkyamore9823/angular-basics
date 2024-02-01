import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SlotBookingPopupComponent } from './slot-booking-popup.component';

describe('SlotBookingPopupComponent', () => {
  let component: SlotBookingPopupComponent;
  let fixture: ComponentFixture<SlotBookingPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SlotBookingPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SlotBookingPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

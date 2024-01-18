import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SlotBookedPopupComponent } from './slot-booked-popup.component';

describe('SlotBookedPopupComponent', () => {
  let component: SlotBookedPopupComponent;
  let fixture: ComponentFixture<SlotBookedPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SlotBookedPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SlotBookedPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

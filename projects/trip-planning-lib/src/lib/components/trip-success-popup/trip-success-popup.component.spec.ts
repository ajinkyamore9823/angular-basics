import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TripSuccessPopupComponent } from './trip-success-popup.component';

describe('TripSuccessPopupComponent', () => {
  let component: TripSuccessPopupComponent;
  let fixture: ComponentFixture<TripSuccessPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TripSuccessPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TripSuccessPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

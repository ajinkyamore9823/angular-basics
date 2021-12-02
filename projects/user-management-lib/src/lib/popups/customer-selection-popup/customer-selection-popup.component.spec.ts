import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerSelectionPopupComponent } from './customer-selection-popup.component';

describe('CustomerSelectionPopupComponent', () => {
  let component: CustomerSelectionPopupComponent;
  let fixture: ComponentFixture<CustomerSelectionPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CustomerSelectionPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerSelectionPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

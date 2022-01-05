import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerSelectionDropdownComponent } from './customer-selection-dropdown.component';

describe('CustomerSelectionDropdownComponent', () => {
  let component: CustomerSelectionDropdownComponent;
  let fixture: ComponentFixture<CustomerSelectionDropdownComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CustomerSelectionDropdownComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerSelectionDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerSelectionScreenComponent } from './customer-selection-screen.component';

describe('CustomerSelectionScreenComponent', () => {
  let component: CustomerSelectionScreenComponent;
  let fixture: ComponentFixture<CustomerSelectionScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CustomerSelectionScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerSelectionScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

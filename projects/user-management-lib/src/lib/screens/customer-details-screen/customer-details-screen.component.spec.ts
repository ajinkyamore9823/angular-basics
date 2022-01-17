import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerDetailsScreenComponent } from './customer-details-screen.component';

describe('CustomerDetailsScreenComponent', () => {
  let component: CustomerDetailsScreenComponent;
  let fixture: ComponentFixture<CustomerDetailsScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CustomerDetailsScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerDetailsScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

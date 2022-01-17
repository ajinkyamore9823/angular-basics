import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewCustomerScreenComponent } from './new-customer-screen.component';

describe('NewCustomerScreenComponent', () => {
  let component: NewCustomerScreenComponent;
  let fixture: ComponentFixture<NewCustomerScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewCustomerScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewCustomerScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

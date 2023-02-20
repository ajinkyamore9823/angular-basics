import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewCustomerPackagesScreenComponent } from './new-customer-packages-screen.component';

describe('NewCustomerPackagesScreenComponent', () => {
  let component: NewCustomerPackagesScreenComponent;
  let fixture: ComponentFixture<NewCustomerPackagesScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewCustomerPackagesScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewCustomerPackagesScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

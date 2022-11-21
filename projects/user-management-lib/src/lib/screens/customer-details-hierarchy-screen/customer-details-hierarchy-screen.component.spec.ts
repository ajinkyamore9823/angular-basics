import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerDetailsHierarchyScreenComponent } from './customer-details-hierarchy-screen.component';

describe('CustomerDetailsHierarchyScreenComponent', () => {
  let component: CustomerDetailsHierarchyScreenComponent;
  let fixture: ComponentFixture<CustomerDetailsHierarchyScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CustomerDetailsHierarchyScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerDetailsHierarchyScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

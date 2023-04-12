import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { CustomerDetailsHierarchyScreenComponent } from './customer-details-hierarchy-screen.component';

describe('CustomerDetailsHierarchyScreenComponent', () => {
  let component: CustomerDetailsHierarchyScreenComponent;
  let fixture: ComponentFixture<CustomerDetailsHierarchyScreenComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [CustomerDetailsHierarchyScreenComponent]
    });
    fixture = TestBed.createComponent(CustomerDetailsHierarchyScreenComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });
});

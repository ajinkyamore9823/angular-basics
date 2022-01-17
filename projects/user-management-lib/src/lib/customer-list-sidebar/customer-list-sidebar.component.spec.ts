import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerListSidebarComponent } from './customer-list-sidebar.component';

describe('CustomerListSidebarComponent', () => {
  let component: CustomerListSidebarComponent;
  let fixture: ComponentFixture<CustomerListSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CustomerListSidebarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomerListSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

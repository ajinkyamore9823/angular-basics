import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoftwareManagementLibComponent } from './software-management-lib.component';

describe('SoftwareManagementLibComponent', () => {
  let component: SoftwareManagementLibComponent;
  let fixture: ComponentFixture<SoftwareManagementLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SoftwareManagementLibComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SoftwareManagementLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

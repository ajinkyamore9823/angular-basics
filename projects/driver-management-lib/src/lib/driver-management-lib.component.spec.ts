import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DriverManagementLibComponent } from './driver-management-lib.component';

describe('DriverManagementLibComponent', () => {
  let component: DriverManagementLibComponent;
  let fixture: ComponentFixture<DriverManagementLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DriverManagementLibComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DriverManagementLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

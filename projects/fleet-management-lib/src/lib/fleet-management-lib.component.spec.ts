import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FleetManagementLibComponent } from './fleet-management-lib.component';

describe('FleetManagementLibComponent', () => {
  let component: FleetManagementLibComponent;
  let fixture: ComponentFixture<FleetManagementLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FleetManagementLibComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FleetManagementLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

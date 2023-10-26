import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditVehicleMonitoringComponent } from './edit-vehicle-monitoring.component';

describe('EditVehicleMonitoringComponent', () => {
  let component: EditVehicleMonitoringComponent;
  let fixture: ComponentFixture<EditVehicleMonitoringComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditVehicleMonitoringComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditVehicleMonitoringComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeviceMonitoringMapComponent } from './device-monitoring-map.component';

describe('DeviceMonitoringMapComponent', () => {
  let component: DeviceMonitoringMapComponent;
  let fixture: ComponentFixture<DeviceMonitoringMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeviceMonitoringMapComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeviceMonitoringMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

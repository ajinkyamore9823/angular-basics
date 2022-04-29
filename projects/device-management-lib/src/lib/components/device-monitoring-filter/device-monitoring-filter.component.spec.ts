import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeviceMonitoringFilterComponent } from './device-monitoring-filter.component';

describe('DeviceMonitoringFilterComponent', () => {
  let component: DeviceMonitoringFilterComponent;
  let fixture: ComponentFixture<DeviceMonitoringFilterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeviceMonitoringFilterComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeviceMonitoringFilterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

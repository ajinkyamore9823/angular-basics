import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeviceMonitoringSidebarComponent } from './device-monitoring-sidebar.component';

describe('DeviceMonitoringSidebarComponent', () => {
  let component: DeviceMonitoringSidebarComponent;
  let fixture: ComponentFixture<DeviceMonitoringSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeviceMonitoringSidebarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeviceMonitoringSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

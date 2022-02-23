import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewDeviceMonitorScreenComponent } from './view-device-monitor-screen.component';

describe('ViewDeviceMonitorScreenComponent', () => {
  let component: ViewDeviceMonitorScreenComponent;
  let fixture: ComponentFixture<ViewDeviceMonitorScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewDeviceMonitorScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewDeviceMonitorScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

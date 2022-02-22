import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeviceGroupSidebarComponent } from './device-group-sidebar.component';

describe('DeviceGroupSidebarComponent', () => {
  let component: DeviceGroupSidebarComponent;
  let fixture: ComponentFixture<DeviceGroupSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeviceGroupSidebarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeviceGroupSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeviceListSidebarComponent } from './device-list-sidebar.component';

describe('DeviceListSidebarComponent', () => {
  let component: DeviceListSidebarComponent;
  let fixture: ComponentFixture<DeviceListSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeviceListSidebarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeviceListSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

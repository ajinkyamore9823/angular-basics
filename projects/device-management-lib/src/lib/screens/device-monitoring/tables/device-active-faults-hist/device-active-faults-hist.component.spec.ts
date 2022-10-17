import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeviceActiveFaultsHistComponent } from './device-active-faults-hist.component';

describe('DeviceActiveFaultsHistComponent', () => {
  let component: DeviceActiveFaultsHistComponent;
  let fixture: ComponentFixture<DeviceActiveFaultsHistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeviceActiveFaultsHistComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeviceActiveFaultsHistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

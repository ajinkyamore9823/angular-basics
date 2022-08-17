import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeviceMonFaultcodeHistComponent } from './device-mon-faultcode-hist.component';

describe('DeviceMonFaultcodeHistComponent', () => {
  let component: DeviceMonFaultcodeHistComponent;
  let fixture: ComponentFixture<DeviceMonFaultcodeHistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeviceMonFaultcodeHistComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeviceMonFaultcodeHistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

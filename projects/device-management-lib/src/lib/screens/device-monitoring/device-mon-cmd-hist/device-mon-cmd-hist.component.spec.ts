import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeviceMonCmdHistComponent } from './device-mon-cmd-hist.component';

describe('DeviceMonCmdHistComponent', () => {
  let component: DeviceMonCmdHistComponent;
  let fixture: ComponentFixture<DeviceMonCmdHistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeviceMonCmdHistComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeviceMonCmdHistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

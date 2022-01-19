import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeviceTypeScreenComponent } from './device-type-screen.component';

describe('DeviceTypeScreenComponent', () => {
  let component: DeviceTypeScreenComponent;
  let fixture: ComponentFixture<DeviceTypeScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeviceTypeScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeviceTypeScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

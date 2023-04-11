import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeviceMonEventHistComponent} from './device-mon-faultcode-hist.component';

describe('DeviceMonEventHistComponent', () => {
  let component: DeviceMonEventHistComponent;
  let fixture: ComponentFixture<DeviceMonEventHistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeviceMonEventHistComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeviceMonEventHistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

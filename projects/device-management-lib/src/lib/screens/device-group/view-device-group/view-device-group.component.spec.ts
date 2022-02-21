import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewDeviceGroupComponent } from './view-device-group.component';

describe('ViewDeviceGroupComponent', () => {
  let component: ViewDeviceGroupComponent;
  let fixture: ComponentFixture<ViewDeviceGroupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewDeviceGroupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewDeviceGroupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

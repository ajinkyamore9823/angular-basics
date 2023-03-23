import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeviceStatusCodesComponent } from './device-status-codes.component';

describe('DeviceStatusCodesComponent', () => {
  let component: DeviceStatusCodesComponent;
  let fixture: ComponentFixture<DeviceStatusCodesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DeviceStatusCodesComponent]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeviceStatusCodesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  fit("calling createNewGroup function", () => {

    component.onUploadClicked();
    component.createNewGroup();
    expect(component.createNewGroup).toBeTruthy;
  });
});

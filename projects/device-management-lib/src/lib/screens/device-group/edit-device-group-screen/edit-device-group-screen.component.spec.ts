import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDeviceGroupScreenComponent } from './edit-device-group-screen.component';

describe('EditDeviceGroupScreenComponent', () => {
  let component: EditDeviceGroupScreenComponent;
  let fixture: ComponentFixture<EditDeviceGroupScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditDeviceGroupScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditDeviceGroupScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

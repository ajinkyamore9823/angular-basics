import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDeviceTypeScreenComponent } from './edit-device-type-screen.component';

describe('EditDeviceTypeScreenComponent', () => {
  let component: EditDeviceTypeScreenComponent;
  let fixture: ComponentFixture<EditDeviceTypeScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditDeviceTypeScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditDeviceTypeScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

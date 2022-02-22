import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewDeviceGroupScreenComponent } from './new-device-group-screen.component';

describe('NewDeviceGroupScreenComponent', () => {
  let component: NewDeviceGroupScreenComponent;
  let fixture: ComponentFixture<NewDeviceGroupScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewDeviceGroupScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewDeviceGroupScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

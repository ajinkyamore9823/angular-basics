import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewDeviceScreenComponent } from './new-device-screen.component';

describe('NewUserScreenComponent', () => {
  let component: NewDeviceScreenComponent;
  let fixture: ComponentFixture<NewDeviceScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewDeviceScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewDeviceScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DriverDetailsScreenComponent } from './driver-details-screen.component';

describe('DriverDetailsScreenComponent', () => {
  let component: DriverDetailsScreenComponent;
  let fixture: ComponentFixture<DriverDetailsScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DriverDetailsScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DriverDetailsScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});

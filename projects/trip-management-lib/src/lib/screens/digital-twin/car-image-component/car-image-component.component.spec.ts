import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarImageComponentComponent } from './car-image-component.component';
import { SimpleChange } from '@angular/core';

describe('CarImageComponentComponent', () => {
  let component: CarImageComponentComponent;
  let fixture: ComponentFixture<CarImageComponentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CarImageComponentComponent]
    });
    fixture = TestBed.createComponent(CarImageComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call ngOnChanges', () => {
    let changes: any = {
      previousValue: 'asas',
      currentValue: 'asas',
      firstChange: true
    };
    component.selectedComponent = {
      frontRightTyre: 'good',
      frontLeftTyre: 'good',
      rearRightTyre: 'good',
      rearLeftTyre: 'good',
      batteryStatus: 'good',
      AbsStatus: 'good'
    }
    component.ngOnChanges(changes);
  })
});

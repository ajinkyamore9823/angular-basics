import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleLiionBatteryRulComponent } from './vehicle-liion-battery-rul.component';

describe('VehicleLiionBatteryRulComponent', () => {
  let component: VehicleLiionBatteryRulComponent;
  let fixture: ComponentFixture<VehicleLiionBatteryRulComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VehicleLiionBatteryRulComponent]
    });
    fixture = TestBed.createComponent(VehicleLiionBatteryRulComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

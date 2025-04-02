import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleEngineOilDieselRulComponent } from './vehicle-engine-oil-diesel-rul.component';

describe('VehicleEngineOilDieselRulComponent', () => {
  let component: VehicleEngineOilDieselRulComponent;
  let fixture: ComponentFixture<VehicleEngineOilDieselRulComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VehicleEngineOilDieselRulComponent]
    });
    fixture = TestBed.createComponent(VehicleEngineOilDieselRulComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ElectricPowerSteeringComponent } from './electric-power-steering.component';

describe('ElectricPowerSteeringComponent', () => {
  let component: ElectricPowerSteeringComponent;
  let fixture: ComponentFixture<ElectricPowerSteeringComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ElectricPowerSteeringComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ElectricPowerSteeringComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

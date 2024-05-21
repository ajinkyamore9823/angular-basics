import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ElectricPowerSteeringComponent } from './electric-power-steering.component';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientModule } from '@angular/common/http';

describe('ElectricPowerSteeringComponent', () => {
  let component: ElectricPowerSteeringComponent;
  let fixture: ComponentFixture<ElectricPowerSteeringComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ElectricPowerSteeringComponent ],
      imports: [ RouterTestingModule ,HttpClientModule]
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

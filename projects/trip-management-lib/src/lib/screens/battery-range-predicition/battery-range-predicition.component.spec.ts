import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BatteryRangePredicitionComponent } from './battery-range-predicition.component';

describe('BatteryRangePredicitionComponent', () => {
  let component: BatteryRangePredicitionComponent;
  let fixture: ComponentFixture<BatteryRangePredicitionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BatteryRangePredicitionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BatteryRangePredicitionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

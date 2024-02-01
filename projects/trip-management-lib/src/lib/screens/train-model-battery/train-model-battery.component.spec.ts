import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainModelBatteryComponent } from './train-model-battery.component';

describe('TrainModelBatteryComponent', () => {
  let component: TrainModelBatteryComponent;
  let fixture: ComponentFixture<TrainModelBatteryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TrainModelBatteryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TrainModelBatteryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

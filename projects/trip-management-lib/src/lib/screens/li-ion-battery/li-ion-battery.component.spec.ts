import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LiIonBatteryComponent } from './li-ion-battery.component';

describe('LiIonBatteryComponent', () => {
  let component: LiIonBatteryComponent;
  let fixture: ComponentFixture<LiIonBatteryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LiIonBatteryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LiIonBatteryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

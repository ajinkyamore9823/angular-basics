import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EvBatteryComponent } from './ev-battery.component';

describe('EvBatteryComponent', () => {
  let component: EvBatteryComponent;
  let fixture: ComponentFixture<EvBatteryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EvBatteryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EvBatteryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

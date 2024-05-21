import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EvBatteryComponent } from './ev-battery.component';
import { ActivatedRoute, Router } from '@angular/router';

describe('EvBatteryComponent', () => {
  let component: EvBatteryComponent;
  let fixture: ComponentFixture<EvBatteryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EvBatteryComponent ],
      providers: [
        { provide: ActivatedRoute, useValue: {} },
        { provide: Router, useValue: {} }
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EvBatteryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});

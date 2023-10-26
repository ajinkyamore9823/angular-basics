import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DriverScoreBreakupComponent } from './driver-score-breakup.component';

describe('DriverScoreBreakupComponent', () => {
  let component: DriverScoreBreakupComponent;
  let fixture: ComponentFixture<DriverScoreBreakupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DriverScoreBreakupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DriverScoreBreakupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});

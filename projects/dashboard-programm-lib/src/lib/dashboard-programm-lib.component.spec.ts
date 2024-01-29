import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardProgrammLibComponent } from './dashboard-programm-lib.component';

describe('DashboardProgrammLibComponent', () => {
  let component: DashboardProgrammLibComponent;
  let fixture: ComponentFixture<DashboardProgrammLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DashboardProgrammLibComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DashboardProgrammLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

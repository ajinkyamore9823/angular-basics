import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardTmsComponent } from './dashboard-tms.component';

describe('DashboardTmsComponent', () => {
  let component: DashboardTmsComponent;
  let fixture: ComponentFixture<DashboardTmsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DashboardTmsComponent]
    });
    fixture = TestBed.createComponent(DashboardTmsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

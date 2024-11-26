import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsageBehaviourDashboardComponent } from './usage-behaviour-dashboard.component';

describe('UsageBehaviourDashboardComponent', () => {
  let component: UsageBehaviourDashboardComponent;
  let fixture: ComponentFixture<UsageBehaviourDashboardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UsageBehaviourDashboardComponent]
    });
    fixture = TestBed.createComponent(UsageBehaviourDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

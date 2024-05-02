import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChargingSessionsComponent } from './charging-sessions.component';

describe('ChargingSessionsComponent', () => {
  let component: ChargingSessionsComponent;
  let fixture: ComponentFixture<ChargingSessionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChargingSessionsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChargingSessionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

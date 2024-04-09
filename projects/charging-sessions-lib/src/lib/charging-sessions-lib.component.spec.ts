import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChargingSessionsLibComponent } from './charging-sessions-lib.component';

describe('ChargingSessionsLibComponent', () => {
  let component: ChargingSessionsLibComponent;
  let fixture: ComponentFixture<ChargingSessionsLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChargingSessionsLibComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChargingSessionsLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

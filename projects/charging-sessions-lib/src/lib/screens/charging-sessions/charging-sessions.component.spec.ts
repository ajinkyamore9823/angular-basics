import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChargingSessionsComponent } from './charging-sessions.component';
import { RouterTestingModule } from '@angular/router/testing';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('ChargingSessionsComponent', () => {
  let component: ChargingSessionsComponent;
  let fixture: ComponentFixture<ChargingSessionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChargingSessionsComponent ],
      imports: [RouterTestingModule, MatSnackBarModule,HttpClientTestingModule],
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

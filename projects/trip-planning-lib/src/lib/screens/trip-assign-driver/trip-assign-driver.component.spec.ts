import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TripAssignDriverComponent } from './trip-assign-driver.component';

describe('TripAssignDriverComponent', () => {
  let component: TripAssignDriverComponent;
  let fixture: ComponentFixture<TripAssignDriverComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TripAssignDriverComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TripAssignDriverComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

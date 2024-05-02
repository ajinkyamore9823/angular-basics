import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditTripPlanningComponent } from './edit-trip-planning.component';

describe('EditTripPlanningComponent', () => {
  let component: EditTripPlanningComponent;
  let fixture: ComponentFixture<EditTripPlanningComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditTripPlanningComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditTripPlanningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

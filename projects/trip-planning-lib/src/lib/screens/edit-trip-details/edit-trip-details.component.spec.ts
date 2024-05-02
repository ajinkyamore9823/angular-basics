import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditTripDetailsComponent } from './edit-trip-details.component';

describe('EditTripDetailsComponent', () => {
  let component: EditTripDetailsComponent;
  let fixture: ComponentFixture<EditTripDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditTripDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditTripDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

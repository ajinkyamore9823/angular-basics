import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalenderRangePickerComponent } from './calender-range-picker.component';

describe('CalenderRangePickerComponent', () => {
  let component: CalenderRangePickerComponent;
  let fixture: ComponentFixture<CalenderRangePickerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CalenderRangePickerComponent]
    });
    fixture = TestBed.createComponent(CalenderRangePickerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

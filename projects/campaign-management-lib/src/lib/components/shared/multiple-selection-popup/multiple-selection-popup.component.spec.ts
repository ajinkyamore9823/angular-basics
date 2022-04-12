import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MultipleSelectionPopupComponent } from './multiple-selection-popup.component';

describe('MultipleSelectionPopupComponent', () => {
  let component: MultipleSelectionPopupComponent;
  let fixture: ComponentFixture<MultipleSelectionPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MultipleSelectionPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MultipleSelectionPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

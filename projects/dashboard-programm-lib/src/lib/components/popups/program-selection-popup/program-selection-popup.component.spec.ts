import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramSelectionPopupComponent } from './program-selection-popup.component';

describe('ProgramSelectionPopupComponent', () => {
  let component: ProgramSelectionPopupComponent;
  let fixture: ComponentFixture<ProgramSelectionPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProgramSelectionPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProgramSelectionPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

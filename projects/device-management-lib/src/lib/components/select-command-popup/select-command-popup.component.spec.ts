import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectCommandPopupComponent } from './select-command-popup.component';

describe('SelectCommandPopupComponent', () => {
  let component: SelectCommandPopupComponent;
  let fixture: ComponentFixture<SelectCommandPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SelectCommandPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SelectCommandPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

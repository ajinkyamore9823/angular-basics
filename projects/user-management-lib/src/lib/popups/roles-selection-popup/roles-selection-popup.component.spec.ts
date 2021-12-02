import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RolesSelectionPopupComponent } from './roles-selection-popup.component';

describe('RolesSelectionPopupComponent', () => {
  let component: RolesSelectionPopupComponent;
  let fixture: ComponentFixture<RolesSelectionPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RolesSelectionPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RolesSelectionPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

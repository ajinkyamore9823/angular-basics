import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignChangeSuccessPopupComponent } from './campaign-change-success-popup.component';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';

describe('CampaignChangeSuccessPopupComponent', () => {
  let component: CampaignChangeSuccessPopupComponent;
  let fixture: ComponentFixture<CampaignChangeSuccessPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CampaignChangeSuccessPopupComponent ],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: {} }, // Provide an empty object or mock data
        { provide: MatDialogRef, useValue: {} } // Provide an empty object or mock MatDialogRef
      ],
      imports: [ MatDialogModule ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CampaignChangeSuccessPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

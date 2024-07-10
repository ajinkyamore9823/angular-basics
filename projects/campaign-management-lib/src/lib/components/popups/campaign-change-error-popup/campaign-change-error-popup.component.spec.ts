import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignChangeErrorPopupComponent } from './campaign-change-error-popup.component';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';

describe('CampaignChangeErrorPopupComponent', () => {
  let component: CampaignChangeErrorPopupComponent;
  let fixture: ComponentFixture<CampaignChangeErrorPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CampaignChangeErrorPopupComponent ],
      imports: [MatDialogModule],
      providers: [
        { 
          provide: MAT_DIALOG_DATA, 
          useValue: { isApiError: true, action: 'CREATE', campaignName: 'Test Campaign' } // Provide necessary data
        },
        { provide: MatDialogRef, useValue: {} },
        { provide: MatDialog, useValue: {} }
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CampaignChangeErrorPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

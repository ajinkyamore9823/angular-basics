import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CampaignChangeConfirmationPopupComponent } from './campaign-change-confirmation-popup.component';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';

describe('CampaignChangeConfirmationPopupComponent', () => {
  let component: CampaignChangeConfirmationPopupComponent;
  let fixture: ComponentFixture<CampaignChangeConfirmationPopupComponent>;
  let mockMatDialog: MatDialog;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        TranslateModule.forRoot(),
      ],
      declarations: [ CampaignChangeConfirmationPopupComponent ],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: {} }, // Provide an empty object or mock data
        { provide: MatDialogRef, useValue: {} },
        { provide: MatDialog, useValue: mockMatDialog }
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CampaignChangeConfirmationPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

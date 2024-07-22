import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignConfirmationPopupComponent } from './campaign-confirmation-popup.component';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';

describe('CampaignConfirmationPopupComponent', () => {
  let component: CampaignConfirmationPopupComponent;
  let fixture: ComponentFixture<CampaignConfirmationPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CampaignConfirmationPopupComponent ],
      imports: [ 
        MatDialogModule,
        TranslateModule.forRoot() 
      ],
      providers: [
        {
          provide: MAT_DIALOG_DATA, 
          useValue: { 
            isApprovalRequest: true, 
            alert: { displayMessage: 'Test Alert Message' }
          }
        },
        { provide: MatDialogRef, useValue: {} } // mock MatDialogRef
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CampaignConfirmationPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

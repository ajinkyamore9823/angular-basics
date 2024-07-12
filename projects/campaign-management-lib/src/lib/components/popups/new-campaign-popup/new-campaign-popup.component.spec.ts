import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewCampaignPopupComponent } from './new-campaign-popup.component';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';


describe('NewCampaignPopupComponent', () => {
  let component: NewCampaignPopupComponent;
  let fixture: ComponentFixture<NewCampaignPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewCampaignPopupComponent ],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: {} }, // Provide an empty object or mock data
        { provide: MatDialogRef, useValue: {} } // Provide an empty object or mock MatDialogRef
      ],
      imports: [ MatDialogModule ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewCampaignPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

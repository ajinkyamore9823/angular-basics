import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignChangeConfirmationPopupComponent } from './campaign-change-confirmation-popup.component';

describe('CampaignChangeConfirmationPopupComponent', () => {
  let component: CampaignChangeConfirmationPopupComponent;
  let fixture: ComponentFixture<CampaignChangeConfirmationPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CampaignChangeConfirmationPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CampaignChangeConfirmationPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});

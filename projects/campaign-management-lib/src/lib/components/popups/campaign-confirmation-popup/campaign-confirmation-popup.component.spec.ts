import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignConfirmationPopupComponent } from './campaign-confirmation-popup.component';

describe('CampaignConfirmationPopupComponent', () => {
  let component: CampaignConfirmationPopupComponent;
  let fixture: ComponentFixture<CampaignConfirmationPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CampaignConfirmationPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CampaignConfirmationPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});

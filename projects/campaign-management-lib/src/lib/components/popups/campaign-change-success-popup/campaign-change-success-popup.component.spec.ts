import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignChangeSuccessPopupComponent } from './campaign-change-success-popup.component';

describe('CampaignChangeSuccessPopupComponent', () => {
  let component: CampaignChangeSuccessPopupComponent;
  let fixture: ComponentFixture<CampaignChangeSuccessPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CampaignChangeSuccessPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CampaignChangeSuccessPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});

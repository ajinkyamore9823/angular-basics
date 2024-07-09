import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignChangeErrorPopupComponent } from './campaign-change-error-popup.component';

describe('CampaignChangeErrorPopupComponent', () => {
  let component: CampaignChangeErrorPopupComponent;
  let fixture: ComponentFixture<CampaignChangeErrorPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CampaignChangeErrorPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CampaignChangeErrorPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});

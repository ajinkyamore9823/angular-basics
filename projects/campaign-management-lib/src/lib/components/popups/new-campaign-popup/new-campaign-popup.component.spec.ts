import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewCampaignPopupComponent } from './new-campaign-popup.component';

describe('NewCampaignPopupComponent', () => {
  let component: NewCampaignPopupComponent;
  let fixture: ComponentFixture<NewCampaignPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewCampaignPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewCampaignPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateSoftwareCampaignComponent } from './create-software-campaign.component';

describe('CreateSoftwareCampaignComponent', () => {
  let component: CreateSoftwareCampaignComponent;
  let fixture: ComponentFixture<CreateSoftwareCampaignComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateSoftwareCampaignComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateSoftwareCampaignComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoftwareCampaignDetailsScreenComponent } from './software-campaign-details-screen.component';

describe('SoftwareCampaignDetailsScreenComponent', () => {
  let component: SoftwareCampaignDetailsScreenComponent;
  let fixture: ComponentFixture<SoftwareCampaignDetailsScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SoftwareCampaignDetailsScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SoftwareCampaignDetailsScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

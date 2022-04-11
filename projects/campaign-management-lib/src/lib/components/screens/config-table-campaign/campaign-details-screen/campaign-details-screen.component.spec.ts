import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignDetailsScreenComponent } from './campaign-details-screen.component';

describe('CampaignDetailsScreenComponent', () => {
  let component: CampaignDetailsScreenComponent;
  let fixture: ComponentFixture<CampaignDetailsScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CampaignDetailsScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CampaignDetailsScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

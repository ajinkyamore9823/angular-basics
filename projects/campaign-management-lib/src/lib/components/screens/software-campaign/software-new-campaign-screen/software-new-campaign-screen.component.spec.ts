import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoftwareNewCampaignScreenComponent } from './software-new-campaign-screen.component';

describe('SoftwareNewCampaignScreenComponent', () => {
  let component: SoftwareNewCampaignScreenComponent;
  let fixture: ComponentFixture<SoftwareNewCampaignScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SoftwareNewCampaignScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SoftwareNewCampaignScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

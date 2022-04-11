import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewCampaignScreenComponent } from './new-campaign-screen.component';

describe('NewCampaignScreenComponent', () => {
  let component: NewCampaignScreenComponent;
  let fixture: ComponentFixture<NewCampaignScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewCampaignScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewCampaignScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

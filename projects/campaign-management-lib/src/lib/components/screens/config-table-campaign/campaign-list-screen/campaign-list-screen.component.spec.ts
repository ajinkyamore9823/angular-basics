import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignListScreenComponent } from './campaign-list-screen.component';

describe('CampaignListScreenComponent', () => {
  let component: CampaignListScreenComponent;
  let fixture: ComponentFixture<CampaignListScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CampaignListScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CampaignListScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

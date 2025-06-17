import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignManagementLibComponent } from './campaign-management-lib.component';

describe('CampaignManagementLibComponent', () => {
  let component: CampaignManagementLibComponent;
  let fixture: ComponentFixture<CampaignManagementLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CampaignManagementLibComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CampaignManagementLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { TestBed } from '@angular/core/testing';

import { CampaignManagementLibService } from './campaign-management-lib.service';

describe('CampaignManagementLibService', () => {
  let service: CampaignManagementLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CampaignManagementLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

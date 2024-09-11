import { TestBed } from '@angular/core/testing';
import { CampaignRequestResourceService } from "./campaignRequestResource.service";

describe("CampaignRequestResourceService", () => {
  let service: CampaignRequestResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CampaignRequestResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

import { TestBed } from '@angular/core/testing';
import { CampaignDataResourceService } from "./campaignDataResource.service";

describe("CampaignDataResourceService", () => {
  let service: CampaignDataResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CampaignDataResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

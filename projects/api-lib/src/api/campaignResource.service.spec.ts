import { TestBed } from '@angular/core/testing';
import { CampaignResourceService } from "./campaignResource.service";

describe("CampaignResourceService", () => {
  let service: CampaignResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CampaignResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

import { TestBed } from '@angular/core/testing';
import { AssetSummaryResourceService } from "./assetSummaryResource.service";

describe("AssetSummaryResourceService", () => {
  let service: AssetSummaryResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AssetSummaryResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

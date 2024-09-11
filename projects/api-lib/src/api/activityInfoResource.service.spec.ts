import { TestBed } from '@angular/core/testing';
import { ActivityInfoResourceService } from "./activityInfoResource.service";

describe("ActivityInfoResourceService", () => {
  let service: ActivityInfoResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ActivityInfoResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

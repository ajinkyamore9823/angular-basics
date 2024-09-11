import { TestBed } from '@angular/core/testing';
import { ContentVersionResourceService } from "./contentVersionResource.service";

describe("ContentVersionResourceService", () => {
  let service: ContentVersionResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ContentVersionResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

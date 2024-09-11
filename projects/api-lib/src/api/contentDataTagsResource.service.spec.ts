import { TestBed } from '@angular/core/testing';
import { ContentDataTagsResourceService } from "./contentDataTagsResource.service";

describe("ContentDataTagsResourceService", () => {
  let service: ContentDataTagsResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ContentDataTagsResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

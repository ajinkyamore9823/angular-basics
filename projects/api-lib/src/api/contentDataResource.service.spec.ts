import { TestBed } from '@angular/core/testing';
import { ContentDataResourceService } from "./contentDataResource.service";

describe("ContentDataResourceService", () => {
  let service: ContentDataResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ContentDataResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

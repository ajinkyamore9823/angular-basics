import { TestBed } from '@angular/core/testing';
import { ContentDataMappingResourceService } from "./contentDataMappingResource.service";

describe("ContentDataMappingResourceService", () => {
  let service: ContentDataMappingResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ContentDataMappingResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

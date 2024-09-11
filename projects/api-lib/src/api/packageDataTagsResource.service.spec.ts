import { TestBed } from '@angular/core/testing';
import { PackageDataTagsResourceService } from "./packageDataTagsResource.service";

describe("PackageDataTagsResourceService", () => {
  let service: PackageDataTagsResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PackageDataTagsResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

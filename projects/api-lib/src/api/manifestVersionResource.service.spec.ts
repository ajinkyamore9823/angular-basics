import { TestBed } from '@angular/core/testing';
import { ManifestVersionResourceService } from "./manifestVersionResource.service";

describe("ManifestVersionResourceService", () => {
  let service: ManifestVersionResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ManifestVersionResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

import { TestBed } from '@angular/core/testing';
import { PackageDataResourceService } from "./packageDataResource.service";

describe("PackageDataResourceService", () => {
  let service: PackageDataResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PackageDataResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

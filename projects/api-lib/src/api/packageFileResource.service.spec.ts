import { TestBed } from '@angular/core/testing';
import { PackageFileResourceService } from "./packageFileResource.service";

describe("PackageFileResourceService", () => {
  let service: PackageFileResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PackageFileResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

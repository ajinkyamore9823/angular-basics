import { TestBed } from '@angular/core/testing';
import { DevicePackageResourceService } from "./devicePackageResource.service";

describe("DevicePackageResourceService", () => {
  let service: DevicePackageResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DevicePackageResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

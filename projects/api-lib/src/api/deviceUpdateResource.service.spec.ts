import { TestBed } from '@angular/core/testing';
import { DeviceUpdateResourceService } from "./deviceUpdateResource.service";

describe("DeviceUpdateResourceService", () => {
  let service: DeviceUpdateResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DeviceUpdateResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

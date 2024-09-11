import { TestBed } from '@angular/core/testing';
import { DeviceResourceService } from "./deviceResource.service";

describe("DeviceResourceService", () => {
  let service: DeviceResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DeviceResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

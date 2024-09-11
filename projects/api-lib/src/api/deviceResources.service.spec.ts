import { TestBed } from '@angular/core/testing';
import { DeviceResourcesService } from "./deviceResources.service";

describe("DeviceResourcesService", () => {
  let service: DeviceResourcesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DeviceResourcesService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

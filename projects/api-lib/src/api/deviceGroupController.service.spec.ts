import { TestBed } from '@angular/core/testing';
import { DeviceGroupControllerService } from "./deviceGroupController.service";

describe("DeviceGroupControllerService", () => {
  let service: DeviceGroupControllerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DeviceGroupControllerService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

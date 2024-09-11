import { TestBed } from '@angular/core/testing';
import { DeviceTypeControllerService } from "./deviceTypeController.service";

describe("DeviceTypeControllerService", () => {
  let service: DeviceTypeControllerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DeviceTypeControllerService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

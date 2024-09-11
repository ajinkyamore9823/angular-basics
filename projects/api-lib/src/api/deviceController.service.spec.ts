import { TestBed } from '@angular/core/testing';
import { DeviceControllerService } from "./deviceController.service";

describe("DeviceControllerService", () => {
  let service: DeviceControllerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DeviceControllerService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

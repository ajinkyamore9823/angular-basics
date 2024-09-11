import { TestBed } from '@angular/core/testing';
import { BatteryRangeControllerService } from "./batteryRangeController.service";

describe("BatteryRangeControllerService", () => {
  let service: BatteryRangeControllerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BatteryRangeControllerService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

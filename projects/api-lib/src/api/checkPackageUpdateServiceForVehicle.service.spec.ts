import { TestBed } from '@angular/core/testing';
import { CheckPackageUpdateServiceForVehicleService } from "./checkPackageUpdateServiceForVehicle.service";

describe("CheckPackageUpdateServiceForVehicleService", () => {
  let service: CheckPackageUpdateServiceForVehicleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CheckPackageUpdateServiceForVehicleService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

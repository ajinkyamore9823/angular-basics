import { TestBed } from '@angular/core/testing';
import { PackageUpdateListServiceForVehicleService } from "./packageUpdateListServiceForVehicle.service";

describe("PackageUpdateListServiceForVehicleService", () => {
  let service: PackageUpdateListServiceForVehicleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PackageUpdateListServiceForVehicleService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

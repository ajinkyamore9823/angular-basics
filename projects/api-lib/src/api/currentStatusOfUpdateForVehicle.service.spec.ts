import { TestBed } from '@angular/core/testing';
import { CurrentStatusOfUpdateForVehicleService } from "./currentStatusOfUpdateForVehicle.service";

describe("CurrentStatusOfUpdateForVehicleService", () => {
  let service: CurrentStatusOfUpdateForVehicleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CurrentStatusOfUpdateForVehicleService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

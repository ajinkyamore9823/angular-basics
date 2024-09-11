import { TestBed } from '@angular/core/testing';
import { DriverScoreControllerService } from "./driverScoreController.service";

describe("DriverScoreControllerService", () => {
  let service: DriverScoreControllerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DriverScoreControllerService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

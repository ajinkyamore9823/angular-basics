import { TestBed } from '@angular/core/testing';
import { FaultControllerService } from "./faultController.service";

describe("FaultControllerService", () => {
  let service: FaultControllerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FaultControllerService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

import { TestBed } from '@angular/core/testing';
import { DtcMasterControllerService } from "./dtcMasterController.service";

describe("DtcMasterControllerService", () => {
  let service: DtcMasterControllerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DtcMasterControllerService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

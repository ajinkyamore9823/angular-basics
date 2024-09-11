import { TestBed } from '@angular/core/testing';
import { DtcControllerService } from "./dtcController.service";

describe("DtcControllerService", () => {
  let service: DtcControllerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DtcControllerService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

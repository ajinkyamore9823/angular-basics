import { TestBed } from '@angular/core/testing';
import { CertificateControllerService } from "./certificateController.service";

describe("CertificateControllerService", () => {
  let service: CertificateControllerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CertificateControllerService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

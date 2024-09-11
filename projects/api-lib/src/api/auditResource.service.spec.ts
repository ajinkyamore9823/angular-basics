import { TestBed } from '@angular/core/testing';
import { AuditResourceService } from "./auditResource.service";

describe("AuditResourceService", () => {
  let service: AuditResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuditResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

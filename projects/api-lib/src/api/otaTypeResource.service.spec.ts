import { TestBed } from '@angular/core/testing';
import { OtaTypeResourceService } from "./otaTypeResource.service";

describe("OtaTypeResourceService", () => {
  let service: OtaTypeResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OtaTypeResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

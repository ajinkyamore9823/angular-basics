import { TestBed } from '@angular/core/testing';
import { KdmServerResourceService } from "./kdmServerResource.service";

describe("KdmServerResourceService", () => {
  let service: KdmServerResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(KdmServerResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

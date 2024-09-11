import { TestBed } from '@angular/core/testing';
import { BatchDetailResourceService } from "./batchDetailResource.service";

describe("BatchDetailResourceService", () => {
  let service: BatchDetailResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BatchDetailResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

import { TestBed } from '@angular/core/testing';
import { BinaryFileDetailsResourceService } from "./binaryFileDetailsResource.service";

describe("BinaryFileDetailsResourceService", () => {
  let service: BinaryFileDetailsResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BinaryFileDetailsResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

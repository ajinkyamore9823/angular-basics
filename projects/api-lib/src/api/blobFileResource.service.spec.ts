import { TestBed } from '@angular/core/testing';
import { BlobFileResourceService } from "./blobFileResource.service";

describe("BlobFileResourceService", () => {
  let service: BlobFileResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BlobFileResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

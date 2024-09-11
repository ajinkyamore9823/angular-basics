import { TestBed } from '@angular/core/testing';
import { FileUploadRequestResourceService } from "./fileUploadRequestResource.service";

describe("FileUploadRequestResourceService", () => {
  let service: FileUploadRequestResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FileUploadRequestResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});

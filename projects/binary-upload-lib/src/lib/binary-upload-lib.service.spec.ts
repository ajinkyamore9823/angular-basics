import { TestBed } from '@angular/core/testing';

import { BinaryUploadLibService } from './binary-upload-lib.service';

describe('BinaryUploadLibService', () => {
  let service: BinaryUploadLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BinaryUploadLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

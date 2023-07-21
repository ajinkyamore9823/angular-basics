import { TestBed } from '@angular/core/testing';

import { SoftwarePackagenewLibService } from './software-packagenew-lib.service';

describe('SoftwarePackagenewLibService', () => {
  let service: SoftwarePackagenewLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SoftwarePackagenewLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

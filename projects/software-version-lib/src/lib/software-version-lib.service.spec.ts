import { TestBed } from '@angular/core/testing';

import { SoftwareVersionLibService } from './software-version-lib.service';

describe('SoftwareVersionLibService', () => {
  let service: SoftwareVersionLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SoftwareVersionLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

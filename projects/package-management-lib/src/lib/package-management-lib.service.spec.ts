import { TestBed } from '@angular/core/testing';

import { PackageManagementLibService } from './package-management-lib.service';

describe('PackageManagementLibService', () => {
  let service: PackageManagementLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PackageManagementLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

import { TestBed } from '@angular/core/testing';

import { SoftwareManagementLibService } from './software-management-lib.service';

describe('SoftwareManagementLibService', () => {
  let service: SoftwareManagementLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SoftwareManagementLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

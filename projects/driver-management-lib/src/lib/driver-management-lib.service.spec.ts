import { TestBed } from '@angular/core/testing';

import { DriverManagementLibService } from './driver-management-lib.service';

describe('DriverManagementLibService', () => {
  let service: DriverManagementLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DriverManagementLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

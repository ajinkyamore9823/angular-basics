import { TestBed } from '@angular/core/testing';

import { FleetManagementLibService } from './fleet-management-lib.service';

describe('FleetManagementLibService', () => {
  let service: FleetManagementLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FleetManagementLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

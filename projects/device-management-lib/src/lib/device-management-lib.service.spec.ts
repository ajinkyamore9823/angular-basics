import { TestBed } from '@angular/core/testing';

import { DeviceManagementLibService } from './device-management-lib.service';

describe('DeviceManagementLibService', () => {
  let service: DeviceManagementLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DeviceManagementLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

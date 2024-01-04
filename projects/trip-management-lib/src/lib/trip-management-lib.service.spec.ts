import { TestBed } from '@angular/core/testing';

import { TripManagementLibService } from './trip-management-lib.service';

describe('TripManagementLibService', () => {
  let service: TripManagementLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TripManagementLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

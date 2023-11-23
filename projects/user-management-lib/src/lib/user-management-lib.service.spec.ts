import { TestBed } from '@angular/core/testing';

import { UserManagementLibService } from './user-management-lib.service';

describe('UserManagementLibService', () => {
  let service: UserManagementLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserManagementLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

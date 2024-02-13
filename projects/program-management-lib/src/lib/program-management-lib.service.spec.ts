import { TestBed } from '@angular/core/testing';

import { ProgramManagementLibService } from './program-management-lib.service';

describe('ProgramManagementLibService', () => {
  let service: ProgramManagementLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProgramManagementLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

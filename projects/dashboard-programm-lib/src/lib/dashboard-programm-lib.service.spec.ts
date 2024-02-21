import { TestBed } from '@angular/core/testing';

import { DashboardProgrammLibService } from './dashboard-programm-lib.service';

describe('DashboardProgrammLibService', () => {
  let service: DashboardProgrammLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DashboardProgrammLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

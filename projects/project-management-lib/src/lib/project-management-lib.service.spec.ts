import { TestBed } from '@angular/core/testing';

import { ProjectManagementLibService } from './project-management-lib.service';

describe('ProjectManagementLibService', () => {
  let service: ProjectManagementLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProjectManagementLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

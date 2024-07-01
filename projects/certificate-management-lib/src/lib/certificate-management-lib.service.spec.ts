import { TestBed } from '@angular/core/testing';

import { CertificateManagementLibService } from './certificate-management-lib.service';

describe('CertificateManagementLibService', () => {
  let service: CertificateManagementLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CertificateManagementLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

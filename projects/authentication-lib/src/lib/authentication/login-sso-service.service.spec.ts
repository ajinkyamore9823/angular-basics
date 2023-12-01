import { TestBed } from '@angular/core/testing';

import { LoginSsoServiceService } from './login-sso-service.service';

describe('LoginSsoServiceService', () => {
  let service: LoginSsoServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoginSsoServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

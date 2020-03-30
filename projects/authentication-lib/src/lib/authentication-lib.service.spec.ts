import { TestBed } from '@angular/core/testing';

import { AuthenticationLibService } from './authentication-lib.service';

describe('AuthenticationLibService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: AuthenticationLibService = TestBed.get(AuthenticationLibService);
    expect(service).toBeTruthy();
  });
});

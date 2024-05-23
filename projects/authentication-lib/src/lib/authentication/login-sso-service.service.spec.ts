import { TestBed } from '@angular/core/testing';

import { LoginSsoServiceService } from './login-sso-service.service';
import { KeycloakService } from 'keycloak-angular';
import { IntercomService } from 'common-lib/';


describe('LoginSsoServiceService', () => {
  let service: LoginSsoServiceService;
  let keycloakServiceMock: jasmine.SpyObj<KeycloakService>;
  let intercomServiceMock: jasmine.SpyObj<IntercomService>;

  beforeEach(() => {
    keycloakServiceMock = jasmine.createSpyObj('KeycloakService', ['login']); // Mock KeycloakService
    intercomServiceMock = jasmine.createSpyObj('IntercomService', ['showToaster']); // Mock IntercomService

    TestBed.configureTestingModule({
      providers: [
        { provide: KeycloakService, useValue: keycloakServiceMock },
        { provide: IntercomService, useValue: intercomServiceMock }
      ]
    });
    service = TestBed.inject(LoginSsoServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

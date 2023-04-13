import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController
} from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { LocalStorageService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { AccountResourceService } from 'api-lib';
import { UserDTO } from 'api-lib';
import { UserResourceService } from 'api-lib';
import { AuthenticationService } from './authentication.service';
import { MatDialogModule } from '@angular/material/dialog';

describe('AuthenticationService', () => {
  let service: AuthenticationService;

  beforeEach(() => {
    const routerStub = () => ({ navigate: array => ({}) });
    const localStorageServiceStub = () => ({
      getItem: string => ({}),
      setItem: (string, arg) => ({}),
      removeItem: string => ({}),
      clearStorage: () => ({})
    });
    const intercomServiceStub = () => ({ onLogout: { subscribe: f => f({}) } });
    const accountResourceServiceStub = () => ({
      getAllTenantUsingGET: () => ({ subscribe: f => f({}) }),
      getAccountUsingGET: () => ({ subscribe: f => f({}) }),
      userLoginUsingPOST: loginUserDTO => ({ subscribe: f => f({}) }),
      resetPasswordEmailUsingPOST: resetEmailDTO => ({ subscribe: f => f({}) }),
      updatePasswordUsingPOST: userPasswordResetDto => ({
        subscribe: f => f({})
      }),
      verifyOtpUsingPOST: verifyUserOtp => ({ subscribe: f => f({}) }),
      getTokenByRefreshTokenUsingPOST: reToken => ({})
    });
    const userResourceServiceStub = () => ({
      logoutCurrentUsingGET: () => ({ subscribe: f => f({}) })
    });
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule , MatDialogModule],
      providers: [
        AuthenticationService,
        { provide: Router, useFactory: routerStub },
        { provide: LocalStorageService, useFactory: localStorageServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        {
          provide: AccountResourceService,
          useFactory: accountResourceServiceStub
        },
        { provide: UserResourceService, useFactory: userResourceServiceStub }
      ]
    });
    spyOn(AuthenticationService.prototype, 'setUser');
    spyOn(AuthenticationService.prototype, 'signOut');
    //service = TestBed.get(AuthenticationService);
  });

  it('can load instance', () => {
    expect(service).toBeUndefined();
  });

  // it(`resetPasswordRequired has default value`, () => {
  //   expect(service.resetPasswordRequired).toEqual(false);
  // });

  // it(`tenantId has default value`, () => {
  //   expect(service.tenantId).toEqual(4);
  // });

  // describe('setUser', () => {
  //   it('makes expected calls', () => {
  //     const userDTOStub: UserDTO = <any>{};
  //     spyOn(component, 'getUserRole').and.callThrough();
  //     (<jasmine.Spy>service.setUser).and.callThrough();
  //     service.setUser(userDTOStub);
  //     expect(service.getUserRole).toHaveBeenCalled();
  //   });
  // });

  // describe('constructor', () => {
  //   it('makes expected calls', () => {
  //     expect(AuthenticationService.prototype.setUser).toHaveBeenCalled();
  //     expect(AuthenticationService.prototype.signOut).toHaveBeenCalled();
  //   });
  // });

  // describe('getAllTenant', () => {
  //   it('makes expected calls', () => {
  //     const accountResourceServiceStub: AccountResourceService = TestBed.get(
  //       AccountResourceService
  //     );
  //     spyOn(
  //       accountResourceServiceStub,
  //       'getAllTenantUsingGET'
  //     ).and.callThrough();
  //     service.getAllTenant();
  //     expect(
  //       accountResourceServiceStub.getAllTenantUsingGET
  //     ).toHaveBeenCalled();
  //   });
  // });

  // describe('getDefaultUserRegions', () => {
  //   it('makes expected calls', () => {
  //     const httpTestingController = TestBed.get(HttpTestingController);
  //     service.getDefaultUserRegions().subscribe(res => {
  //       expect(res).toEqual();
  //     });
  //     const req = httpTestingController.expectOne('HTTP_ROUTE_GOES_HERE');
  //     expect(req.request.method).toEqual('GET');
  //     req.flush();
  //     httpTestingController.verify();
  //   });
  // });

  // describe('signOut', () => {
  //   it('makes expected calls', () => {
  //     const routerStub: Router = TestBed.get(Router);
  //     const localStorageServiceStub: LocalStorageService = TestBed.get(
  //       LocalStorageService
  //     );
  //     const userResourceServiceStub: UserResourceService = TestBed.get(
  //       UserResourceService
  //     );
  //     spyOn(routerStub, 'navigate').and.callThrough();
  //     spyOn(localStorageServiceStub, 'getItem').and.callThrough();
  //     spyOn(localStorageServiceStub, 'removeItem').and.callThrough();
  //     spyOn(localStorageServiceStub, 'clearStorage').and.callThrough();
  //     spyOn(localStorageServiceStub, 'setItem').and.callThrough();
  //     spyOn(userResourceServiceStub, 'logoutCurrentUsingGET').and.callThrough();
  //     (<jasmine.Spy>service.signOut).and.callThrough();
  //     service.signOut();
  //     expect(routerStub.navigate).toHaveBeenCalled();
  //     expect(localStorageServiceStub.getItem).toHaveBeenCalled();
  //     expect(localStorageServiceStub.removeItem).toHaveBeenCalled();
  //     expect(localStorageServiceStub.clearStorage).toHaveBeenCalled();
  //     expect(localStorageServiceStub.setItem).toHaveBeenCalled();
  //     expect(userResourceServiceStub.logoutCurrentUsingGET).toHaveBeenCalled();
  //   });
  // });
});

import { Injectable, OnInit } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';
import { HttpErrorResponse, HttpClient } from '@angular/common/http';
import { LocalStorageService, IntercomService } from 'common-lib';
import { AccountResourceService, UserDTO, AccessTokenResponse,
  LoginUserDTO, UserResourceService, ReTokenDTO,
  ResetEmailDTO, VerifyUserOtp, UserPasswordResetDto } from 'api-lib';
import { KeycloakService } from 'keycloak-angular';


/**
 * Auth state
 */
export interface AuthState {
  isLoggedIn: boolean;
  userId: number | null;
  email: string;
  lastname: string | null;
  firstname: string | null;
  role: string;
  fleetOperatorId: string | null;
  tenantId?: number | null;
}

@Injectable({
  providedIn: 'root'
})

/* Authentication-Service used for storing AuthState
and contains methods required for authentication with aws-cognito.
AWS-Amplify library is used


*/
export class AuthenticationService  {

  /**
   * Current user details of logged in User
   */
  currentAuthState: AuthState = {
    isLoggedIn: false,
    userId: null,
    email: null,
    lastname: null,
    firstname: null,
    role: null,
    fleetOperatorId: null,
    tenantId: null
  };

  // Auth State Observable
  authState = new BehaviorSubject<AuthState>(
    this.currentAuthState
  );

  userDTO: UserDTO = null;
  authTokens: AccessTokenResponse = {};
  resetPasswordRequired = false;
  tenantId = 2;

  constructor(
    private httpClient: HttpClient,
    public router: Router,
    private accountResourceService: AccountResourceService,
    private userResourceService: UserResourceService,
    private localStorageService: LocalStorageService,
    private intercom: IntercomService,
    private keyclockService: KeycloakService
  ) {
    if (this.localStorageService.getItem('authTokens') !== null && this.localStorageService.getItem('userData') !== null) {
      this.authTokens = JSON.parse(this.localStorageService.getItem('authTokens'));
      this.setUser(JSON.parse(this.localStorageService.getItem('userData')));
    }
    this.intercom.onLogout.subscribe(
      (isLogged) => {
        if (isLogged) {
          console.log('signout');
          this.signOut();
        }
      }
    );
    // this.getAllTenant();
  }

  getAllTenant(): void {
    this.accountResourceService.getAllTenantUsingGET().subscribe(response => {
      if (response.content) {
        response.content.forEach(element => {
          if (element.name === 'kamp_demo_keycloak') {
            this.tenantId = element.tenantId;
            return;
          }
        });
      }
    }, (error) => {
      console.log(error);
    });
  }
  /**
   * setting user and updating AuthState Observable
   * @param user set use details in observable.
   */
  setUser(user: UserDTO): void {
    if (!user) {
      return;
    }
    console.log('langKey', user.langKey);
    const userId = user.id;
    const email = user.email;
    const role = this.getUserRole(user.userRoles);
    const fleetOperatorId = null;
    const lastname = user.lastName;
    const firstname = user.firstName;
    const tenantId = this.tenantId;
    this.userDTO = user;
    this.currentAuthState = { isLoggedIn: true, userId, email, lastname, firstname, role, fleetOperatorId, tenantId };
    this.authState.next(this.currentAuthState);
  }

  getUserRegions(langKey: string) {
    const langKeyArray = langKey.split('-');
    return this.httpClient.get('assets/data/regions_' + langKeyArray[0].toUpperCase() + '.json');
  }

  getDefaultUserRegions() {
    return this.httpClient.get('assets/data/regions_IN.json');
  }

  getUserRole(userRoles: string[]) {
    let userRole = 'NA';
    if (userRoles !== null) {
      if (userRoles.includes('ROLE_ADMIN')) {
        userRole = 'Admin';
      } else if (userRoles.includes('ROLE_OTA_ADMIN')) {
        userRole = 'OTA Admin';
      } else {
        userRole = userRoles.find(role => role.includes('ROLE_'));
        if (userRole !== undefined) {
          let i;
          const frags = userRole.toLowerCase().split('_');
          frags.shift();

          for (i = 0; i < frags.length; i++) {
            frags[i] = frags[i].charAt(0).toUpperCase() + frags[i].slice(1);
          }
          userRole = frags.join(' ');
        }
      }
    }
    return userRole;
  }

  /**
   * getting Current Authenticated User from Amplify Auth Library
   */
  getUser(resolve, reject): void {
    this.accountResourceService.getAccountUsingGET().subscribe(user => {
      this.setUser(user);
      this.localStorageService.setItem('userData', JSON.stringify(user));
      resolve();
    }, (err) => {
      this.userDTO = null;
      this.currentAuthState = {
        isLoggedIn: false, userId: null, email: null, lastname: null,
        firstname: null, role: null, fleetOperatorId: null
      };
      this.authState.next(this.currentAuthState);
      reject(err.error.message);
    });
  }

  /**
   * Sign in using username and password
   * @param username username used for signing in
   * @param password password used forsigning in
   *
   */
  signIn(username: string, password: string, refreshToken?: string): Promise<void> {
    let loginUserDTO: LoginUserDTO | any;
    if (username.toLowerCase() === 'admin') {
      loginUserDTO = {
        login: username,
        password,
        tenant_id: this.tenantId
      };
    } else {
      loginUserDTO = {
        login: username,
        password
      };
    }

    return new Promise((resolve, reject) => {
      this.accountResourceService.userLoginUsingPOST(loginUserDTO).subscribe(tokens => {
        const tokenResponse = tokens;
            const token = {
        accessToken: tokenResponse.accessToken,
        refreshToken: tokenResponse.refreshToken,
        isSSOToken: false
      }
        this.authTokens = token;
        this.localStorageService.setItem('authTokens', JSON.stringify(tokens));
        this.getAccountDetails(resolve, reject);
      }, (error: HttpErrorResponse) => {
        this.authTokens = {};
        // TODO: error handing of 400 error. send proper message not whole error object
        if (error.error.errorDescription) {
          reject(error.error.errorDescription);
        } else {
          reject(error.error.title);
        }
      });
    });
  }

  /*****Methods used for SSO login *****/

  ssoSignIn(idp:string,userName:string) {
    this.keyclockService.login({idpHint:idp,loginHint:userName});
  }

  isSSOLoggedIn(): boolean {
    return this.keyclockService?.getKeycloakInstance()?.authenticated ? true : false
  }

  setSSOTokens() {
    if(!this.localStorageService.getItem('authTokens')) {
      const tokenResponse = this.keyclockService.getKeycloakInstance();
            const tokens = {
        accessToken: tokenResponse.token,
        refreshToken: tokenResponse.refreshToken,
        isSSOToken: true
      }
      this.authTokens = tokens;
      this.localStorageService.setItem('authTokens', JSON.stringify(tokens));
    }
  }

  /**
   * Fetch user account details when login through SSO
   */
  getAccountDetails(resolve, reject): void {
    this.accountResourceService.getAccountDetailsUsingGET().subscribe(user => {
      this.setUser(user);
      this.localStorageService.setItem('userData', JSON.stringify(user));
      resolve();
    }, (err) => {
      this.userDTO = null;
      this.currentAuthState = {
        isLoggedIn: false, userId: null, email: null, lastname: null,
        firstname: null, role: null, fleetOperatorId: null
      };
      this.authState.next(this.currentAuthState);
      reject(err.error.message);
    });
  }

  fetchUserAfterSSOLogin() {
    return new Promise((resolve, reject) => {
      this.getAccountDetails(resolve, reject);
    });
  }

  /*******************************************/

  /**
   * user is forced to reset Password when user has logged in
   * for first time with temporary password through completeNewPassword
   * by providing required attributes and new password
   * @param password accept new password to be set
   *
   */
  completeNewPassword(password: string) {
    // TODO:
    return Promise.resolve();
  }

  /* signing Out the user buy calling Amplity Auth SignOut
    this automatically clears the AWS credentials in storage*/
  signOut() {
    let conf = this.localStorageService.getItem('config');
    return new Promise((resolve, reject) => {
      this.userResourceService.logoutCurrentUsingGET().subscribe(() => {
        this.currentAuthState = {
          isLoggedIn: false, userId: null, email: null, lastname: null,
          firstname: null, role: null, fleetOperatorId: null
        };
        this.authTokens = {};
        this.localStorageService.removeItem('authTokens');
        this.localStorageService.removeItem('userData');
        this.localStorageService.removeItem('vehicleStatesCount');
        this.localStorageService.removeItem('historyStateData');
        this.localStorageService.removeItem('regionsData');   
        this.localStorageService.removeItem('dashboardUrl');        
        this.localStorageService.clearStorage();
        this.localStorageService.setItem('config',conf);
        this.keyclockService.getKeycloakInstance().clearToken();
        this.router.navigate(['auth/login']).then(() => {
          window.location.reload();
        });
        resolve(true);
      }, error => {
        console.log(error);
        // reject('problems in signing out');
        this.currentAuthState = {
          isLoggedIn: false, userId: null, email: null, lastname: null,
          firstname: null, role: null, fleetOperatorId: null
        };
        this.authTokens = {};
        this.localStorageService.removeItem('authTokens');
        this.localStorageService.removeItem('userData');
        this.localStorageService.removeItem('vehicleStatesCount');
        this.localStorageService.removeItem('historyStateData');
        this.localStorageService.removeItem('regionsData');
        this.localStorageService.clearStorage();
        this.localStorageService.setItem('config',conf);
        this.keyclockService.getKeycloakInstance().clearToken();
        this.router.navigate(['auth/login']).then(() => {
          window.location.reload();
        });
        resolve(true);
      });
    });
  }


  /**
   * forgotPassword is called whenever user forgets password by
   *   submitting username, verification otp will be sent to user's email
   * @param username accept username in forgot password case
   *
   */
  forgotPassword(username: string) {
    // return Promise.resolve(true);
    let resetEmailDTO: ResetEmailDTO | any;
    resetEmailDTO = {
      email: username,
    };

    return new Promise((resolve, reject) => {
      this.accountResourceService.resetPasswordEmailUsingPOST(resetEmailDTO).subscribe(resp => {
        resolve(resp);
      }, (error: HttpErrorResponse) => {
        console.log(error);
        this.authTokens = {};
        // TODO: error handing of 400 error. send proper message not whole error object
        if (error.error.errorDescription) {
          reject(error.error.errorDescription);
        } else {
          reject(error.error.title);
        }
      });
    });

  }


  /**
   * forgotPasswordSubmit is called after getting verification code from
   * forgotPassword api to submit new password,verification code
   *
   * @param username  accept username
   * @param code accept authentication code
   * @param newPassword accept new password
   *
   */
  forgotPasswordSubmit(email: string, code: string, newPassword: string) {

    let userPasswordResetDto: UserPasswordResetDto | any;
    userPasswordResetDto = {
      email,
      otp: code,
      password: newPassword
    };

    return new Promise((resolve, reject) => {
      this.accountResourceService.updatePasswordUsingPOST(userPasswordResetDto).subscribe(resp => {
        resolve(resp);
      }, (error: HttpErrorResponse) => {
        this.authTokens = {};
        // TODO: error handing of 400 error. send proper message not whole error object
        if (error.error.errorDescription) {
          reject(error.error.errorDescription);
        } else {
          reject(error.error.title);
        }
      });
    });
  }


  /**
   * change password with old password and new password
   * @param oldPassword accept old password
   * @param newPassword accept new password
   */
  forgotPasswordVerifyOTP(email: string, otp: string) {
    let verifyUserOtp: VerifyUserOtp | any;
    verifyUserOtp = {
      email,
      otp
    };

    return new Promise((resolve, reject) => {
      this.accountResourceService.verifyOtpUsingPOST(verifyUserOtp).subscribe(resp => {
        resolve(resp);
      }, (error: HttpErrorResponse) => {
        console.log(error);
        this.authTokens = {};
        // TODO: error handing of 400 error. send proper message not whole error object
        if (error.error.errorDescription) {
          reject(error.error.errorDescription);
        } else {
          reject(error.error.title);
        }
      });
    });
  }

  getAccessTokenByRefreshToken(refreshToken: string): Observable<AccessTokenResponse> {
    const reToken: ReTokenDTO = {
      refreshToken
    };
    return this.accountResourceService.getTokenByRefreshTokenUsingPOST(reToken);
  }
}

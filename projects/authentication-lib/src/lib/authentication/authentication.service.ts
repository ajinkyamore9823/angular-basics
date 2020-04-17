import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';
import { AccountResourceService, UserDTO, AccessTokenResponse, LoginUserDTO, UserResourceService } from 'api-lib';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorHandlingService } from 'common-lib/public-api';

/**
 * Auth state
 */
export interface AuthState {
  isLoggedIn: boolean;
  userId: string | null;
  email: string;
  lastname: string | null;
  firstname: string | null;
  role: string;
  fleetOperatorId: string | null;
}

@Injectable({
  providedIn: 'root'
})

/* Authentication-Service used for storing AuthState
and contains methods required for authentication with aws-cognito.
AWS-Amplify library is used


*/
export class AuthenticationService {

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
    fleetOperatorId: null
  };

  // Auth State Observable
  authState = new BehaviorSubject<AuthState>(
    this.currentAuthState
  );

  userDTO: UserDTO = null;
  authTokens: AccessTokenResponse = {};
  resetPasswordRequired = false;

  constructor(public router: Router, private accountResourceService: AccountResourceService,
              private userResourceService: UserResourceService) {
    // TODO:
    // // Using Hub channel 'auth' to get notified on auth related changes
    // Hub.listen('auth', (data) => (this.onAuthHub(data)));
    // this.getUser();  // getting User on creation of this service
  }


  // onAuthHub(capsule: any) {
  //   const { channel, payload } = capsule;
  //   if (channel === 'auth' && payload.event === 'signIn') {
  //     this.getUser(); // getting Cognito User object on 'signIn' event
  //   }
  // }

  /**
   * setting user and updating AuthState Observable
   * @param user set use details in observable.
   */
  setUser(user: UserDTO): void {
    // TODO:
    if (!user) {
      return;
    }
    const userId = user.id;
    const email = user.email;
    const role = user.authorities[0];  // ask about muliple roles or single role
    const fleetOperatorId = null;
    const lastname = user.lastName;
    const firstname = user.firstName;
    this.userDTO = user;
    this.currentAuthState = { isLoggedIn: true, userId, email, lastname, firstname, role, fleetOperatorId };
    this.authState.next(this.currentAuthState);

    // if (!user) {
    //   return;
    // }
    // const userId = user.username;
    // let email = null;
    // const cognitoGroups = user.signInUserSession.idToken.payload['cognito:groups'];
    // const role = cognitoGroups ? cognitoGroups[0] : null;
    // let fleetOperatorId = null;
    // let lastname = '';
    // let firstname = '';
    // if (user.challengeParam) {
    //   lastname = user.challengeParam.userAttributes.family_name;
    //   firstname = user.challengeParam.userAttributes.name;
    // } else {
    //   lastname = user.attributes.family_name;
    //   firstname = user.attributes.name;
    //   email = user.attributes.email;
    //   if (user.attributes['custom:fleet_operator_id']) {
    //     fleetOperatorId = user.attributes['custom:fleet_operator_id'];
    //   }
    // }
    // this.user = user;
    // this.currentAuthState = { isLoggedIn: true, userId, email, lastname, firstname, role, fleetOperatorId };
    // this.authState.next(this.currentAuthState);
  }

  /**
   * getting Current Authenticated User from Amplify Auth Library
   */
  getUser(): void {
    // TODO: 
    // Auth.currentAuthenticatedUser().then(
    //   (user) => this.setUser(user),
    //   () => {
    //     this.user = null;
    //     this.currentAuthState = {isLoggedIn: false, userId: null, email: null, lastname: null,
    //                               firstname: null, role: null, fleetOperatorId: null};
    //     this.authState.next(this.currentAuthState);

    //   }
    // );
    this.accountResourceService.getAccountUsingGET().subscribe(user => {
      this.setUser(this.userDTO);
    }, () => {
      this.userDTO = null;
      this.currentAuthState = {
        isLoggedIn: false, userId: null, email: null, lastname: null,
        firstname: null, role: null, fleetOperatorId: null
      };
      this.authState.next(this.currentAuthState);
    });
  }

  /**
   * Sign in using username and password
   * @param username username used for signing in
   * @param password password used forsigning in
   *
   */
  signIn(username: string, password: string, refreshToken?: string): Promise<void> {
    // TODO:
    const loginUserDTO: LoginUserDTO = {
      login: username,
      password,
      refreshToken: null
    }
    return new Promise((resolve, reject) => {
      this.accountResourceService.userLoginUsingPOST(loginUserDTO).subscribe(tokens => {
        this.authTokens = tokens;
        this.getUser();
        //this.router.navigate(['screens']);
        resolve();
      }, (error: HttpErrorResponse) => {
        console.log(error);
        this.authTokens = {};
        // TODO: error handing of 400 error. send proper message not whole error object
        reject(error.error.message);
      });
    });

    // return new Promise((resolve, reject) => {
    //   Auth.signIn(username, password)
    //     .then(user => {
    //       this.user = user;
    //       if (user.challengeName === 'NEW_PASSWORD_REQUIRED') {
    //         // forcing user to reset password when logged in for first time
    //         this.resetPasswordRequired = true;
    //         this.router.navigate(['auth/reset-password']);
    //     } else {
    //       this.router.navigate(['screens']);
    //     }
    //       resolve();
    //     })
    //     .catch((err) => {
    //       let errMessage = err.message;
    //       console.log(err);
    //       if (err.code === 'UserNotConfirmedException') {
    //         // The error happens if the user didn't finish the confirmation step when signing up
    //         // In this case you need to resend the code and confirm the user
    //         // About how to resend the code and confirm the user, please check the signUp part
    //       } else if (err.code === 'PasswordResetRequiredException') {
    //         // The error happens when the password is reset in the Cognito console
    //         // In this case you need to call forgotPassword to reset the password
    //         // Please check the Forgot Password part.
    //       } else if (err.code === 'NotAuthorizedException') {
    //         // The error happens when the incorrect password is provided
    //         // The error happens when user has never logged in and tries to reset the password.
    //         if (err.message === 'Incorrect username or password.') {
    //           errMessage = 'Invalid user credentials';
    //         } else if (err.message === 'User is disabled') {
    //           errMessage = err.message;
    //         }
    //       } else if (err.code === 'UserNotFoundException') {
    //         // The error occurs when the supplied username/email does not exist in the Cognito user pool
    //         errMessage = 'Invalid user credentials';
    //       } else {
    //         console.log(err);
    //       }
    //       reject(errMessage);
    //     });
    // });
    return Promise.resolve();
  }


  /**
   * user is forced to reset Password when user has logged in
   * for first time with temporary password through completeNewPassword
   * by providing required attributes and new password
   * @param password accept new password to be set
   *
   */
  completeNewPassword(password: string) {
    // TODO: This promise resolve when reset password is succefull and in it singout is successfull
    // return new Promise((resolve, reject) => {
    //   Auth.completeNewPassword(
    //     this.user,              // the Cognito User Object
    //     password,       // the new password
    //     {               // required attributes if any
    //       name: this.user.challengeParam.userAttributes.name,
    //       family_name: this.user.challengeParam.userAttributes.family_name
    //     }
    //   ).then(() => {
    //     this.setUser(this.user);
    //     resolve();
    //   }).catch((err) => {
    //     console.log(err);
    //     reject();
    //   });
    // });
    return Promise.resolve();
  }

  /* signing Out the user buy calling Amplity Auth SignOut
    this automatically clears the AWS credentials in storage*/
  signOut() {
    // TODO
    return new Promise((resolve, reject) => {
      this.userResourceService.logoutCurrentUsingGET().subscribe(() => {
        //this.router.navigate(['auth/login']);
        this.currentAuthState = {
          isLoggedIn: false, userId: null, email: null, lastname: null,
          firstname: null, role: null, fleetOperatorId: null
        };
        this.authTokens = {};
        resolve();
      }, error => {
        console.log(error);
        reject('problems in signing out');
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
    // TODO:
    // return new Promise((resolve, reject) => {
    //   Auth.forgotPassword(username)
    //     .then(data => resolve(data))
    //     .catch(err => {
    //       console.log(err);
    //       reject(err.message);
    //     });
    // });
    return Promise.resolve();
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
  forgotPasswordSubmit(username: string, code: string, newPassword: string) {
    // TODO:
    // return new Promise((resolve, reject) => {
    //   Auth.forgotPasswordSubmit(username, code, newPassword)
    //     .then(() => resolve())
    //     .catch(err => {
    //       console.log(err);
    //       reject(err.message);
    //     });
    // });
    return Promise.resolve();
  }


  /**
   * change password with old password and new password
   * @param oldPassword accept old password
   * @param newPassword accept new password
   */
  changePassword(oldPassword: string, newPassword: string) {
    // TODO:
    // return new Promise((resolve, reject) => {
    //   if (this.user) {
    //     Auth.changePassword(this.user, oldPassword, newPassword)
    //       .then(() => resolve())
    //       .catch(err => {
    //         console.log(err);
    //         reject(err.message);
    //       });
    //   } else {
    //     reject();
    //   }
    // });
    return Promise.resolve();
  }

  getAccessTokenByRefreshToken(refreshToken: string): Observable<AccessTokenResponse> {
    const loginUserDTO: LoginUserDTO = {
      login: null,
      password: null,
      refreshToken
    };
    return this.accountResourceService.getTokenByRefreshTokenUsingPOST(loginUserDTO);
  }
}

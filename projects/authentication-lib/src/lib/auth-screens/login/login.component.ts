import { LocalStorageService, ErrorHandlingService, CryptoServiceService, LoggingService, IntercomService } from 'common-lib';
import { Component, OnInit } from '@angular/core';
import { UntypedFormGroup , Validators, UntypedFormControl } from '@angular/forms';
import { AuthenticationService } from '../../authentication/authentication.service';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { MatDialog } from '@angular/material/dialog';
import { LoginCheckPopupComponent } from '../../auth-screens/login-check-popup/login-check-popup.component';
import { AccountResourceService } from 'api-lib';
import { take } from 'rxjs/operators';
import { TranslateService } from '@ngx-translate/core';
import { LANGUAGE_CODE } from 'common-lib';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm: UntypedFormGroup;
  isLoading = false;
  hide = true;
  message: string = '';
  msgType: string = null;
  theme: any;

  constructor(
    private authService: AuthenticationService,
    public router: Router,  
    private dialog: MatDialog,
    public localStorageService: LocalStorageService,
    public errorHandlingService: ErrorHandlingService,
    private cryptoService: CryptoServiceService,
    private spinnerService: NgxSpinnerService,
    private loggingService: LoggingService,
    private accountResourceService: AccountResourceService,
    private translateService:TranslateService,
    private intercomService:IntercomService
  ) {
    this.translateService.use('en');
    this.theme = cryptoService.decryptData(localStorage.getItem('config')).theme;
    this.initForm();
  }

  ngOnInit() {
    // Create user and redirect to dashboard for SSO login
    if(this.authService.isSSOLoggedIn()) {
      if(this.authService.authTokens.accessToken) {
        this.isLoading = true;
        this.spinnerService.show();
        this.authService.fetchUserAfterSSOLogin()
        .then(() => {
          this.spinnerService.hide();
          this.message = null;
          this.msgType = null;
          this.isLoading = false;
          this.getAccountDetailsAndRedirectToDashboard();
        }).catch(err => {
          this.spinnerService.hide();
          this.isLoading = false;
          this.message = err;
          this.msgType = 'error';
        });
      }
    } else {
      this.authService.getAllTenant();
      if (history.state.errorMessage === 'Session Expired') {
        this.msgType = 'error';
        this.message = 'Session expired. Please sign in again.';
      }
  
      if (history.state.errorMessage === 'Password reset') {
        this.msgType = 'success';
        this.message = 'Password reset successful!';
      }
    }
  }

  eraseErrorMsg() {
    this.msgType = '';
    this.message = '';
  }

  initForm() {
    this.loginForm = new UntypedFormGroup({
      username: new UntypedFormControl(null, [Validators.required, Validators.maxLength(50)]),
      password: new UntypedFormControl(null, [Validators.required, Validators.maxLength(18)])
    });
  }

  get formControls() {
    return this.loginForm.controls;
  }

  // Method for SSO login
  ssologin() {
    // popup -> get domain 
    // on signin -> keycloak.login
    this.checkLogin();
    this.isLoading = true;
  }

  checkLogin() {
    const dialogRef = this.dialog.open(LoginCheckPopupComponent, {
      data: {
        title: 'Id Required',
        description: `Enter your Email Id`,
        submitClicked: false
      }
    })
    dialogRef.afterClosed().subscribe(result => {
      if (result && result.submitClicked) {
        this.authService.ssoSignIn(result.idp,result.userName);
        return;
      }

      this.isLoading = false;
    });
  }

  /*
    // jscpd:ignore-start
  */
  login() { // calling login on Form Submit Button
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    this.isLoading = true;
    this.spinnerService.show();
    this.authService.signIn(this.formControls.username.value.replace(/ /g, ''),
        this.formControls.password.value)
      .then(() => {
        this.accountResourceService.getPreferredLanguageUsingGET().subscribe(res => {
          let userResponseLanguage = LANGUAGE_CODE.find(ele => ele.code === (res.preferredLang || 'en')	);
          this.intercomService.setPersist('selectedUserLanguage', userResponseLanguage);
          this.spinnerService.hide();
          this.message = null;
          this.msgType = null;
          this.isLoading = false;
          this.getAccountDetailsAndRedirectToDashboard();  
        });
       
      }).catch(err => {
        this.spinnerService.hide();
        //Error log added
        this.loggingService.logException(err);
        this.isLoading = false;
        this.message = err;
        this.msgType = 'error';
      });
  }
  /*
    // jscpd:ignore-end
  */

  getAccountDetailsAndRedirectToDashboard() {
    // call account detail api and find dashboard url and redirect user to perticular dashboard screen 
    this.accountResourceService.getAccountDetailsUsingGET().pipe(take(1)).subscribe(item => {
      const menuGroups:any = item?.menuGroups || [];
      let pathUrl = '';
      let menuItem = menuGroups.filter(menu => menu.menuDisplayNameKey === 'K_MENU_DASHBOARD')[0];
      pathUrl = menuItem.menuItems[0].pathUrl;
      this.localStorageService.setItem('dashboardUrl',pathUrl);
      this.router.navigate([pathUrl]);
    });
  }

  forgotPassword() { // navigating to forgot-password page
    this.router.navigate(['auth/forgot-password']);
  }
}

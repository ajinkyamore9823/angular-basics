import { Component, OnDestroy, ViewChild } from '@angular/core';
import { FormGroup, Validators, FormControl } from '@angular/forms';
import { AuthenticationService } from '../../authentication/authentication.service';
import { Router } from '@angular/router';
import { PasswordMatchValidator, ConfirmValidPasswordMatcher } from '../passwordMatch.validator';
import { Location } from '@angular/common';
import { CustomErrorStateMatcher, emailValidator, ErrorHandlingService } from 'common-lib';
import { Config } from 'ng-otp-input/lib/models/config';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})

/* ForgotPasswordComponent for resetting the password by verifying username */
export class ForgotPasswordComponent implements OnDestroy {

  usernameSubmitForm: FormGroup;
  forgotPasswordForm: FormGroup;
  passwordFormGroup: FormGroup;
  isUsernameSubmitted = false;
  isOTPRequested = false;
  isOTPVerified = false;
  isLoading = false;
  errMessage = '';
  email = null;
  hide1 = true;
  hide2 = true;
  matcher = new CustomErrorStateMatcher();
  confirmValidPasswordMatcher = new ConfirmValidPasswordMatcher();
  locationSubscription;
  verifyOtpErrorMsg = "";
  updatePasswordErrorMsg = "";
  verifyEmailErrorMsg = "";

  otp: string;
  // showOtpComponent = true;
  @ViewChild('ngOtpInput', { static: false}) ngOtpInput: any;

  config: Config ={
    allowNumbersOnly: true,
    length: 6,
    isPasswordInput: false,
    disableAutoFocus: false,
    inputStyles: {
      'width': '50px',
      'height': '50px',
      'border-radius': '8px',
      'color': '#FFFFFF',
      'font-family' :'work sans',
      'font-size': '14px',
      'letter-spacing': '0',
      'line-height': '16px'
    }
  }

  constructor(private authService: AuthenticationService, public router: Router, location: Location,
    public errorHandlingService: ErrorHandlingService) {
    this.initForm();
    // TODO: donot understand, do we need this
    this.locationSubscription = location.subscribe(() => {
      if (this.isUsernameSubmitted) {
        history.go(1);
      }
    });
  }

  ngOnDestroy() {
    this.locationSubscription.unsubscribe();
  }

  initForm() {
    this.passwordFormGroup = new FormGroup({
      password: new FormControl(null, [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(18),
        Validators.pattern('(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&])[A-Za-z\d$@$!%*?&].{0,99}')
      ]),
      confirmPassword: new FormControl(null, [Validators.required/*,
      Validators.pattern('(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&])[A-Za-z\d$@$!%*?&].{0,99}')*/])
    }, {
      validators: [PasswordMatchValidator.validate.bind(this)]
    });
    this.usernameSubmitForm = new FormGroup({
      username: new FormControl(null, [Validators.required, Validators.maxLength(128), Validators.email,
        emailValidator]),
    });
    this.forgotPasswordForm = new FormGroup({
      otp: new FormControl(null, [Validators.required, Validators.minLength(6)]),
      passwordFormGroup: this.passwordFormGroup
    });
  }

  get formControls() { return this.forgotPasswordForm.controls; }

  get usernameSubmitFormControls() { return this.usernameSubmitForm.controls; }

  get passwordFormControls() { return (this.forgotPasswordForm.controls.passwordFormGroup as FormGroup).controls; }

  eraseErrorMsg() {    
    this.verifyEmailErrorMsg = "";
    this.verifyOtpErrorMsg = "";
    this.updatePasswordErrorMsg = "";
    this.errMessage = '';
  }

  forgotPassword() { // forgot password called after submitting username

    if (this.usernameSubmitForm.invalid) {
      this.usernameSubmitForm.markAllAsTouched();
      return;
    }
    this.isLoading = true;
    this.isUsernameSubmitted = false;
    this.isOTPRequested = true;
    this.email = this.usernameSubmitFormControls.username.value;
    this.authService.forgotPassword(this.usernameSubmitFormControls.username.value.replace(/ /g, ''))
      .then((response: any) => {
        if (response.CodeDeliveryDetails && response.CodeDeliveryDetails.Destination) {
          this.email = response.CodeDeliveryDetails.Destination;
        }
        this.isUsernameSubmitted = true;
        this.isLoading = false;
        this.errMessage = '';
        this.verifyEmailErrorMsg = "";
        this.forgotPasswordForm.markAsUntouched();
      }).catch((err) => {
        this.isLoading = false;
        this.forgotPasswordForm.markAsUntouched();

        if (err === 'Attempt limit exceeded, please try after some time.') {
          this.errMessage = err;
        } else if (err === 'Cannot reset password for the user as there is no registered/verified email') {
          this.errMessage = err;
        } else {          
          this.errMessage = 'Invalid Email Address';
          this.verifyEmailErrorMsg =  err;
        }

      });
      
  }

  forgotPasswordSubmitFinal() { // forgotPasswordSubmit called after submitting forgot password form
    if (this.passwordFormGroup.invalid) {
      return;
    }
    this.isLoading = true;
    this.authService.forgotPasswordSubmit(this.email, this.otp,
      this.passwordFormControls.password.value)
      .then(() => {
        this.isOTPRequested = false;
        this.isOTPVerified = true;
        this.isUsernameSubmitted = true;    
        this.errMessage = '';
        this.updatePasswordErrorMsg = "";
        this.router.navigate(['auth/login']).then(() => {
          window.location.reload();
        });
        this.isLoading = false;
      }).catch((errMessage) => {
        this.isLoading = false;
        if (errMessage === 'Invalid verification code provided, please try again.') {
          this.errMessage = errMessage;
        } else {
          this.updatePasswordErrorMsg = errMessage;
          this.errMessage = 'Failed! Could not reset Password.';          
        }
      });
  }

  forgotPasswordVerifyOTP() {
    this.isLoading = true;
    if (!this.otp || this.otp.length != 6) {
      this.isLoading = false;
      this.verifyOtpErrorMsg = "Please Enter Valid OTP";
      return false;
    }
    this.authService.forgotPasswordVerifyOTP(this.email, this.otp)
      .then((resp) => {
        this.errMessage = '';
        this.verifyOtpErrorMsg = "";
        this.isLoading = false;
        this.isOTPRequested = false;
        this.isOTPVerified = true;
        this.isUsernameSubmitted = true;
      }).catch((errMessage) => {
        this.isLoading = false;
        this.isOTPRequested = true;
        this.isOTPVerified = false;
        this.isUsernameSubmitted = true;
        if (errMessage === 'Invalid verification code provided, please try again.') {
          this.errMessage = errMessage;          
        } else {
          this.verifyOtpErrorMsg = errMessage;
          this.errMessage = 'Failed! Could not reset Password.';
        }
      });
  }

  backToForgotPassword() {
    this.initForm();
    this.eraseErrorMsg();
    this.isUsernameSubmitted = false;
  }

  btnBackClick() {
    this.router.navigate(['auth/login']).then(() => {
      window.location.reload();
    });
  }

  onOtpChange(otp: any) {
    this.otp = otp;
    this.verifyOtpErrorMsg = "";
  }

}

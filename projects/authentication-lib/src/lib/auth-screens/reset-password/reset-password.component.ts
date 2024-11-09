import { Component } from '@angular/core';
import { UntypedFormGroup, Validators, UntypedFormControl } from '@angular/forms';
import { AuthenticationService } from '../../authentication/authentication.service';
import { PasswordMatchValidator, ConfirmValidPasswordMatcher } from '../passwordMatch.validator';
import { Router } from '@angular/router';
import { CustomErrorStateMatcher, ErrorHandlingService } from 'common-lib';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss']
})
export class ResetPasswordComponent {

  resetPasswordForm: UntypedFormGroup;
  passwordFormGroup: UntypedFormGroup;
  isLoading = false;
  hide1 = true;
  hide2 = true;
  errMessage = '';
  matcher = new CustomErrorStateMatcher();
  confirmValidPasswordMatcher = new ConfirmValidPasswordMatcher();
  email = null;

  constructor(private authService: AuthenticationService, private router: Router,
              public errorHandlingService: ErrorHandlingService) {
    this.initForm();
    // TODO: below code is to check that no one can access the comp other than
    // first login but in are case we will be redirecting this screen from top menu

    // if (!this.authService.resetPasswordRequired) {
    //   this.router.navigate(['screens']);
    // }
    this.authService.authState.subscribe((currentAuthState) => {
      this.email = currentAuthState.email;
    }, (error) => {
      console.log(error);
      this.email = '';
    });
  }

  initForm() {
    this.passwordFormGroup = new UntypedFormGroup({
      password: new UntypedFormControl(null, [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(10),
        Validators.pattern('(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&])[A-Za-z\d$@$!%*?&].{0,99}')
      ]),
      confirmPassword: new UntypedFormControl(null, [Validators.required/*,
      Validators.pattern('(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&])[A-Za-z\d$@$!%*?&].{0,99}')*/]),
    }, {
      validators: [PasswordMatchValidator.validate.bind(this)]
    });
    this.resetPasswordForm = new UntypedFormGroup({
      passwordFormGroup: this.passwordFormGroup
    });
  }

  get formControls() { return this.resetPasswordForm.controls; }

  get passwordFormControls() { return (this.resetPasswordForm.controls.passwordFormGroup as UntypedFormGroup).controls; }

  confirmLogin() { // calling after submitting reset Password Form
    if (this.resetPasswordForm.invalid) {
      this.resetPasswordForm.markAllAsTouched();
      return;
    }
    this.isLoading = true;
    // TODO:
    this.authService.completeNewPassword(this.passwordFormControls.password.value)
                            .then(() => {
                              this.errMessage = '';
                              this.authService.resetPasswordRequired = false;
                              this.router.navigate(['auth/login'], { state: { errorMessage: 'Password reset'}});
                              this.isLoading = false;
                            }).catch((err) => {
                              this.isLoading = false;
                              this.errMessage = 'Failed! Could not reset Password';
                            });

  }

}

import { Component } from '@angular/core';
import { FormGroup, Validators, FormControl } from '@angular/forms';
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

  resetPasswordForm: FormGroup;
  passwordFormGroup: FormGroup;
  isLoading = false;
  hide1 = true;
  hide2 = true;
  errMessage = '';
  matcher = new CustomErrorStateMatcher();
  confirmValidPasswordMatcher = new ConfirmValidPasswordMatcher();

  constructor(private authService: AuthenticationService, private router: Router,
              public errorHandlingService: ErrorHandlingService) {
    this.initForm();
    if (!this.authService.resetPasswordRequired) {
      this.router.navigate(['screens']);
    }
  }

  initForm() {
    this.passwordFormGroup = new FormGroup({
      password: new FormControl(null, [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(99),
        Validators.pattern('(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&])[A-Za-z\d$@$!%*?&].{0,99}')
      ]),
      confirmPassword: new FormControl(null, [Validators.required/*,
      Validators.pattern('(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&])[A-Za-z\d$@$!%*?&].{0,99}')*/]),
    }, {
      validators: [PasswordMatchValidator.validate.bind(this)]
    });
    this.resetPasswordForm = new FormGroup({
      passwordFormGroup: this.passwordFormGroup
    });
  }

  get formControls() { return this.resetPasswordForm.controls; }

  get passwordFormControls() { return (this.resetPasswordForm.controls.passwordFormGroup as FormGroup).controls; }

  confirmLogin() { // calling after submitting reset Password Form
    if (this.resetPasswordForm.invalid) {
      return;
    }
    this.isLoading = true;
    this.authService.completeNewPassword(this.passwordFormControls.password.value)
                            .then(() => {
                              this.errMessage = '';
                              this.authService.resetPasswordRequired = false;
                              this.router.navigate(['screens']);
                              this.isLoading = false;
                            }).catch((err) => {
                              this.isLoading = false;
                              this.errMessage = 'Failed! Could not reset Password';
                            });

  }

}

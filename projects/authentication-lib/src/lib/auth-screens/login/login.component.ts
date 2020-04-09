import { LocalStorageService, ErrorHandlingService } from 'common-lib';
import { Component, OnInit } from '@angular/core';
import { FormGroup , Validators, FormControl } from '@angular/forms';
import { AuthenticationService } from '../../authentication/authentication.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  loginForm: FormGroup;
  isLoading = false;
  hide = true;
  errorMessage = '';

  constructor(private authService: AuthenticationService , public router: Router, public localStorageService: LocalStorageService,
              public errorHandlingService: ErrorHandlingService) {
    this.initForm();
  }

  ngOnInit() {
    if (history.state.errorMessage === 'Session Expired') {
      this.errorMessage = 'Session expired. Please sign in again.';
    }
  }

  initForm() {
    this.loginForm  =  new FormGroup({
      username: new FormControl(null, [Validators.required, Validators.maxLength(128)]),
      password: new FormControl(null, [Validators.required, Validators.maxLength(99)])
    });
  }

  get formControls() { return this.loginForm.controls; }

  login() { // calling login on Form Submit Button
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    this.isLoading = true;
    this.authService.signIn(this.formControls.username.value.replace(/ /g, ''),
                            this.formControls.password.value)
                        .then(() => {
                          this.errorMessage = '';
                          this.isLoading = false;
                        }).catch(err => {
                          this.isLoading = false;
                          this.errorMessage = err;
                        });
  }

  forgotPassword() { // navigating to forgot-password page
    this.router.navigate(['auth/forgot-password']);
  }
}

import { NgModule } from '@angular/core';
import { AuthScreensModule } from './auth-screens/auth-screens.module';
import { NgOtpInputModule } from 'ng-otp-input';
import { NgxSpinnerModule } from "ngx-spinner";

@NgModule({
  declarations: [],
  providers: [],
  imports: [
    AuthScreensModule,
    NgOtpInputModule,
    NgxSpinnerModule
  ],
  exports: []
})


/*
This is a common module exported from this library which contains
components and services for screens of login, forgot-password and reset-password.
*/
export class AuthenticationLibModule { }

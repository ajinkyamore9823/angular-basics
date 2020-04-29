import { NgModule } from '@angular/core';
import { AuthScreensModule } from './auth-screens/auth-screens.module';

@NgModule({
  declarations: [],
  providers: [
  ],
  imports: [
    AuthScreensModule
  ],
  exports: []
})


/*
This is a common module exported from this library which contains
components and services for screens of login, forgot-password and reset-password.
*/
export class AuthenticationLibModule { }

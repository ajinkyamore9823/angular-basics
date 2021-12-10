import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthScreensRoutingModule } from './auth-screens-routing.module';
import { LoginComponent } from './login/login.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { AuthScreensLayoutComponent } from './auth-screens-layout/auth-screens-layout.component';
import { CommonLibModule } from 'common-lib';
import { NgOtpInputModule } from 'ng-otp-input';

@NgModule({
  declarations: [LoginComponent, ResetPasswordComponent, ForgotPasswordComponent, AuthScreensLayoutComponent],
  imports: [
    CommonModule,
    AuthScreensRoutingModule,
    ReactiveFormsModule,
    CommonLibModule,
    BrowserAnimationsModule,
    SharedMaterialLibModule,
    TooltipModule.forRoot(),
    NgOtpInputModule
  ],
  // entryComponents: [CustomToolTipComponent]
})
export class AuthScreensModule { }

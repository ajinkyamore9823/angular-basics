import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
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
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}
 /*
    // jscpd:ignore-start
  */
@NgModule({
  declarations: [LoginComponent, ResetPasswordComponent, ForgotPasswordComponent, AuthScreensLayoutComponent],
  imports: [
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    CommonLibModule,
    CommonModule,
    AuthScreensRoutingModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    SharedMaterialLibModule,
    TooltipModule.forRoot(),
    NgOtpInputModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
  // entryComponents: [CustomToolTipComponent]
})
export class AuthScreensModule { }
/*
    // jscpd:ignore-end
  */

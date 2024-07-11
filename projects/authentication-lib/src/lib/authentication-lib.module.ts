import { NgModule } from '@angular/core';
import { AuthScreensModule } from './auth-screens/auth-screens.module';
import { NgOtpInputModule } from 'ng-otp-input';
import { NgxSpinnerModule } from "ngx-spinner";
import { FormsModule } from '@angular/forms';
import { LoginCheckPopupComponent } from './auth-screens/login-check-popup/login-check-popup.component';
import { LoginSsoServiceService } from './authentication/login-sso-service.service';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

@NgModule({
  declarations: [LoginCheckPopupComponent],
  providers: [], // check if required
  imports: [
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    AuthScreensModule,
    NgOtpInputModule,
    NgxSpinnerModule,
    FormsModule,
  ],
  exports: []
})


/*
This is a common module exported from this library which contains
components and services for screens of login, forgot-password and reset-password.
*/
export class AuthenticationLibModule { }

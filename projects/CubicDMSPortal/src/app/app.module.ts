import { Configuration, ConfigurationParameters, BASE_PATH } from 'api-lib';
import { BrowserModule } from '@angular/platform-browser';
import { NgModule, APP_INITIALIZER } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { HttpClient, HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { LocationStrategy, HashLocationStrategy } from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LayoutModule } from './layout/layout.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { AuthScreensModule } from 'authentication-lib';
import { CommonLibModule, RouterEventsService } from 'common-lib';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApiModule } from 'api-lib';
import { environment } from '../environments/environment';
import { ApplicationInterceptor } from './interceptors/application-interceptor.service';
import { NgxPermissionsModule } from 'ngx-permissions';
import { AccessControlModule } from 'access-control-lib';

import 'hammerjs';

import { AppConfig, InitConfig } from './AppConfig';
import { NgOtpInputModule } from 'ng-otp-input';
import { MatTableModule } from '@angular/material/table';
import { AzureMapsModule } from 'ng-azure-maps';
import * as atlas from 'azure-maps-control';

// export function translatePartialLoader(http: HttpClient) {
//   return new TranslateHttpLoader(http, 'assets/i18n/', `.json`);
// }

/* *****************************************************************************/

import { KeycloakAngularModule, KeycloakService } from 'keycloak-angular';
import { NgxSpinnerModule } from "ngx-spinner";
import { LoginSsoServiceService } from 'authentication-lib';

/* ***************************************************** */

export function apiConfigFactory(): Configuration {
  /*  setting authorization key's value null here as it will be set from interceptor while
   making api calls */
  const params: ConfigurationParameters = {
    apiKeys: {
      Authorization: null
    }
  };
  return new Configuration(params);
}

const initialSsoConfig = {
  issuer: 'https://rsmkeycloakapp.azurewebsites.net/auth/',
  realm: 'cummins_poc',
  clientId: 'cummins-client',
  responseType: 'code',
  scope:'openid profile email',
  requireHttps: false,
  showDebugInformation: true,
  disableAtHashCheck: true   
};

const config = {
  config: {
    url: initialSsoConfig.issuer,
    realm: initialSsoConfig.realm,
    clientId: initialSsoConfig.clientId,
  },
  initOptions: {
    onLoad: "check-sso",
    silentCheckSsoRedirectUri: window.location.origin + "/auth/login",
  },
};
@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CommonLibModule,
    LayoutModule,
    BrowserAnimationsModule,
    SharedMaterialLibModule,
    AuthScreensModule,
    HttpClientModule,
    FlexLayoutModule,
    FormsModule,
    ReactiveFormsModule,
    MatTableModule,
    KeycloakAngularModule,
    NgxSpinnerModule,
    ApiModule.forRoot(apiConfigFactory),    // TODO: proper api initialisation
    // TranslateModule.forRoot({
    //   loader: {
    //     provide: TranslateLoader,
    //     useFactory: translatePartialLoader,
    //     deps: [HttpClient]
    //   }
    // }),
    NgxPermissionsModule.forRoot(),
    AccessControlModule,
    NgOtpInputModule,
    AzureMapsModule.forRoot({
      authOptions: {
        authType: atlas.AuthenticationType.subscriptionKey,
        subscriptionKey: 'c_qbw-6pnKIOqGoFKhRFeZcLXVRa0j9Ka-ocrxeMz2M'
      }
    })
  ],
  providers: [{
    provide: APP_INITIALIZER,
    useFactory: InitConfig,
    deps: [AppConfig],
    multi: true
  }, 

  /* **************************************** */
  LoginSsoServiceService, // check if required
  KeycloakService,
  {
    provide: APP_INITIALIZER,
    useFactory: initializeKeycloak,
    multi: true,
    deps: [KeycloakService, LoginSsoServiceService], // check if login required
  },

  /* **************************************** */
  { provide: LocationStrategy, useClass: HashLocationStrategy },
  { provide: HTTP_INTERCEPTORS, useClass: ApplicationInterceptor, multi: true },
  { provide: BASE_PATH, useValue: environment.baseUrl },  // TODO: proper base path
    RouterEventsService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

function initializeKeycloak(loginsso: LoginSsoServiceService){
  return () => loginsso.init(config);
};
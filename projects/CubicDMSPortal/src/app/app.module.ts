import { Configuration, ConfigurationParameters, BASE_PATH, APP_ENVIRONMENT } from 'api-lib';
import { ConfigurationPoc, ConfigurationParametersPoc, BASE_PATH_POC, APP_ENVIRONMENT_POC } from 'api-lib-poc';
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
import { CommonLibModule, KpitToastComponent, RouterEventsService } from 'common-lib';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApiModule } from 'api-lib';
import { environment } from '../environments/environment';
import { ApplicationInterceptor } from './interceptors/application-interceptor.service';
import { NgxPermissionsModule } from 'ngx-permissions';
import { AccessControlModule } from 'access-control-lib';
import { IntercomService } from 'common-lib';

import 'hammerjs';

import { AppConfig, InitConfig } from './AppConfig';
import { NgOtpInputModule } from 'ng-otp-input';
import { MatTableModule } from '@angular/material/table';
import { AzureMapsModule } from 'ng-azure-maps';
import * as atlas from 'azure-maps-control';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

/* *****************************************************************************/

import { KeycloakAngularModule, KeycloakService } from 'keycloak-angular';
import { NgxSpinnerModule } from "ngx-spinner";
import { LoginSsoServiceService } from 'authentication-lib';
import { config } from 'process';
import { ApiModulePoc } from 'api-lib-poc';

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

export function apiConfigFactoryPoc(): ConfigurationPoc {
  /*  setting authorization key's value null here as it will be set from interceptor while
   making api calls */
  const params: ConfigurationParametersPoc = {
    apiKeys: {
      Authorization: null
    }
  };
  return new ConfigurationPoc(params);
}

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    KpitToastComponent,
    BrowserModule,
    AppRoutingModule,
    CommonLibModule,
    LayoutModule,
    BrowserAnimationsModule,
    SharedMaterialLibModule,
    AuthScreensModule,
    HttpClientModule,
    // FlexLayoutModule,
    FormsModule,
    ReactiveFormsModule,
    MatTableModule,
    KeycloakAngularModule,
    NgxSpinnerModule,
    ApiModulePoc.forRoot(apiConfigFactoryPoc),
    ApiModule.forRoot(apiConfigFactory),    // TODO: proper api initialisation
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    NgxPermissionsModule.forRoot(),
    AccessControlModule,
    NgOtpInputModule,
    AzureMapsModule.forRoot({
      authOptions: {
        authType: atlas.AuthenticationType.subscriptionKey,
        subscriptionKey: '3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA'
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
   // check if require
  {
    provide: APP_INITIALIZER,
    useFactory: initializeKeycloak,
    multi: true,
    deps: [LoginSsoServiceService,KeycloakService,IntercomService], // check if login required
  },

  /* **************************************** */
  { provide: LocationStrategy, useClass: HashLocationStrategy },
  { provide: HTTP_INTERCEPTORS, useClass: ApplicationInterceptor, multi: true },
  { provide: BASE_PATH, useValue: environment.baseUrl },  // TODO: proper base path
  { provide: APP_ENVIRONMENT, useValue: environment },  // TODO: proper base path
  { provide: BASE_PATH_POC, useValue: environment.baseUrl },  // TODO: proper base path
  { provide: APP_ENVIRONMENT_POC, useValue: environment },  // TODO: proper base path

    RouterEventsService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

function initializeKeycloak(loginsso: LoginSsoServiceService, _keycloakInstance: KeycloakService, intercom:IntercomService){
  return async() => {
    const currentConfig = intercom?.getPersist('currentRealm') ? loginsso.getKeycloakConfig(intercom?.getPersist('currentRealm')) : loginsso.currentRealm;
    await loginsso.init(currentConfig);
  };
};
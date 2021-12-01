import { Configuration, ConfigurationParameters, BASE_PATH } from 'api-lib';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SharedMaterialLibModule } from 'shared-material-lib';

import { AuthScreensModule } from 'authentication-lib';
import { CommonLibModule, RouterEventsService } from 'common-lib';

import { ApiModule } from 'api-lib';
import { environment } from '../environments/environment';
import { ApplicationInterceptor } from './interceptors/application-interceptor.service';
import { AccessControlModule } from 'access-control-lib';

import 'hammerjs';
import { AppConfig, InitConfig } from './AppConfig';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPermissionsModule } from 'ngx-permissions';
import { BrowserModule } from '@angular/platform-browser';
import { APP_INITIALIZER, NgModule } from '@angular/core';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { ScreensModule } from './screens/screens.module';

// export function translatePartialLoader(http: HttpClient) {
//   return new TranslateHttpLoader(http, 'assets/i18n/', `.json`);
// }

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


@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,

    SharedMaterialLibModule,
    HttpClientModule,
    CommonLibModule,
    FlexLayoutModule,
    FormsModule,
    ReactiveFormsModule,
    ApiModule.forRoot(apiConfigFactory),
    ScreensModule,
     NgxPermissionsModule.forRoot(),
    AccessControlModule
  ],
  providers: [
    {
      provide: APP_INITIALIZER,
      useFactory: InitConfig,
      deps: [AppConfig],
      multi: true
    },
    { provide: LocationStrategy, useClass: HashLocationStrategy },
    { provide: HTTP_INTERCEPTORS, useClass: ApplicationInterceptor, multi: true },
    { provide: BASE_PATH, useValue: environment.baseUrl },
    RouterEventsService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

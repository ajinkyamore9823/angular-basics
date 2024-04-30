import { NgModule } from '@angular/core';
import { NgxPermissionsModule , NgxPermissionsService} from 'ngx-permissions';import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}


@NgModule({
  declarations: [],
  providers: [
    NgxPermissionsService
  ],
  imports: [ TranslateModule.forRoot({
    loader: {
      provide: TranslateLoader,
      useFactory: HttpLoaderFactory,
      deps: [HttpClient]
    }
  }),
    NgxPermissionsModule.forChild()
  ],
  exports: [
    NgxPermissionsModule
  ]
})
export class AccessControlModule { }

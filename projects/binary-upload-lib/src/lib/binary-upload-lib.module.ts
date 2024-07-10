/*
    // jscpd:ignore-start
 */
import { PackagesScreenComponent } from './components/screens/packages-screen/packages-screen.component';
import { NewPackagesScreenComponent } from './components/screens/new-packages-screen/new-packages-screen.component';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CommonLibModule } from 'common-lib';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatDividerModule} from '@angular/material/divider';
import { BinaryUploadLibComponent } from './binary-upload-lib.component';
import { BinaryUploadRoutingModule } from './binary-upload-routing.module';
import { MatListModule } from '@angular/material/list';
import { SuccessPopupComponent } from './components/success-popup/success-popup/success-popup.component';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}
/*
    // jscpd:ignore-end
  */


@NgModule({
  declarations: [
    BinaryUploadLibComponent,
    PackagesScreenComponent,
    NewPackagesScreenComponent,
    SuccessPopupComponent
  ],
  imports: [
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    CommonLibModule,
    MatTableModule,
    MatIconModule,
    MatSidenavModule,
    MatDividerModule,
    MatListModule,
    BinaryUploadRoutingModule
  ],
  exports: [
    BinaryUploadLibComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class BinaryUploadLibModule { }

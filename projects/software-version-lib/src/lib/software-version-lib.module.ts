/*
    // jscpd:ignore-start
 */
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { SoftwareVersionLibComponent } from './software-version-lib.component';
import { PackagesScreenComponent } from './components/screens/packages-screen/packages-screen.component';
import { SoftwareVersionRoutingModule } from './software-version-routing.module';
import { MatTableModule } from '@angular/material/table';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import {MatSidenavModule} from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { CommonLibModule } from 'common-lib';
import { MatPaginatorModule } from '@angular/material/paginator';
import { PopupScreenComponent } from './components/screens/popup-screen/popup-screen.component';
import { ButtonPopupComponent } from './components/button-popup/button-popup.component';
import { MatButtonModule } from '@angular/material/button';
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
    SoftwareVersionLibComponent,
    PackagesScreenComponent,
    PopupScreenComponent,
    ButtonPopupComponent,
  ],
  imports: [
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    SoftwareVersionRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    CommonLibModule,
    MatTableModule,
    MatIconModule,
    MatSidenavModule,
    MatDividerModule,
    MatListModule,
    MatPaginatorModule,
    MatButtonModule
  ],
  exports: [
    SoftwareVersionLibComponent
  ]
})
export class SoftwareVersionLibModule { }

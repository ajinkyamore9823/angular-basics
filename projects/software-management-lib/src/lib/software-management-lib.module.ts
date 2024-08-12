import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { SoftwareManagementLibComponent } from './software-management-lib.component';
import { PackagesScreenComponent } from './components/screens/packages-screen/packages-screen.component';
import { NewPackagesScreenComponent } from './components/screens/new-packages-screen/new-packages-screen.component';
import { SoftwareManagementRoutingModule } from './software-management-lib.routing';
import { CommonModule } from '@angular/common';
import { CommonLibModule } from 'common-lib';
import { MatTableModule } from '@angular/material/table';

import { SharedTableComponent } from './components/shared-table/shared-table.component';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PackagesDetailsComponent } from './components/screens/packages-details/packages-details.component';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatDividerModule} from '@angular/material/divider';
import { BinaryScreenComponent } from './components/screens/binary-screen/binary-screen.component';
import { BinaryPopupComponent } from './components/screens/binary-popup/binary-popup.component';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';
/*
    // jscpd:ignore-start
  */
export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}
@NgModule({
  declarations: [
    PackagesDetailsComponent,
    SoftwareManagementLibComponent,
    PackagesScreenComponent,
    NewPackagesScreenComponent,
    SharedTableComponent,
    BinaryScreenComponent,
    BinaryPopupComponent
  ],
  imports: [
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    SoftwareManagementRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    CommonLibModule,
    MatTableModule,
    MatIconModule,
    MatSidenavModule,
    MatDividerModule
  ],
  exports: [
    SoftwareManagementLibComponent
  ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]

})
export class SoftwareManagementLibModule { }
 /*
    // jscpd:ignore-end
  */
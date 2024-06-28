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

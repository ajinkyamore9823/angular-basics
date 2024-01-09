import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { PackageManagementLibComponent } from './package-management-lib.component';
import { PackagesScreenComponent } from './components/screens/packages-screen/packages-screen.component';
import { CommonModule } from '@angular/common';
import { CommonLibModule } from 'common-lib';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatDividerModule} from '@angular/material/divider';
import { PackageManagementRoutingModule } from './package-management-lib.routing';
import { MatListModule } from '@angular/material/list';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';





@NgModule({
  declarations: [
    PackageManagementLibComponent,
    PackagesScreenComponent,
  ],
  imports: [
    CommonLibModule,
    PackageManagementRoutingModule,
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
    MatRadioModule,
    MatCheckboxModule
  ],
  exports: [
    PackageManagementLibComponent
  ]
})
export class PackageManagementLibModule { }

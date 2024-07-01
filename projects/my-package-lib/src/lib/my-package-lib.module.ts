/*
    // jscpd:ignore-start
 */
import { NgModule } from '@angular/core';
// import { PackagesScreenComponent } from './components/screens/packages-screen/packages-screen.component';
import { MatTableModule } from '@angular/material/table';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import {MatSidenavModule} from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { CommonLibModule } from 'common-lib';
import { MyPackageLibComponent } from './my-package-lib.component';
import { MyPackageLibRoutingModule } from './my-package-lib-routing.module';
/*
    // jscpd:ignore-end
  */




@NgModule({
  declarations: [
    MyPackageLibComponent,
    // PackagesScreenComponent
  ],
  imports: [
    MyPackageLibRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    CommonLibModule,
    MatTableModule,
    MatIconModule,
    MatSidenavModule,
    MatDividerModule,
    MatListModule
  ],
  exports: [
    MyPackageLibComponent,
  ]
})
export class MyPackageLibModule { }

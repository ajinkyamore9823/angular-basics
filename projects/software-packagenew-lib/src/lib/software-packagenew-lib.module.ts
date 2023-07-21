import { NgModule } from '@angular/core';
import { SoftwarePackagenewLibComponent } from './software-packagenew-lib.component';
import { PackagesDetailsComponent } from './components/screens/packages-details/packages-details.component';
import { PackagesScreenComponent } from './components/screens/packages-screen/packages-screen.component';
import { SoftwarePackagenewRoutingModule } from './software-packagenew-routing.module';
import { MatTableModule } from '@angular/material/table';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import {MatSidenavModule} from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { CommonLibModule } from 'common-lib';



@NgModule({
  declarations: [
    SoftwarePackagenewLibComponent,
    PackagesDetailsComponent,
    PackagesScreenComponent
  ],
  imports: [
    SoftwarePackagenewRoutingModule,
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
    SoftwarePackagenewLibComponent
  ]
})
export class SoftwarePackagenewLibModule { }

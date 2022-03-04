import { NgModule } from '@angular/core';
import { SoftwareManagementLibComponent } from './software-management-lib.component';
import { PackagesScreenComponent } from './components/screens/packages-screen/packages-screen.component';
import { NewPackagesScreenComponent } from './components/screens/new-packages-screen/new-packages-screen.component';
import { SoftwareManagementRoutingModule } from './software-management-lib.routing';
import { CommonModule } from '@angular/common';
import { CommonLibModule } from 'common-lib';



@NgModule({
  declarations: [
    SoftwareManagementLibComponent,
    PackagesScreenComponent,
    NewPackagesScreenComponent
  ],
  imports: [
    SoftwareManagementRoutingModule,
    CommonModule,
    CommonLibModule
  ],
  exports: [
    SoftwareManagementLibComponent
  ]
})
export class SoftwareManagementLibModule { }

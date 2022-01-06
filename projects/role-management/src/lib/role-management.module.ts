import { NgModule } from '@angular/core';
import { BaseLayoutComponent } from './components/base-layout/base-layout.component';
import { RoleManagementComponent } from './role-management.component';
import { RoleManagementRoutingModule } from './role-management.routing';


@NgModule({
  declarations: [
    RoleManagementComponent
  ],
  imports: [
    RoleManagementRoutingModule
  ],
  exports: [
    RoleManagementComponent
  ]
})
export class RoleManagementLibModule { }

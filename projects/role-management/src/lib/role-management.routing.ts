import { Component, NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { EditRoleScreenComponent } from './screens/edit-role-screen/edit-role-screen.component';
import { NewRoleScreenComponent } from './screens/new-role-screen/new-role-screen.component';
import { RolePrivilegesScreenComponent } from './screens/role-privileges-screen/role-privileges-screen.component';
import { CheckPermissionGuard, UserAuthority } from 'common-lib';
import { UnitScreenComponent } from './screens/unit-screen/unit-screen.component';
import { AccountSettingsComponent } from './screens/account-settings/account-settings.component';
import { EditAccountDeactivateGuard } from './guards/edit-account-deactivate.guard';

const routes = [
  { path: 'user-settings', component: UnitScreenComponent, canDeactivate:[EditAccountDeactivateGuard] },
  { path: 'account-settings', component: AccountSettingsComponent},
  { path: 'new-role', component: NewRoleScreenComponent, data: { breadcrumb: 'New Role', requiredPermission:UserAuthority.ROLE.CREATE_ROLE }, canActivate:[CheckPermissionGuard] },
  { path: 'edit-role', component: EditRoleScreenComponent, data: { breadcrumb: 'Edit Role', requiredPermission:UserAuthority.ROLE.UPDATE_ROLE  }, canActivate:[CheckPermissionGuard] },
  { path: 'role-privileges', component: RolePrivilegesScreenComponent, data: { breadcrumb: 'Role Privileges'}, canActivate:[CheckPermissionGuard] },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})

export class RoleManagementRoutingModule {}

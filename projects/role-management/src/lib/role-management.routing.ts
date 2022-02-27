import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { EditRoleScreenComponent } from './screens/edit-role-screen/edit-role-screen.component';
import { NewRoleScreenComponent } from './screens/new-role-screen/new-role-screen.component';
import { RolePrivilegesScreenComponent } from './screens/role-privileges-screen/role-privileges-screen.component';

const routes = [
  { path: 'new-role', component: NewRoleScreenComponent, data: { breadcrumb: 'New Role' } },
  { path: 'edit-role', component: EditRoleScreenComponent, data: { breadcrumb: 'Edit Role' } },
  { path: 'role-privileges', component: RolePrivilegesScreenComponent, data: { breadcrumb: 'Role Privileges' } },
//   { path: 'edit-privileges', component: 'EditPrivilegesScreenComponent', data: { breadcrumb: 'Edit Privileges' } },
//   { path: '**', component: '/screens/user-mgmt/customer-selection' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})

export class RoleManagementRoutingModule {}

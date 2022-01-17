import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BaseLayoutComponent } from './base-layout/base-layout.component';
import { CustomerDetailsScreenComponent } from './screens/customer-details-screen/customer-details-screen.component';
import { CustomerSelectionScreenComponent } from './screens/customer-selection-screen/customer-selection-screen.component';
import { EditPrivilegesScreenComponent } from './screens/edit-privileges-screen/edit-privileges-screen.component';
import { EditRoleScreenComponent } from './screens/edit-role-screen/edit-role-screen.component';
import { EditUserScreenComponent } from './screens/edit-user-screen/edit-user-screen.component';
import { NewCustomerScreenComponent } from './screens/new-customer-screen/new-customer-screen.component';
import { NewRoleScreenComponent } from './screens/new-role-screen/new-role-screen.component';
import { NewUserScreenComponent } from './screens/new-user-screen/new-user-screen.component';
import { RolePrivilegesScreenComponent } from './screens/role-privileges-screen/role-privileges-screen.component';
import { UserDetailsScreenComponent } from './screens/user-details-screen/user-details-screen.component';
import { CustomerAccountComponent } from './user-info/tab-contents/customer-account/customer-account.component';
import { OrganizationComponent } from './user-info/tab-contents/organization/organization.component';
import { UserDetailsComponent } from './user-info/tab-contents/user-details/user-details.component';

const routes = [
    {
        path: '', component: BaseLayoutComponent,
        children: [
            { path: 'customer-selection', component: CustomerSelectionScreenComponent },
            { path: 'customer-details', component: CustomerDetailsScreenComponent },
            {
                path: "new-customer",
                component: NewCustomerScreenComponent, data: { breadcrumb: 'New Customer' }
            },
            {
                path: 'user-details/:customerId', component: UserDetailsScreenComponent
            },
            {
                path: 'new-user',
                component: NewUserScreenComponent, data: { breadcrumb: 'New User' }
            },
            {
                path: 'edit-user/:userId',
                component: EditUserScreenComponent, data: { breadcrumb: 'Edit User' }
            },
            {
                path: 'new-role',
                component: NewRoleScreenComponent, data: { breadcrumb: 'New Role' }
            },
            {
                path: 'edit-role',
                component: EditRoleScreenComponent, data: { breadcrumb: 'Edit Role' }
            },
            {
                path: 'role-privileges',
                component: RolePrivilegesScreenComponent, data: { breadcrumb: 'Role Privileges' }
            },
            {
                path: 'edit-privileges',
                component: EditPrivilegesScreenComponent, data: { breadcrumb: 'Edit Privileges' }
            },
            {
                path: '**',
                redirectTo: '/screens/user-mgmt/customer-selection',
                pathMath: 'full'

            },
        ]

    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})

export class UserManagementRoutingModule { }

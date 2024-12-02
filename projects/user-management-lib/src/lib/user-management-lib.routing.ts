import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CustomerDetailsScreenComponent } from './screens/customer-details-screen/customer-details-screen.component';
import { CustomerSelectionScreenComponent } from './screens/customer-selection-screen/customer-selection-screen.component';
import { EditUserScreenComponent } from './screens/edit-user-screen/edit-user-screen.component';
import { NewCustomerPackagesScreenComponent } from './screens/new-customer-packages-screen/new-customer-packages-screen.component';
import { NewCustomerScreenComponent } from './screens/new-customer-screen/new-customer-screen.component';
import { NewUserScreenComponent } from './screens/new-user-screen/new-user-screen.component';
import { UserDetailsScreenComponent } from './screens/user-details-screen/user-details-screen.component';
import { CheckPermissionGuard, UserAuthority } from 'common-lib';

const routes = [
    { path: 'customer-selection', component: CustomerSelectionScreenComponent },
    { path: 'upload-ref-data', component: NewCustomerPackagesScreenComponent },
    { path: 'customer-details', component: CustomerDetailsScreenComponent,data: { requiredPermission:UserAuthority.CUSTOMER.VIEW_ALL_CUSTOMERS}, canActivate:[CheckPermissionGuard] },
    {
        path: 'new-customer',
        component: NewCustomerScreenComponent, data: { breadcrumb: 'New Customer',requiredPermission:UserAuthority.CUSTOMER.CREATE_CUSTOMER }, canActivate:[CheckPermissionGuard]
    },
    {
        path: 'user-details', component: UserDetailsScreenComponent,data: { requiredPermission:UserAuthority.USER.VIEW_ALL_USERS}, canActivate:[CheckPermissionGuard] 
    },
    {
        path: 'new-user',
        component: NewUserScreenComponent, data: { breadcrumb: 'New User',requiredPermission:UserAuthority.USER.CREATE_USER}, canActivate:[CheckPermissionGuard]
    },
    {
        path: 'edit-user',
        component: EditUserScreenComponent, data: { breadcrumb: 'Edit User',requiredPermission:UserAuthority.USER.UPDATE_USER}, canActivate:[CheckPermissionGuard]  
    },
    // {
    //     path: '**',
    //     redirectTo: '/screens/identity-and-governance/customer-selection',
    //     pathMath: 'full'

    // }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})

export class UserManagementRoutingModule { }

import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CustomerDetailsScreenComponent } from './screens/customer-details-screen/customer-details-screen.component';
import { CustomerSelectionScreenComponent } from './screens/customer-selection-screen/customer-selection-screen.component';
import { EditUserScreenComponent } from './screens/edit-user-screen/edit-user-screen.component';
import { NewCustomerPackagesScreenComponent } from './screens/new-customer-packages-screen/new-customer-packages-screen.component';
import { NewCustomerScreenComponent } from './screens/new-customer-screen/new-customer-screen.component';
import { NewUserScreenComponent } from './screens/new-user-screen/new-user-screen.component';
import { UserDetailsScreenComponent } from './screens/user-details-screen/user-details-screen.component';

const routes = [
    { path: 'customer-selection', component: CustomerSelectionScreenComponent },
    { path: 'upload-ref-data', component: NewCustomerPackagesScreenComponent },
    { path: 'customer-details', component: CustomerDetailsScreenComponent },
    {
        path: 'new-customer',
        component: NewCustomerScreenComponent, data: { breadcrumb: 'New Customer' }
    },
    {
        path: 'user-details', component: UserDetailsScreenComponent
    },
    {
        path: 'new-user',
        component: NewUserScreenComponent, data: { breadcrumb: 'New User' }
    },
    {
        path: 'edit-user',
        component: EditUserScreenComponent, data: { breadcrumb: 'Edit User' }
    },
    {
        path: '**',
        redirectTo: '/screens/user-mgmt/customer-selection',
        pathMath: 'full'

    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})

export class UserManagementRoutingModule { }

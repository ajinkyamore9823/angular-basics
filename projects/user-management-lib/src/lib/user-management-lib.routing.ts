import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { BaseLayoutComponent } from "./base-layout/base-layout.component";
import { CustomerSelectionScreenComponent } from "./screens/customer-selection-screen/customer-selection-screen.component";
import { EditUserScreenComponent } from "./screens/edit-user-screen/edit-user-screen.component";
import { NewUserScreenComponent } from "./screens/new-user-screen/new-user-screen.component";
import { UserDetailsScreenComponent } from "./screens/user-details-screen/user-details-screen.component";
import { CustomerAccountComponent } from "./user-info/tab-contents/customer-account/customer-account.component";
import { OrganizationComponent } from "./user-info/tab-contents/organization/organization.component";
import { UserDetailsComponent } from "./user-info/tab-contents/user-details/user-details.component";

const routes = [
    {
        path: '', component: BaseLayoutComponent, children: [
            { path: 'customer-selection', component: CustomerSelectionScreenComponent },
            {
                path: 'user-details', component: UserDetailsScreenComponent,

                children: [
                    { path: 'profile', component: UserDetailsComponent, data: { breadcrumb: 'User Details > Profile' } },
                    { path: 'organization', component: OrganizationComponent, data: { breadcrumb: 'User Details > Organization' } },
                    { path: 'customer-account', component: CustomerAccountComponent, data: { breadcrumb: 'User Details > Customer Account' } },
                    {
                        path: '**',
                        redirectTo: 'user-details/profile'

                    }
                ]
            },
            {
                path: "new-user",
                component: NewUserScreenComponent, data: { breadcrumb: 'New User' }
            },
            {
                path: "edit-user",
                component: EditUserScreenComponent, data: { breadcrumb: 'Edit User' }
            }
        ],

    },
    {
        path: '**',
        redirectTo: '/screens/user-mgmt/user-details'

    },
]

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})

export class UserManagementRoutingModule { }
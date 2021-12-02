import { NgModule } from '@angular/core';
import { UserManagementLibComponent } from './user-management-lib.component';
import { BaseLayoutComponent } from './base-layout/base-layout.component';
import { UserListSidebarComponent } from './user-list-sidebar/user-list-sidebar.component';
import { UserInfoComponent } from './user-info/user-info.component';
import { UserDetailsComponent } from './user-info/tab-contents/user-details/user-details.component';
import { OrganizationComponent } from './user-info/tab-contents/organization/organization.component';
import { CustomerAccountComponent } from './user-info/tab-contents/customer-account/customer-account.component';
import { CustomerCardComponent } from './cards/customer-card/customer-card.component';
import { CustomerAutosuggestMiniCardComponent } from './cards/customer-autosuggest-mini-card/customer-autosuggest-mini-card.component';
import { NewUserComponent } from './forms/new-user/new-user.component';
import { CustomerSelectionPopupComponent } from './popups/customer-selection-popup/customer-selection-popup.component';
import { RolesSelectionPopupComponent } from './popups/roles-selection-popup/roles-selection-popup.component';
import { CustomerSelectionScreenComponent } from './screens/customer-selection-screen/customer-selection-screen.component';
import { UserDetailsScreenComponent } from './screens/user-details-screen/user-details-screen.component';
import { UserManagementRoutingModule } from './user-management-lib.routing';



@NgModule({
  declarations: [
    UserManagementLibComponent,
    BaseLayoutComponent,
    UserListSidebarComponent,
    UserInfoComponent,
    UserDetailsComponent,
    OrganizationComponent,
    CustomerAccountComponent,
    CustomerCardComponent,
    CustomerAutosuggestMiniCardComponent,
    NewUserComponent,
    CustomerSelectionPopupComponent,
    RolesSelectionPopupComponent,
    CustomerSelectionScreenComponent,
    UserDetailsScreenComponent
  ],
  imports: [
    UserManagementRoutingModule
  ],
  exports: [
    UserManagementLibComponent
  ]
})
export class UserManagementLibModule { }

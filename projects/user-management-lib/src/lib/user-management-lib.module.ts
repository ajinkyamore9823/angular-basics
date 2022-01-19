import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { UserManagementLibComponent } from './user-management-lib.component';
import { BaseLayoutComponent } from './base-layout/base-layout.component';
import { UserListSidebarComponent } from './user-list-sidebar/user-list-sidebar.component';
import { UserInfoComponent } from './user-info/user-info.component';
import { UserDetailsComponent } from './user-info/tab-contents/user-details/user-details.component';
import { OrganizationComponent } from './user-info/tab-contents/organization/organization.component';
import { CustomerAccountComponent } from './user-info/tab-contents/customer-account/customer-account.component';
import { CustomerCardComponent } from './cards/customer-card/customer-card.component';
import { CustomerAutosuggestMiniCardComponent } from './cards/customer-autosuggest-mini-card/customer-autosuggest-mini-card.component';

import { CustomerSelectionPopupComponent } from './popups/customer-selection-popup/customer-selection-popup.component';
import { RolesSelectionPopupComponent } from './popups/roles-selection-popup/roles-selection-popup.component';
import { CustomerSelectionScreenComponent } from './screens/customer-selection-screen/customer-selection-screen.component';
import { UserDetailsScreenComponent } from './screens/user-details-screen/user-details-screen.component';
import { UserManagementRoutingModule } from './user-management-lib.routing';
import { MatTabsModule } from '@angular/material/tabs';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { MainContentComponent } from './components/shared/main-content/main-content.component';
import { SidebarComponent } from './components/shared/sidebar/sidebar.component';
import { HeaderComponent } from './components/shared/header/header.component';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';

import { NgxOrgChartModule } from 'ngx-org-chart';
import { SearchBarComponent } from './components/shared/search-bar/search-bar.component';
import { NewUserScreenComponent } from './screens/new-user-screen/new-user-screen.component';
import { EditUserScreenComponent } from './screens/edit-user-screen/edit-user-screen.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatMenuModule } from '@angular/material/menu';
import { RolePrivilegesScreenComponent } from './screens/role-privileges-screen/role-privileges-screen.component';
import { NewRoleScreenComponent } from './screens/new-role-screen/new-role-screen.component';
import { EditPrivilegesScreenComponent } from './screens/edit-privileges-screen/edit-privileges-screen.component';
import { ScrollabelTabsComponent } from './components/shared/scrollabel-tabs/scrollabel-tabs.component';
import { RoleListSidebarComponent } from './screens/role-list-sidebar/role-list-sidebar.component';
import { EditRoleScreenComponent } from './screens/edit-role-screen/edit-role-screen.component';
// import { GenericListSidebarComponent } from './components/generics/generic-list-sidebar/generic-list-sidebar.component';
import { CustomerSelectionDropdownComponent } from './components/shared/customer-selection-dropdown/customer-selection-dropdown.component';
import { CustomerListSidebarComponent } from './customer-list-sidebar/customer-list-sidebar.component';
import { CustomerDetailsScreenComponent } from './screens/customer-details-screen/customer-details-screen.component';
import { NewCustomerScreenComponent } from './screens/new-customer-screen/new-customer-screen.component';
import { CommonLibModule } from 'common-lib';
// import { CustomerDetailsScreenComponent } from './screens/customer-details-screen/customer-details-screen.component';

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
    CustomerSelectionPopupComponent,
    RolesSelectionPopupComponent,
    CustomerSelectionScreenComponent,
    UserDetailsScreenComponent,
    SearchBarComponent,
    MainContentComponent,
    SidebarComponent,
    HeaderComponent,
    NewUserScreenComponent,
    EditUserScreenComponent,
    RolePrivilegesScreenComponent,
    NewRoleScreenComponent,
    EditPrivilegesScreenComponent,
    ScrollabelTabsComponent,
    RoleListSidebarComponent,
    EditRoleScreenComponent,
    // GenericListSidebarComponent,
    CustomerSelectionDropdownComponent,
    CustomerListSidebarComponent,
    CustomerDetailsScreenComponent,
    NewCustomerScreenComponent,
   
  ],
  imports: [
    CommonModule,
    UserManagementRoutingModule,
    MatTabsModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    FormsModule,
    ReactiveFormsModule,
    NgxOrgChartModule,
    MatDialogModule,
    MatCheckboxModule,
    MatRadioModule,
    MatMenuModule,
    CommonLibModule
  ],
  exports: [
    UserManagementLibComponent,
  ],
  entryComponents: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class UserManagementLibModule { }

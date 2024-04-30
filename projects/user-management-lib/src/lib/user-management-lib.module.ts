import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { UserManagementLibComponent } from './user-management-lib.component';
import { CustomerCardComponent } from './cards/customer-card/customer-card.component';
import { CustomerAutosuggestMiniCardComponent } from './cards/customer-autosuggest-mini-card/customer-autosuggest-mini-card.component';

import { CustomerSelectionPopupComponent } from './popups/customer-selection-popup/customer-selection-popup.component';
import { RolesSelectionPopupComponent } from './popups/roles-selection-popup/roles-selection-popup.component';
import { CustomerSelectionScreenComponent } from './screens/customer-selection-screen/customer-selection-screen.component';
import { UserDetailsScreenComponent } from './screens/user-details-screen/user-details-screen.component';
import { UserManagementRoutingModule } from './user-management-lib.routing';
import { MatTabsModule } from '@angular/material/tabs';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';

import { NgxOrgChartModule } from 'ngx-org-chart';
import { NewUserScreenComponent } from './screens/new-user-screen/new-user-screen.component';
import { EditUserScreenComponent } from './screens/edit-user-screen/edit-user-screen.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatMenuModule } from '@angular/material/menu';

import { CustomerDetailsScreenComponent } from './screens/customer-details-screen/customer-details-screen.component';
import { NewCustomerScreenComponent } from './screens/new-customer-screen/new-customer-screen.component';
import { CommonLibModule } from 'common-lib';
import { OrganizationComponent } from './user-info/tab-contents/organization/organization.component';
import { CustomerAccountComponent } from './user-info/tab-contents/customer-account/customer-account.component';
import { CustomerDetailsHierarchyScreenComponent } from './screens/customer-details-hierarchy-screen/customer-details-hierarchy-screen.component';
import { MatDividerModule } from '@angular/material/divider';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
import { NewCustomerPackagesScreenComponent } from './screens/new-customer-packages-screen/new-customer-packages-screen.component';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import {MatSidenavModule} from '@angular/material/sidenav';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

@NgModule({
  declarations: [
    UserManagementLibComponent,
    CustomerCardComponent,
    CustomerAutosuggestMiniCardComponent,
    CustomerSelectionPopupComponent,
    RolesSelectionPopupComponent,
    CustomerSelectionScreenComponent,
    UserDetailsScreenComponent,
    NewUserScreenComponent,
    EditUserScreenComponent,
    CustomerDetailsScreenComponent,
    NewCustomerScreenComponent,
    OrganizationComponent,
    CustomerAccountComponent,
    CustomerDetailsHierarchyScreenComponent,
    NewCustomerPackagesScreenComponent, 
  ],
  imports: [
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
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
    CommonLibModule,
    MatDividerModule,
    NgbModule,
    NgxDatatableModule ,
    MatSidenavModule
  ],
  exports: [
    UserManagementLibComponent,
  ],
  entryComponents: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class UserManagementLibModule { }

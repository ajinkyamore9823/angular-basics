/*
    // jscpd:ignore-start
  */
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { RoleManagementComponent } from './role-management.component';
import { RoleManagementRoutingModule } from './role-management.routing';
import { NewRoleScreenComponent } from './screens/new-role-screen/new-role-screen.component';
import { EditRoleScreenComponent } from './screens/edit-role-screen/edit-role-screen.component';
import { RolePrivilegesScreenComponent } from './screens/role-privileges-screen/role-privileges-screen.component';
import { CommonLibModule } from 'common-lib';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { NgxOrgChartModule } from 'ngx-org-chart';
import { MatDialogModule } from '@angular/material/dialog';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatMenuModule } from '@angular/material/menu';
import { RolesSelectionPopupComponent } from './components/roles-selection-popup/roles-selection-popup.component';
import { MatSelectModule } from '@angular/material/select';
import { HttpClientModule } from '@angular/common/http';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';
import { UnitScreenComponent } from './screens/unit-screen/unit-screen.component';
import { SettingConfirmationPopupComponent } from './components/setting-confirmation-popup/setting-confirmation-popup.component';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}
/*
    // jscpd:ignore-end
  */

@NgModule({
  declarations: [
    RoleManagementComponent,
    NewRoleScreenComponent,
    EditRoleScreenComponent,
    RolePrivilegesScreenComponent,
    RolesSelectionPopupComponent,
    UnitScreenComponent,
    SettingConfirmationPopupComponent
  ],
  imports: [
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    RoleManagementRoutingModule,
    CommonLibModule,
    FormsModule,
    CommonModule,
    MatTabsModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    NgxOrgChartModule,
    MatDialogModule,
    MatCheckboxModule,
    MatRadioModule,
    MatMenuModule,
    CommonLibModule,
    MatSelectModule,
    HttpClientModule
  ],
  exports: [
    RoleManagementComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class RoleManagementLibModule { }

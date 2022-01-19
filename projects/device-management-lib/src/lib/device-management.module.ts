import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DeviceManagementRoutingModule } from './device-management-routing.module';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { CommonLibModule } from 'common-lib';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { VehicleListComponent } from './vehicle-list/vehicle-list.component';
import { DeviceListComponent } from './device-list/device-list.component';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { BaseLayoutComponent } from './base-layout/base-layout.component';
import { DeviceManagementLibComponent } from './device-management-lib.component';
import { DeviceListSidebarComponent } from './device-list-sidebar/device-list-sidebar.component';
import { SearchBarComponent } from './components/shared/search-bar/search-bar.component';
import { MainContentComponent } from './components/shared/main-content/main-content.component';
import { SidebarComponent } from './components/shared/sidebar/sidebar.component';
import { HeaderComponent } from './components/shared/header/header.component';
import { NewDeviceScreenComponent } from './screens/new-device-screen/new-device-screen.component';
import { DeviceTypeScreenComponent } from './screens/device-type-screen/device-type-screen.component';
import { ScrollabelTabsComponent } from './components/shared/scrollabel-tabs/scrollabel-tabs.component';
import { GenericListSidebarComponent } from './components/generics/generic-list-sidebar/generic-list-sidebar.component';
import { CustomerSelectionDropdownComponent } from './components/shared/customer-selection-dropdown/customer-selection-dropdown.component';
import { MatTabsModule } from '@angular/material/tabs';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table'  
import { MatFormFieldModule } from '@angular/material/form-field';
import { NgxOrgChartModule } from 'ngx-org-chart';
import { MatDialogModule } from '@angular/material/dialog';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatMenuModule } from '@angular/material/menu';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@NgModule({
  declarations: [VehicleListComponent,
     DeviceListComponent, 
     BaseLayoutComponent,
     DeviceManagementLibComponent,
     DeviceListSidebarComponent,
     SearchBarComponent,
     MainContentComponent,
     SidebarComponent,
     HeaderComponent,
     NewDeviceScreenComponent,
     DeviceTypeScreenComponent,
     ScrollabelTabsComponent,
     GenericListSidebarComponent,
     CustomerSelectionDropdownComponent,
    ],
  imports: [
    NgxDatatableModule,
    CommonModule,
    DeviceManagementRoutingModule,
    SharedMaterialLibModule,
    CommonLibModule,
    ReactiveFormsModule,
    FormsModule,
    MatTabsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    NgxOrgChartModule,
    MatDialogModule,
    MatCheckboxModule,
    MatRadioModule,
    MatMenuModule,
  ],
  exports: [
    DeviceManagementLibComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DeviceManagementLibModule { }

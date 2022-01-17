import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DeviceManagementRoutingModule } from './device-management-routing.module';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { CommonLibModule } from 'common-lib';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { VehicleListComponent } from './vehicle-list/vehicle-list.component';
import { DeviceListComponent } from './device-list/device-list.component';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { BaseLayoutComponent } from './base-layout/base-layout.component';
import { SoftwareComponentListComponent } from './software-component-list/software-component-list.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { MatTableModule } from '@angular/material/table';
import { HardwareComponentListComponent } from './hardware-component-list/hardware-component-list.component';
import { WritebackCommandListComponent } from './writeback-command-list/writeback-command-list.component';
import { HeaderComponent } from './components/header/header.component';
import { CustomerSelectionDropdownComponent } from './components/customer-selection-dropdown/customer-selection-dropdown.component';


@NgModule({
  declarations: [
    VehicleListComponent, DeviceListComponent, BaseLayoutComponent, SoftwareComponentListComponent, SidebarComponent, 
    HardwareComponentListComponent, WritebackCommandListComponent, HeaderComponent, CustomerSelectionDropdownComponent],
  imports: [
    NgxDatatableModule,
    CommonModule,
    DeviceManagementRoutingModule,
    SharedMaterialLibModule,
    CommonLibModule,
    ReactiveFormsModule,
    FormsModule,
    MatTableModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})

export class DeviceManagementLibModule {}

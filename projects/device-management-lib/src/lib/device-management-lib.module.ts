import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DeviceListComponent } from './device-list/device-list.component';
import { DeviceManagementRoutingModule } from './device-management-routing.module';
import { DataTablesModule } from 'angular-datatables';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { CommonLibModule } from 'common-lib';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { VehicleListComponent } from './vehicle-list/vehicle-list.component';
import { TabsLayoutComponent } from './tabs-layout/tabs-layout.component';
@NgModule({
  declarations: [TabsLayoutComponent, DeviceListComponent, VehicleListComponent],
  imports: [
    CommonModule,
    DeviceManagementRoutingModule,
    SharedMaterialLibModule,
    DataTablesModule,
    CommonLibModule,
    ReactiveFormsModule,
    FormsModule,
  ]
})
export class DeviceManagementLibModule { }

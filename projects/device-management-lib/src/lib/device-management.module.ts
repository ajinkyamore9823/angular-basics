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

@NgModule({
  declarations: [VehicleListComponent, DeviceListComponent, BaseLayoutComponent],
  imports: [
    NgxDatatableModule,
    CommonModule,
    DeviceManagementRoutingModule,
    SharedMaterialLibModule,
    CommonLibModule,
    ReactiveFormsModule,
    FormsModule
  ]
})

export class DeviceManagementLibModule { }

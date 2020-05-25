import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OverTheAirUpdatesRoutingModule } from './over-the-air-updates-routing.module';
import { TabsLayoutComponent } from './tabs-layout/tabs-layout.component';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { CommonLibModule } from 'common-lib';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { VehicleOtaListComponent } from './vehicle-ota-list/vehicle-ota-list.component';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';


@NgModule({
  declarations: [TabsLayoutComponent, VehicleOtaListComponent],
  imports: [
    CommonModule,
    NgxDatatableModule,
    OverTheAirUpdatesRoutingModule,
    SharedMaterialLibModule,
    CommonLibModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class OverTheAirUpdatesModule { }

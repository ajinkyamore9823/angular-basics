import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OverTheAirUpdatesRoutingModule } from './over-the-air-updates-routing.module';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { CommonLibModule } from 'common-lib';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { VehicleOtaListComponent } from './vehicle-ota-list/vehicle-ota-list.component';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { BaseLayoutComponent } from './base-layout/base-layout.component';
import { TypeaheadModule } from 'ngx-bootstrap/typeahead';
import { AccordionModule } from 'ngx-bootstrap/accordion';

@NgModule({
  declarations: [BaseLayoutComponent, VehicleOtaListComponent],
  imports: [
    CommonModule,
    NgxDatatableModule,
    OverTheAirUpdatesRoutingModule,
    SharedMaterialLibModule,
    CommonLibModule,
    ReactiveFormsModule,
    FormsModule,
    TypeaheadModule.forRoot(),
    AccordionModule.forRoot(),

  ]
})
export class OverTheAirUpdatesModule { }

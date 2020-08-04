import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { VehicleProfileRoutingModule } from './vehicle-profile-routing.module';
import { BaseLayoutComponent } from './base-layout/base-layout.component';
import { VehicleActivityComponent } from './vehicle-activity/vehicle-activity.component';
import { VehicleOverviewComponent } from './vehicle-overview/vehicle-overview.component';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { CommonLibModule } from 'common-lib';
import { AccordionModule } from 'ngx-bootstrap/accordion';
import { FormsModule } from '@angular/forms';
import { AngularResizedEventModule } from 'angular-resize-event';

@NgModule({
  declarations: [BaseLayoutComponent, VehicleActivityComponent, VehicleOverviewComponent],
  imports: [
    AccordionModule.forRoot(),
    CommonModule,
    VehicleProfileRoutingModule,
    SharedMaterialLibModule,
    CommonLibModule,
    FormsModule,
    AngularResizedEventModule
  ]
})
export class VehicleProfileModule { }

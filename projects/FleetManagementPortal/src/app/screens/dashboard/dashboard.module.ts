import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { CommonLibModule } from 'common-lib';
import { DashboardMapComponent } from './dashboard-map/dashboard-map.component';
import { AngularResizedEventModule } from 'angular-resize-event';
import { FormsModule } from '@angular/forms';



@NgModule({
  declarations: [DashboardComponent, DashboardMapComponent],
  imports: [
    CommonModule,
    DashboardRoutingModule,
    AngularResizedEventModule,
    CommonLibModule,
    SharedMaterialLibModule,
    FormsModule
  ]
})
export class DashboardModule { }

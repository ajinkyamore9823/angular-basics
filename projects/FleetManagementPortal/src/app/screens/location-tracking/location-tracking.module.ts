import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LocationTrackingComponent } from './location-tracking.component';
import { LocationTrackingRoutingModule } from './location-tracking-routing.module';
import { AngularResizedEventModule } from 'angular-resize-event';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { CommonLibModule } from 'common-lib';


@NgModule({
  declarations: [LocationTrackingComponent],
  imports: [
    CommonModule,
    LocationTrackingRoutingModule,
    AngularResizedEventModule,
    SharedMaterialLibModule,
    CommonLibModule
  ]
})
export class LocationTrackingModule { }

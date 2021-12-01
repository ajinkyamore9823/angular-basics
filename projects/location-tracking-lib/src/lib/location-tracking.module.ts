import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LocationTrackingComponent } from './location-tracking.component';
import { LocationTrackingRoutingModule } from './location-tracking-routing.module';
import { AngularResizeEventModule } from 'angular-resize-event';



@NgModule({
  declarations: [LocationTrackingComponent],
  imports: [
    CommonModule,
    LocationTrackingRoutingModule,
    AngularResizeEventModule
  ]
})
export class LocationTrackingModule { }

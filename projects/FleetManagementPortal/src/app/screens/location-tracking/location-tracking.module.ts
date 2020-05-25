import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LocationTrackingComponent } from './location-tracking.component';
import { LocationTrackingRoutingModule } from './location-tracking-routing.module';



@NgModule({
  declarations: [LocationTrackingComponent],
  imports: [
    CommonModule,
    LocationTrackingRoutingModule
  ]
})
export class LocationTrackingModule { }

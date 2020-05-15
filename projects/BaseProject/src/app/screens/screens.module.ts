import { NgModule } from '@angular/core';
import { ScreensRoutingModule } from './screens-routing.module';
import { CommonModule } from '@angular/common';
import { OverTheAirUpdatesComponent } from './over-the-air-updates/over-the-air-updates.component';

@NgModule({
  declarations: [OverTheAirUpdatesComponent],
  imports: [
    ScreensRoutingModule,
    CommonModule
  ]
})

/*
A module for all different screens present in the application

*/
export class ScreensModule { }

import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { NgxPermissionsGuard } from 'ngx-permissions';
import { LocationTrackingComponent } from './location-tracking.component';

const routes: Routes = [
  {
    path: '',
    component: LocationTrackingComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LocationTrackingRoutingModule { }

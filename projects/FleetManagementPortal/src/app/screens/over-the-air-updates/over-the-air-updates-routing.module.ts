import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { VehicleOtaListComponent } from './vehicle-ota-list/vehicle-ota-list.component';
import { BaseLayoutComponent } from './base-layout/base-layout.component';


const routes: Routes = [
  {
    path: '',
    component: BaseLayoutComponent,
    children: [
      {
        path: 'vehicle-ota-list',
        component: VehicleOtaListComponent
      },
      {
        path: '',
        redirectTo: 'vehicle-ota-list',
        pathMatch: 'full'
      }
    ]
  },
  {
      path: 'vehicle-tracking',
      loadChildren: () => import('../location-tracking/location-tracking.module').then(m => m.LocationTrackingModule),
  },
  {
      path: 'vehicle-profile/:id',
      loadChildren: () => import('../vehicle-profile/vehicle-profile.module').then(m => m.VehicleProfileModule),
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OverTheAirUpdatesRoutingModule { }

import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { VehicleDtcListComponent } from './vehicle-dtc-list/vehicle-dtc-list.component';
import { DtcListComponent } from './dtc-list/dtc-list.component';
import { BaseLayoutComponent } from './base-layout/base-layout.component';


const routes: Routes = [
  {
    path: '',
    component: BaseLayoutComponent,
    children: [
      {
        path: 'vehicle-dtc-list',
        component: VehicleDtcListComponent
      },
      {
        path: 'dtc-list',
        component: DtcListComponent,
      },
      {
        path: '',
        redirectTo: 'vehicle-dtc-list',
        pathMatch: 'full'
      }
    ]
  },
  {
      path: 'vehicle-tracking',
      loadChildren: () => import('../location-tracking/location-tracking.module').then(m => m.LocationTrackingModule),
  },
  {
      path: 'vehicle-profile',
      loadChildren: () => import('../vehicle-profile/vehicle-profile.module').then(m => m.VehicleProfileModule),
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RemoteDiagnosticsRoutingModule { }

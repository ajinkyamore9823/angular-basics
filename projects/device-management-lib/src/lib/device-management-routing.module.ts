import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DeviceListComponent } from './device-list/device-list.component';
import { VehicleListComponent } from './vehicle-list/vehicle-list.component';
import { NgxPermissionsGuard } from 'ngx-permissions';
import { BaseLayoutComponent } from './base-layout/base-layout.component';

const routes: Routes = [
  {
    path: '',
    component: BaseLayoutComponent,
    children: [
      {
        path: 'vehicle-list',
        component: VehicleListComponent
      },
      {
        path: 'device-list',
        component: DeviceListComponent,
      },
      {
        path: '',
        redirectTo: 'vehicle-list',
        pathMatch: 'full'
      }
    ]
  },
  // {
  //     path: 'vehicle-tracking',
  //     loadChildren: () => import('../location-tracking/location-tracking.module').then(m => m.LocationTrackingModule),
  // }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DeviceManagementRoutingModule { }

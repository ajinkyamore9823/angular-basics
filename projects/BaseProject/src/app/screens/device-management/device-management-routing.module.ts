import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DeviceListComponent } from './device-list/device-list.component';
import { VehicleListComponent } from './vehicle-list/vehicle-list.component';
import { TabsLayoutComponent } from './tabs-layout/tabs-layout.component';
import { NgxPermissionsGuard } from 'ngx-permissions';

const routes: Routes = [
  {
    path: '',
    component: TabsLayoutComponent,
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
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DeviceManagementRoutingModule { }

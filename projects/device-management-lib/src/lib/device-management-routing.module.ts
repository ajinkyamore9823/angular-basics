import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { BaseLayoutComponent } from './base-layout/base-layout.component';
import { NewDeviceScreenComponent } from './screens/new-device-screen/new-device-screen.component';
import { DeviceTypeScreenComponent } from './screens/device-type-screen/device-type-screen.component';


const routes = [
  {
      path: '', component: BaseLayoutComponent,
      children: [
          {
              path: 'new-device',
              component: NewDeviceScreenComponent, data: { breadcrumb: 'New Device' }
           },
          {
              path: 'device-type',
              component: DeviceTypeScreenComponent, data: { breadcrumb: 'Device Type' }
          },
          {
              path: '**',
              redirectTo: '/screens/device-mgmt/device-type',
              pathMath: 'full'

          },
      ]

  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DeviceManagementRoutingModule { }

import {
  NgModule
} from '@angular/core';
import {
  Routes,
  RouterModule
} from '@angular/router';
import {
  BaseLayoutComponent
} from './base-layout/base-layout.component';
import {
  SoftwareComponentListComponent
} from './software-component-list/software-component-list.component';
import {
  HardwareComponentListComponent
} from './hardware-component-list/hardware-component-list.component';
import {
  WritebackCommandListComponent
} from './writeback-command-list/writeback-command-list.component';
import {
  NewDeviceScreenComponent
} from './screens/new-device-screen/new-device-screen.component';
import {
  DeviceTypeScreenComponent
} from './screens/device-type-screen/device-type-screen.component';
import { VehicleListComponent } from './vehicle-list/vehicle-list.component';
import { DeviceListComponent } from './device-list/device-list.component';
import { DeviceStatusComponent } from './device-status/device-status.component';


const routes = [{
      path: '',
      component: BaseLayoutComponent,
      children: [{
          path: 'vehicle-list',
          component: VehicleListComponent
        },
        {
          path: 'new-device',
          component: NewDeviceScreenComponent,
          data: {
            breadcrumb: 'New Device'
          }
        },
        {
          path: 'device-type',
          component: DeviceTypeScreenComponent,
          data: {
            breadcrumb: 'Device Type'
          }
        },
        {
          path: 'device-list',
          component: DeviceListComponent,
        },
        {
          path: 'software-component-list',
          component: SoftwareComponentListComponent,
        },
        {
          path: 'hardware-component-list',
          component: HardwareComponentListComponent,
        },
        {
          path: 'writeback-commands-list',
          component: WritebackCommandListComponent,
        },
        {
          path: 'device-status-component',
          component: DeviceStatusComponent,
        },
        {
          path: '',
          redirectTo: 'vehicle-list',
          pathMatch: 'full'
        },
        {
          path: '**',
          redirectTo: '/screens/device-mgmt/device-type',
          pathMath: 'full'

        },
      ]
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DeviceManagementRoutingModule {}

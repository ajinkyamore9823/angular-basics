import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BaseLayoutComponent } from './base-layout/base-layout.component';
import { SoftwareComponentListComponent } from './screens/device-type/software-component-list/software-component-list.component';
import { HardwareComponentListComponent } from './screens/device-type/hardware-component-list/hardware-component-list.component';
import { WritebackCommandListComponent } from './screens/device-type/writeback-command-list/writeback-command-list.component';
import { NewDeviceScreenComponent } from './screens/device-type/new-device-screen/new-device-screen.component';
import { DeviceTypeScreenComponent } from './screens/device-type/device-type-screen/device-type-screen.component';
import { VehicleListComponent } from './vehicle-list/vehicle-list.component';
import { DeviceStatusComponent } from './device-status/device-status.component';
import { NewDeviceGroupScreenComponent } from './screens/device-group/new-device-group-screen/new-device-group-screen.component';
import { ViewDeviceGroupComponent } from './screens/device-group/view-device-group/view-device-group.component';
import { EditDeviceGroupScreenComponent } from './screens/device-group/edit-device-group-screen/edit-device-group-screen.component';
import { ViewDeviceMonitorScreenComponent } from './screens/device-monitoring/view-device-monitor-screen/view-device-monitor-screen.component';
import { DeviceMonEventHistComponent } from './screens/device-monitoring/device-mon-event-hist/device-mon-event-hist.component';
import { DeviceMonCmdHistComponent } from './screens/device-monitoring/device-mon-cmd-hist/device-mon-cmd-hist.component';


const routes = [{
      path: '',
      component: BaseLayoutComponent,
      children: [
        { path: 'vehicle-list', component: VehicleListComponent },
        { path: 'new-device', component: NewDeviceScreenComponent, data: { breadcrumb: 'New Device' } },
        { path: 'device-type', component: DeviceTypeScreenComponent, data: { breadcrumb: 'Device Type' } },
        { path: 'new-device-group', component: NewDeviceGroupScreenComponent },
        { path: 'edit-device-group', component: EditDeviceGroupScreenComponent },
        { path: 'view-device-group', component: ViewDeviceGroupComponent },
        { path: 'software-component-list', component: SoftwareComponentListComponent },
        { path: 'hardware-component-list', component: HardwareComponentListComponent },
        { path: 'writeback-commands-list', component: WritebackCommandListComponent },
        { path: 'device-status', component: DeviceStatusComponent },
        { path: 'view-device-monitoring', component: ViewDeviceMonitorScreenComponent },
        { path: 'device-mon-hwhist', component: DeviceMonEventHistComponent },
        { path: 'device-mon-cmdhist', component: DeviceMonCmdHistComponent },
        { path: '', redirectTo: 'vehicle-list', pathMatch: 'full' },
        { path: '**', redirectTo: '/screens/device-mgmt/device-type', pathMath: 'full' },
      ]
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DeviceManagementRoutingModule {}

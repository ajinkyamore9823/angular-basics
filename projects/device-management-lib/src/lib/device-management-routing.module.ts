import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SoftwareComponentListComponent } from './screens/device-type/software-component-list/software-component-list.component';
import { HardwareComponentListComponent } from './screens/device-type/hardware-component-list/hardware-component-list.component';
import { WritebackCommandListComponent } from './screens/device-type/writeback-command-list/writeback-command-list.component';
import { NewDeviceScreenComponent } from './screens/device-type/new-device-screen/new-device-screen.component';
import { DeviceTypeScreenComponent } from './screens/device-type/device-type-screen/device-type-screen.component';
import { NewDeviceGroupScreenComponent } from './screens/device-group/new-device-group-screen/new-device-group-screen.component';
import { ViewDeviceGroupComponent } from './screens/device-group/view-device-group/view-device-group.component';
import { EditDeviceGroupScreenComponent } from './screens/device-group/edit-device-group-screen/edit-device-group-screen.component';
import { ViewDeviceMonitorScreenComponent } from './screens/device-monitoring/view-device-monitor-screen/view-device-monitor-screen.component';
import { DeviceMessageComponent } from './screens/device-monitoring/device-message/device-message.component';
import { DeviceGroupListComponent } from './screens/device-monitoring/device-group-list/device-group-list.component';
import { EditDeviceTypeScreenComponent } from './screens/device-type/edit-device-type-screen/edit-device-type-screen.component';
import { DeviceStatusCodesComponent } from './screens/device-type/device-status-codes/device-status-codes.component';
import { EditableParameterComponent } from './screens/device-type/editable-parameter/editable-parameter.component';


const routes = [
  { path: 'new-device', component: NewDeviceScreenComponent },
  { path: 'device-type', component: DeviceTypeScreenComponent },
  { path: 'new-device-group', component: NewDeviceGroupScreenComponent },
  { path: 'edit-device-group', component: EditDeviceGroupScreenComponent },
  { path: 'view-device-group', component: ViewDeviceGroupComponent },
  { path: 'software-component-list', component: SoftwareComponentListComponent },
  { path: 'hardware-component-list', component: HardwareComponentListComponent },
  { path: 'writeback-commands-list', component: WritebackCommandListComponent },
  { path: 'device-status-codes', component: DeviceStatusCodesComponent},
  { path: 'editable-parameter', component: EditableParameterComponent},
  { path: 'view-device-monitoring', component: ViewDeviceMonitorScreenComponent },
  { path: 'device-message', component: DeviceMessageComponent},
  { path: 'device-groups-list', component: DeviceGroupListComponent},
  { path: 'edit-device-type', component: EditDeviceTypeScreenComponent},
  { path: '**', redirectTo: '/screens/device-mgmt/device-type', pathMath: 'full' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DeviceManagementRoutingModule {}

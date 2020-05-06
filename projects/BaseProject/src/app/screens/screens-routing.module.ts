import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LayoutComponent } from '../layout/layout/layout.component';
import { AuthenticationGuard} from 'authentication-lib';
import { NgxPermissionsGuard } from 'ngx-permissions';
import { AccessControlService } from 'access-control-lib';

const routes: Routes = [

  {
    path: 'screens',
    component: LayoutComponent,
    canActivate: [AuthenticationGuard],
    // canActivateChild: [NgxPermissionsGuard],
    data: {
      breadcrumb: ''
    },

    children: [
      {
        path: 'device-management',
        loadChildren: () => import('./device-management/device-management.module').then(m => m.DeviceManagementModule),
        data: {
          breadcrumb : 'Device Management',
          subTitle: 'Device Management',
          permissions: {
            only: AccessControlService.rolesAccessForScreen('deviceManagement')
          }
        },
      },
      {
        path: 'remote-diagnostics',
        loadChildren: () => import('./remote-diagnostics/remote-diagnostics.module').then(m => m.RemoteDiagnosticsModule),
        data: {
          breadcrumb : 'Remote Diagnostics',
          subTitle: 'Remote Diagnostics',
          permissions: {
            only: AccessControlService.rolesAccessForScreen('remoteDiagnostics')
          }
        }
      },
      {
          path: 'vehicle-tracking',
          loadChildren: () => import('./location-tracking/location-tracking.module').then(m => m.LocationTrackingModule),
      },
      {
        path: '',
        redirectTo: 'device-management',
        pathMatch: 'full'
      },
    ]
  },
  {
    path: '',
    redirectTo: 'screens',
    pathMatch: 'full'
  }


];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ScreensRoutingModule { }

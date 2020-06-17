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
    canActivateChild: [NgxPermissionsGuard],
    data: {
      breadcrumb: ''
    },

    children: [
      {
        path: 'dashboard',
        loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule),
        data: {
          breadcrumb : 'Dashboard',
          subTitle: 'Dashboard',
          permissions: {
            only: AccessControlService.rolesAccessForScreen('dashboard')
          }
        }
      },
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
        path: 'remote-diagnostic',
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
        path: 'ota-updates',
        loadChildren: () => import('./over-the-air-updates/over-the-air-updates.module').then(m => m.OverTheAirUpdatesModule),
        data: {
          breadcrumb : 'Over The Air Updates',
          subTitle: 'Over The Air Updates',
          permissions: {
            only: AccessControlService.rolesAccessForScreen('otaUpdates')
          }
        }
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

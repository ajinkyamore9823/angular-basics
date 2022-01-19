import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LayoutComponent } from '../layout/layout/layout.component';
import { AuthenticationGuard } from 'authentication-lib';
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
        path: 'dashboard',
        loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule),
        data: {
          breadcrumb: 'Dashboard',
          subTitle: 'Dashboard',
          // permissions: {
          //   only: AccessControlService.rolesAccessForScreen('deviceManagement')
          // }
        },
      },
      {
        path: 'user-mgmt',
        loadChildren: () => import('../user-management/user-management.module').then(m => m.UserManagementModule),
        data: {
          breadcrumb: 'Dashboard',
          subTitle: 'Dashboard',
          // permissions: {
          //   only: AccessControlService.rolesAccessForScreen('deviceManagement')
          // }
        },
      },
      {
        path: 'device-mgmt',
        loadChildren: () => import('../device-management/device-management.module').then(m => m.DeviceManagementModule),
        data: {
          breadcrumb: 'Dashboard',
          subTitle: 'Dashboard',
          // permissions: {
          //   only: AccessControlService.rolesAccessForScreen('deviceManagement')
          // }
        },
      },
      {
        path: 'role-mgmt',
        loadChildren: () => import('../role-management/role-management.module').then(m => m.RoleManagementModule),
        data: {
          breadcrumb: 'Dashboard',
          subTitle: 'Dashboard',
          // permissions: {
          //   only: AccessControlService.rolesAccessForScreen('deviceManagement')
          // }
        },
      },
      {
        path: '',
        redirectTo: 'user-mgmt',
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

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
    data: {
      breadcrumb: ''
    },
    children: [
      {
        path: 'dashboard',
        loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule),
        data: {
          breadcrumb: 'Dashboard',
          subTitle: 'Dashboard'
        },
      },
      // {
      //   path: 'user-mgmt',
      //   loadChildren: () => import('../user-management/user-management.module').then(m => m.UserManagementModule),
      //   data: {
      //     breadcrumb: 'Dashboard',
      //     subTitle: 'Dashboard'
      //   },
      // },
      {
        path: 'identity-and-governance',
        loadChildren: () => import('../user-management/user-management.module').then(m => m.UserManagementModule),
        data: {
          breadcrumb: 'Dashboard',
          subTitle: 'Dashboard'
        },
      },
      {
        path: 'remote-software-managements',
        loadChildren: () => import('../software-management/software-management.module').then(m => m.SoftwareManagementModule),
        data: {
          breadcrumb: 'Software Management',
          subTitle: 'Software Management'
        },
      },
      {
        path: 'remote-software-management',
        loadChildren: () => import('../campaign-management/campaign-management.module').then(m => m.CampaignManagementModule),
        data: {
          breadcrumb: 'Campaign Management',
          subTitle: 'Campaign Management'
        },
      },
      {
        path: 'software-packagenew',
        loadChildren: () => import('../software-packagenew/software-packagenew.module').then(m => m.SoftwarePackagenewModule),
        data: {
          breadcrumb: 'Software Management',
          subTitle: 'Software Management'
        },
      },
      {
        path: 'remote-software-management',
        loadChildren: () => import('../software-version/software-version.module').then(m => m.SoftwareVersionModule),
        data: {
          breadcrumb: 'Software Management',
          subTitle: 'Software Management'
        },
      },
      {
        path: 'remote-software-management',
        loadChildren: () => import('../package-management/package-management.module').then(m => m.PackageManagementModule),
        data: {
          breadcrumb: 'Software Management',
          subTitle: 'Software Management'
        },
      },
      {
        path: 'device-mgmt',
        loadChildren: () => import('../device-management/device-management.module').then(m => m.DeviceManagementModule),
        data: {
          breadcrumb: 'Dashboard',
          subTitle: 'Dashboard'
        },
      },
      {
        path: 'remote-software-management',
        loadChildren: () => import('../binary-upload/binary-upload.module').then(m => m.BinaryUploadModule),
        data: {
          breadcrumb: 'Software Management',
          subTitle: 'Software Management'
        },
      },
      {
        path: 'identity-and-governance',
        loadChildren: () => import('../role-management/role-management.module').then(m => m.RoleManagementModule),
        data: {
          breadcrumb: 'Dashboard',
          subTitle: 'Dashboard'
        },
      },
      {
        path: 'fleet-mgmt',
        loadChildren: () => import('../fleet-management/fleet-management.module').then(m => m.FleetManagementModule),
        data: {
          breadcrumb: 'Fleet Management',
          subTitle: 'Fleet Management'
        },
      },

      {
        path: 'driver-mgmt',
        loadChildren: () => import('../driver-management/driver-management.module').then(m => m.DriverManagementModule),
        data: {
          breadcrumb: 'Driver Management',
          subTitle: 'Driver Management'
        },
      },
      {
        path: 'vehicle-mgmt',
        loadChildren: () => import('../trip-management/trip-management.module').then(m => m.TripManagementModule),
        data: {
          breadcrumb: 'Trip Management',
          subTitle: 'Trip Management'
        },
      },
      {
        path: 'data-science',
        loadChildren: () => import('../trip-management/trip-management.module').then(m => m.TripManagementModule),
        data: {
          breadcrumb: 'Data Science',
          subTitle: 'Data Science'
        },
      },
      {
        path: 'trip-planning',
        loadChildren: () => import('../trip-planning/trip-planning.module').then(m => m.TripPlanningModule),
        data: {
          breadcrumb: 'Trip Planning',
          subTitle: 'Trip Planning'
        },
      },
      {
        path: 'driver-mgmt',
        loadChildren: () => import('../trip-planning/trip-planning.module').then(m => m.TripPlanningModule),
        data: {
          breadcrumb: 'Trip Planning',
          subTitle: 'Trip Planning'
        },
      },
      {
        path: 'program-management',
        loadChildren: () => import('../program-management/program-management.module').then(m => m.ProgramManagementModule),
        data: {
          breadcrumb: 'Trip Management',
          subTitle: 'Trip Management'
        },
      },

      {
        path: 'project-management',
        loadChildren: () => import('../project-management/project-management.module').then(m => m.ProjectManagementModule),
        data: {
          breadcrumb: 'Trip Management',
          subTitle: 'Trip Management'
        },
      },
      {
        path: 'charging-sessions',
        loadChildren: () => import('../charging-sessions/charging-sessions.module').then(m => m.ChargingSessionsModule),
        data: {
          breadcrumb: 'Charging Sessions',
          subTitle: 'Charging Sessions'
        },
      },
      {
        path: 'analytics',
        loadChildren: () => import('../certificate-management/certificate-management.module').then(m => m.CertificateManagementModule),
        data: {
          breadcrumb: 'Certificate Management',
          subTitle: 'Certificate Management'
        },
      },
      {
        path: 'device-mgmts',
        loadChildren: () => import('../certificate-management/certificate-management.module').then(m => m.CertificateManagementModule),
        data: {
          breadcrumb: 'Certificate Management',
          subTitle: 'Certificate Management'
        },
      },
      {
        path: 'analytics',
        loadChildren: () => import('../analytics/analytics.module').then(m => m.AnalyticsModule),
        data: {
          breadcrumb: 'Analytics',
          subTitle: 'Analytics'
        },
      },
      {
        path: 'data-logging',
        loadChildren: () => import('../data-logging/data-logging-poc.module').then(m => m.DataLoggingPocModule),
        data: {
          breadcrumb: 'Data Logging',
          subTitle: 'Data Logging'
        },
      },

      {
        path: '',
        redirectTo: 'dashboard',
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

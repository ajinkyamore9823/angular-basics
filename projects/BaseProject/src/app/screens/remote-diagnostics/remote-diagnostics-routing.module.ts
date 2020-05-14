import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { TabsLayoutComponent } from './tabs-layout/tabs-layout.component';
import { VehicleDtcListComponent } from './vehicle-dtc-list/vehicle-dtc-list.component';
import { DtcListComponent } from './dtc-list/dtc-list.component';


const routes: Routes = [
  {
    path: '',
    component: TabsLayoutComponent,
    children: [
      {
        path: 'vehicle-dtc-list',
        component: VehicleDtcListComponent
      },
      {
        path: 'dtc-list',
        component: DtcListComponent,
      },
      {
        path: '',
        redirectTo: 'vehicle-dtc-list',
        pathMatch: 'full'
      }
    ]
  },
  {
      path: 'vehicle-tracking',
      loadChildren: () => import('../location-tracking/location-tracking.module').then(m => m.LocationTrackingModule),
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RemoteDiagnosticsRoutingModule { }

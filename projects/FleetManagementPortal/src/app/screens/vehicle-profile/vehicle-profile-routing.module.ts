import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { BaseLayoutComponent } from './base-layout/base-layout.component';
import { VehicleActivityComponent } from './vehicle-activity/vehicle-activity.component';
import { VehicleOverviewComponent } from './vehicle-overview/vehicle-overview.component';


const routes: Routes = [
  {
    path: '',
    component: BaseLayoutComponent,
    children: [
      {
        path: 'vehicle-activity',
        component: VehicleActivityComponent
      },
      {
        path: 'vehicle-overview',
        component: VehicleOverviewComponent,
      },
      {
        path: '',
        redirectTo: 'vehicle-activity',
        pathMatch: 'full'
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class VehicleProfileRoutingModule { }

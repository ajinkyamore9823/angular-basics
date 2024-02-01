import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
// import { DashboardComponent } from  'common-lib';
import { FleetOverviewComponent }  from 'fleet-management-lib'


const routes: Routes = [

  {
    path: '',
    component: FleetOverviewComponent
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
exports: [RouterModule]
})
export class DashboardRoutingModule { }

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FleetDetailsComponent } from '../lib/screens/fleet-details/fleet-details.component';
import { FleetOverviewComponent } from '../lib/screens/fleet-overview/fleet-overview.component';

const routes: Routes = [
  { path: 'fleet-details', component: FleetDetailsComponent },
  { path: 'fleet-overview', component: FleetOverviewComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FleetManagementRoutingModule { }

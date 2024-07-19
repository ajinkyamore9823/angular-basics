import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FleetDetailsComponent } from '../lib/screens/fleet-details/fleet-details.component';
import { FleetOverviewComponent } from '../lib/screens/fleet-overview/fleet-overview.component';
import { roleAuthorityGuard } from 'common-lib';

const routes: Routes = [
  { path: 'fleet-details', component: FleetDetailsComponent },
  { path: 'fleet-overview', component: FleetOverviewComponent, canActivate:[roleAuthorityGuard], data: { screen: 'Fleet Dashboard' },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FleetManagementRoutingModule { }

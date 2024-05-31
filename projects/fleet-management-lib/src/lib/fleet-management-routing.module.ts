import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FleetDetailsComponent } from '../lib/screens/fleet-details/fleet-details.component';
import { FleetOverviewComponent } from '../lib/screens/fleet-overview/fleet-overview.component';
import { CampaignDashboardComponent } from './screens/campaign-dashboard/campaign-dashboard.component';

const routes: Routes = [
  { path: 'fleet-details', component: FleetDetailsComponent },
  { path: 'fleet-overview', component: FleetOverviewComponent },
  { path: 'campaign-dashboard', component: CampaignDashboardComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FleetManagementRoutingModule { }

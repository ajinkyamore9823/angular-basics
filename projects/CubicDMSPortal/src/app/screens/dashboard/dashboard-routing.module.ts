import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
// import { DashboardComponent } from  'common-lib';
import { FleetOverviewComponent } from 'fleet-management-lib';
import { CampaignDashboardComponent } from 'campaign-management-lib';
import { DashboardComponent } from '../dashboard/dashboard/dashboard.component'


const routes: Routes = [

  {
    path: '',
    component: (() => {
      const dashboardUrl = localStorage.getItem('dashboardUrl');
      if (dashboardUrl === '/screens/fleet-mgmt/fleet-overview') {
        return FleetOverviewComponent;
      } else if (dashboardUrl === '/screens/remote-software-management/campaign-dashboard') {
        return CampaignDashboardComponent
      } else {
        return FleetOverviewComponent;
      }
    })()
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }

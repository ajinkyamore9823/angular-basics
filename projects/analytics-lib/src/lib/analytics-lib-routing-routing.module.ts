import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsageBehaviourDashboardComponent } from './screens/usage-behaviour-dashboard/usage-behaviour-dashboard.component';
import { PathAnalysisComponent } from './screens/path-analysis/path-analysis.component';

const routes: Routes = [
  { path: 'usage-dashboard', component: UsageBehaviourDashboardComponent },
  { path: 'path-analysis', component: PathAnalysisComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AnalyticsLibRoutingRoutingModule { }

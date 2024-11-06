import { NgModule } from '@angular/core';
import { AnalyticsLibComponent } from './analytics-lib.component';
import { CommonModule } from '@angular/common';
import { CommonLibModule } from 'common-lib';
import { UsageBehaviourDashboardComponent } from './screens/usage-behaviour-dashboard/usage-behaviour-dashboard.component';
import { AnalyticsLibRoutingRoutingModule } from './analytics-lib-routing-routing.module';
import { PathAnalysisComponent } from './screens/path-analysis/path-analysis.component';
import {MatCardModule} from '@angular/material/card';



@NgModule({
  declarations: [
    AnalyticsLibComponent,
    UsageBehaviourDashboardComponent,
    PathAnalysisComponent
  ],
  imports: [
    CommonModule,
    CommonLibModule,
    AnalyticsLibRoutingRoutingModule,
    MatCardModule,
  ],
  exports: [
    AnalyticsLibComponent
  ]
})
export class AnalyticsLibModule { }

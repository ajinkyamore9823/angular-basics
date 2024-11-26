import { NgModule } from '@angular/core';
import { AnalyticsLibComponent } from './analytics-lib.component';
import { CommonModule } from '@angular/common';
import { CommonLibModule } from 'common-lib';
import { UsageBehaviourDashboardComponent } from './screens/usage-behaviour-dashboard/usage-behaviour-dashboard.component';
import { AnalyticsLibRoutingRoutingModule } from './analytics-lib-routing-routing.module';
import { PathAnalysisComponent } from './screens/path-analysis/path-analysis.component';
import { MatCardModule } from '@angular/material/card';
import { MatRadioModule } from '@angular/material/radio';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatMenuModule } from '@angular/material/menu';
import { MatCheckboxModule } from '@angular/material/checkbox';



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
    MatRadioModule,
    FormsModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatFormFieldModule,
    MatMenuModule,
    MatCheckboxModule
  ],
  exports: [
    AnalyticsLibComponent
  ]
})
export class AnalyticsLibModule { }

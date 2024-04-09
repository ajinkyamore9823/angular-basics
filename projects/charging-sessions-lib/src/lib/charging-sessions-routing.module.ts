import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { CheckPermissionGuard, UserAuthority } from 'common-lib';
import { ChargingSessionsComponent } from '../lib/screens/charging-sessions/charging-sessions.component'
import { GraphComponent } from '../lib/components/graph/graph.component';
import { SecondlevelviewComponent } from './screens/secondlevelview/secondlevelview.component';
import { SelectedTableContentComponent } from './screens/selected-table-content/selected-table-content.component';


const routes: Routes = [
  // Add your routes here
  { path: 'session-details', component: ChargingSessionsComponent },
  { path: 'first-level-analysis', component: SelectedTableContentComponent },
  { path: 'second-level-analysis', component: SecondlevelviewComponent },
];  


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
  ],
  exports: [RouterModule]
})
export class ChargingSessionsRoutingModule { }

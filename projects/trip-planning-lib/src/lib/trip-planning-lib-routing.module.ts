import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TripPlanningComponent } from './screens/trip-planning/trip-planning.component';

const routes: Routes = [
  { path: 'assign-trip', component: TripPlanningComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TripPlanningLibRoutingModule { }

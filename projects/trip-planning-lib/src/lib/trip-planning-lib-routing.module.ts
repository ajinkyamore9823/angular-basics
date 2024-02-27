import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TripPlanningComponent } from './screens/trip-planning/trip-planning.component';
import { DashboardPlannedTripComponent } from './screens/dashboard-planned-trip/dashboard-planned-trip.component';
import { TripAssignDriverComponent } from './screens/trip-assign-driver/trip-assign-driver.component';

const routes: Routes = [
  { path: 'assign-trip', component: TripPlanningComponent },
  { path: 'dashboard-planned-trip', component: DashboardPlannedTripComponent },
  { path: 'assign-driver', component: TripAssignDriverComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TripPlanningLibRoutingModule { }

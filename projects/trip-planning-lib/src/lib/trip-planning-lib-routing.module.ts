import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TripPlanningComponent } from './screens/trip-planning/trip-planning.component';
import { DashboardPlannedTripComponent } from './screens/dashboard-planned-trip/dashboard-planned-trip.component';
import { EditTripPlanningComponent } from './screens/edit-trip-planning/edit-trip-planning.component';
import { EditTripDetailsComponent } from './screens/edit-trip-details/edit-trip-details.component';
import { EditVehiclesDriverComponent } from'./screens/edit-vehicles-driver/edit-vehicles-driver.component';
import { ComponentsForReferenceComponent } from './components/components-for-reference/components-for-reference.component';
import { ScbTmsDashboardComponent } from './screens/SCB/scb-tms-dashboard/scb-tms-dashboard.component';
import { ScbCreateTripDetailsComponent } from './screens/SCB/scb-create-trip-details/scb-create-trip-details.component';
import { TrailerHealthSummaryComponent } from './screens/SCB/trailer-health-summary/trailer-health-summary.component';

const routes: Routes = [
  { path: 'assign-trip', component: TripPlanningComponent },
  { path: 'dashboard-planned-trip', component: DashboardPlannedTripComponent },
  { path: 'edit-trip-vehicle-details', component:  EditTripPlanningComponent},
  { path: 'edit-trip-details', component: EditTripDetailsComponent },
  { path: 'edit-vehicles-driver', component: EditVehiclesDriverComponent, },
  { path: 'reference-components', component: ComponentsForReferenceComponent },
  { path: 'tms-dashboard/:vin', component: ScbTmsDashboardComponent },
  { path: 'tms-create-trip-details/:vin/:tripId', component: ScbCreateTripDetailsComponent },
  { path: 'trailer-health-status', component: TrailerHealthSummaryComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TripPlanningLibRoutingModule { }

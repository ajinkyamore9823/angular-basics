import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TripPlanningComponent } from './screens/trip-planning/trip-planning.component';
import { DashboardPlannedTripComponent } from './screens/dashboard-planned-trip/dashboard-planned-trip.component';
import { TripAssignDriverComponent } from './screens/trip-assign-driver/trip-assign-driver.component';
import { EditTripPlanningComponent } from './screens/edit-trip-planning/edit-trip-planning.component';
import { EditTripDetailsComponent } from './screens/edit-trip-details/edit-trip-details.component';
import { EditVehiclesDriverComponent } from'./screens/edit-vehicles-driver/edit-vehicles-driver.component';
import { ComponentsForReferenceComponent } from './components/components-for-reference/components-for-reference.component';

const routes: Routes = [
  { path: 'assign-trip', component: TripPlanningComponent },
  { path: 'dashboard-planned-trip', component: DashboardPlannedTripComponent },
  { path: 'assign-driver', component: TripAssignDriverComponent },
  { path: 'edit-trip-vehicle-details', component:  EditTripPlanningComponent},
  { path: 'edit-trip-details', component:  EditTripDetailsComponent},
  { path: 'edit-vehicles-driver', component: EditVehiclesDriverComponent,},
  { path: 'reference-components', component: ComponentsForReferenceComponent}

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TripPlanningLibRoutingModule { }

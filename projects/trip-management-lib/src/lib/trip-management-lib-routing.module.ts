import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VehicleMonitoringComponent } from './screens/vehicle-monitoring/vehicle-monitoring.component';
import { GeofenceComponent } from './screens/geofence/geofence.component';
import { GeofenceCreateComponent } from './screens/geofence-create/geofence-create.component';
import { EditVehicleMonitoringComponent } from './components/edit-vehicle-monitoring/edit-vehicle-monitoring.component';
import { EditScheduleComponent } from './components/edit-schedule/edit-schedule.component';
import { TripDetailsComponent } from './screens/trip-details/trip-details.component';
import { FleetInsightsComponent } from './screens/fleet-insights/fleet-insights.component';
import { VehicleInsightsComponent } from './screens/vehicle-insights/vehicle-insights.component';
import { TripPlanningComponent } from './screens/trip-planning/trip-planning.component';
import { AddDataSetsComponent } from './screens/add-data-sets/add-data-sets.component';
import { ModelTrainingResultsComponent } from './screens/model-training-results/model-training-results.component';
import { EvBatteryComponent } from './screens/ev-battery/ev-battery.component';
import { LiIonBatteryComponent } from './screens/li-ion-battery/li-ion-battery.component';

const routes: Routes = [
  { path: 'vehicle-monitoring/:vin', component: VehicleMonitoringComponent },
  { path: 'vehicle-monitoring', component: VehicleMonitoringComponent },
  { path: 'vehicle-geofence', component: GeofenceComponent },
  { path: 'edit-schedule/:id', component: EditScheduleComponent },
  { path: 'geofence-create', component: GeofenceCreateComponent },
  { path: 'geofence-edit', component: GeofenceCreateComponent },
  { path: 'edit-vehicle-monitoring', component: EditVehicleMonitoringComponent },
  { path: 'trip-details', component: TripDetailsComponent },
  { path: 'battery-range-prediction', component: EvBatteryComponent },
  { path: 'battery-range-prediction/:tab', component: EvBatteryComponent },
  { path: 'li-ion-battery', component: LiIonBatteryComponent },
  { path: 'li-ion-battery/:tab', component: LiIonBatteryComponent },
  { path: 'fleet-insights', component: FleetInsightsComponent },
  { path: 'vehicle-insights', component: VehicleInsightsComponent },
  { path: 'vehicle-insights/:vin', component: VehicleInsightsComponent },
  { path: 'trip-planning', component: TripPlanningComponent },
  { path: 'add-data-sets/:algorithm', component:AddDataSetsComponent},
  { path: 'model-training-results', component:ModelTrainingResultsComponent},

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TripManagementLibRoutingModule { }

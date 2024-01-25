import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VehicleMonitoringComponent } from './screens/vehicle-monitoring/vehicle-monitoring.component';
import { GeofenceComponent } from './screens/geofence/geofence.component';
import { GeofenceCreateComponent } from './screens/geofence-create/geofence-create.component';
import { EditVehicleMonitoringComponent } from './components/edit-vehicle-monitoring/edit-vehicle-monitoring.component';
import { EditScheduleComponent } from './components/edit-schedule/edit-schedule.component';
import { TripDetailsComponent } from './screens/trip-details/trip-details.component';
import { BatteryRangePredicitionComponent } from './screens/battery-range-predicition/battery-range-predicition.component';
import { FleetInsightsComponent } from './screens/fleet-insights/fleet-insights.component';
import { VehicleInsightsComponent } from './screens/vehicle-insights/vehicle-insights.component';
import { DataSetsListComponent } from './screens/data-sets-list/data-sets-list.component';
import { AddDataSetsComponent } from './screens/add-data-sets/add-data-sets.component';
import { TrainModelBatteryComponent } from './screens/train-model-battery/train-model-battery.component';
import { ModelTrainingResultsComponent } from './screens/model-training-results/model-training-results.component';
import { EvBatteryComponent } from './screens/ev-battery/ev-battery.component';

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

  { path: 'fleet-insights', component: FleetInsightsComponent },
  { path: 'vehicle-insights', component: VehicleInsightsComponent },
  { path: 'vehicle-insights/:vin', component: VehicleInsightsComponent },
  { path: 'data-sets-list/:algorithm', component: DataSetsListComponent},
  { path: 'add-data-sets/:algorithm', component:AddDataSetsComponent},
  { path: 'train-model-battery', component:TrainModelBatteryComponent},
  { path: 'model-training-results', component:ModelTrainingResultsComponent},

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TripManagementLibRoutingModule { }

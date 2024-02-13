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
import { CheckPermissionGuard, UserAuthority } from 'common-lib';

const routes: Routes = [
  { path: 'vehicle-monitoring/:vin', component: VehicleMonitoringComponent },
  { path: 'vehicle-monitoring', component: VehicleMonitoringComponent },
  { path: 'vehicle-geofence', component: GeofenceComponent },
  { path: 'edit-schedule/:id', component: EditScheduleComponent },
  { path: 'geofence-create', component: GeofenceCreateComponent, data:{requiredPermission:UserAuthority.GEOFENCE.CREATE_GEOFENCE_CONFIG}, canActivate:[CheckPermissionGuard] },
  { path: 'geofence-edit', component: GeofenceCreateComponent,data:{requiredPermission:UserAuthority.GEOFENCE.UPDATE_GEOFENCE_CONFIG  }, canActivate:[CheckPermissionGuard] },
  { path: 'edit-vehicle-monitoring', component: EditVehicleMonitoringComponent },
  { path: 'trip-details', component: TripDetailsComponent },
  { path: 'battery-range-prediction', component: BatteryRangePredicitionComponent },
  { path: 'fleet-insights', component: FleetInsightsComponent },
  { path: 'vehicle-insights', component: VehicleInsightsComponent },
  { path: 'vehicle-insights/:vin', component: VehicleInsightsComponent },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TripManagementLibRoutingModule { }

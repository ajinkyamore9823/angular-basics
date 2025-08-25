import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { TripManagementLibComponent } from './trip-management-lib.component';
import { VehicleMonitoringComponent } from './screens/vehicle-monitoring/vehicle-monitoring.component';
import { CommonModule } from '@angular/common';
import { TripManagementLibRoutingModule } from './trip-management-lib-routing.module';
import { CommonLibModule } from 'common-lib';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { ConfirmationPopupComponent } from './components/confirmation-popup/confirmation-popup.component';
import { SuccessPopupComponent } from './components/success-popup/success-popup.component';
import { MatButtonModule } from '@angular/material/button';
import { RxStompService } from './service/rx-stomp.service';
import { rxStompServiceFactory } from './service/rx-stomp-service-factory';
import { GeofenceComponent } from './screens/geofence/geofence.component';
import { DataTableComponent } from './components/data-table/data-table.component';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { UiSwitchModule } from 'ngx-ui-switch';
import { GeofenceCreateComponent } from './screens/geofence-create/geofence-create.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatStepperModule} from '@angular/material/stepper';
import {MatSelectModule} from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatSliderModule} from '@angular/material/slider';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { MatDialogModule } from '@angular/material/dialog';
import { EditVehicleMonitoringComponent } from './components/edit-vehicle-monitoring/edit-vehicle-monitoring.component';
import { EditScheduleComponent } from './components/edit-schedule/edit-schedule.component';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { TripDetailsComponent } from './screens/trip-details/trip-details.component';
import { BatteryRangePredicitionComponent } from './screens/battery-range-predicition/battery-range-predicition.component';
import { SlotBookingPopupComponent } from './components/slot-booking-popup/slot-booking-popup.component';
import { MatRadioModule } from '@angular/material/radio';
import { SlotBookedPopupComponent } from './components/slot-booked-popup/slot-booked-popup.component';
import { FleetInsightsComponent } from './screens/fleet-insights/fleet-insights.component';
import { VehicleInsightsComponent } from './screens/vehicle-insights/vehicle-insights.component';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { AddDataSetsComponent } from './screens/add-data-sets/add-data-sets.component';
import { UploadFilesComponent } from './components/upload-files/upload-files.component';
import { MatChipsModule } from '@angular/material/chips';
import { TrainModelBatteryComponent } from './screens/train-model-battery/train-model-battery.component';
import { ModelTrainingStatusComponent } from './screens/model-training-status/model-training-status.component';
import { EvBatteryComponent } from './screens/ev-battery/ev-battery.component';
import { DataManagementComponent } from './screens/data-management/data-management.component';
import { LiIonBatteryComponent } from './screens/li-ion-battery/li-ion-battery.component';
import { ModelListComponent } from './screens/model-list/model-list.component';
import { DataTransferService } from './service/data-transfer.service';
import { ElectricPowerSteeringComponent } from './screens/electric-power-steering/electric-power-steering.component';
import { EpsDataManagementComponent } from './screens/eps-data-management/eps-data-management.component';
import { EpsUploadDataComponent } from './screens/eps-upload-data/eps-upload-data.component';
import { EpsExploratoryAnalysisComponent } from './screens/eps-exploratory-analysis/eps-exploratory-analysis.component';
import { EpsPredictionGraphsComponent } from './screens/eps-prediction-graphs/eps-prediction-graphs.component';
import { EpsModelTrainingComponent } from './screens/eps-model-training/eps-model-training.component';
import { EpsStatusComponent } from './screens/eps-status/eps-status.component';
import { HideExtensionPipe } from './pipes/hide-extension.pipe';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';
import { MatMenuModule } from '@angular/material/menu';
import { NgbModule, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { VehicleComponentListComponent } from './screens/vehicle-component-list/vehicle-component-list.component';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { DownloadPopupComponent } from './components/download-popup/download-popup.component';
import { DigitalTwinComponent } from './screens/digital-twin/digital-twin.component';
import { CarImageComponentComponent } from './screens/digital-twin/car-image-component/car-image-component.component';
import { NgToggleModule } from 'ng-toggle-button';
import { VehicleTireRulComponent } from './screens/vehicle-component-list-graphs-component/vehicle-tire-rul/vehicle-tire-rul.component';
import { VehicleComponentMainPageComponent } from './screens/vehicle-component-list-graphs-component/vehicle-component-main-page/vehicle-component-main-page.component';
import { VehicleLiionBatteryRulComponent } from './screens/vehicle-component-list-graphs-component/vehicle-liion-battery-rul/vehicle-liion-battery-rul.component';
import { VehicleEngineOilGasolineRulComponent } from './screens/vehicle-component-list-graphs-component/vehicle-engine-oil-gasoline-rul/vehicle-engine-oil-gasoline-rul.component';
import { VehicleEngineOilDieselRulComponent } from './screens/vehicle-component-list-graphs-component/vehicle-engine-oil-diesel-rul/vehicle-engine-oil-diesel-rul.component';
import { ChartDataManipulationService } from './service/chart-data-manipulation.service';
import { ScbTripsComponent } from './screens/SCB/scb-trips/scb-trips.component';
import { T2FPopupComponent } from './components/T2F-popup/T2F-popup.component';

/*
    // jscpd:ignore-start
  */
export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

@NgModule({
  declarations: [
    TripManagementLibComponent,
    VehicleMonitoringComponent,
    ConfirmationPopupComponent,
    SuccessPopupComponent,
    GeofenceComponent,
    DataTableComponent,
    GeofenceCreateComponent,
    EditVehicleMonitoringComponent,
    EditScheduleComponent,
    TripDetailsComponent,
    BatteryRangePredicitionComponent,
    FleetInsightsComponent,
    VehicleInsightsComponent,
    AddDataSetsComponent,
    UploadFilesComponent,
    TrainModelBatteryComponent,
    SlotBookingPopupComponent,
    SlotBookedPopupComponent,
    ModelTrainingStatusComponent,
    EvBatteryComponent,
    DataManagementComponent,
    LiIonBatteryComponent,
    ModelListComponent,
    ElectricPowerSteeringComponent,
    EpsDataManagementComponent,
    EpsUploadDataComponent,
    EpsExploratoryAnalysisComponent,
    EpsPredictionGraphsComponent,
    EpsModelTrainingComponent,
    EpsStatusComponent,
    HideExtensionPipe,
    VehicleComponentListComponent,
    DownloadPopupComponent,
    T2FPopupComponent,
    DigitalTwinComponent,
    CarImageComponentComponent,
    VehicleTireRulComponent,
    VehicleComponentMainPageComponent,
    VehicleLiionBatteryRulComponent,
    VehicleEngineOilGasolineRulComponent,
    VehicleEngineOilDieselRulComponent,
    ScbTripsComponent
  ],
  imports: [
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    CommonModule,
    TripManagementLibRoutingModule,
    CommonLibModule,
    MatIconModule,
    MatTableModule,
    MatSidenavModule,
    MatListModule,
    NgxChartsModule,
    MatButtonModule,
    UiSwitchModule,
    FormsModule,
    ReactiveFormsModule,
    MatStepperModule,
    MatSelectModule,
    MatFormFieldModule,
    MatInputModule,
    MatSliderModule,
    MatCheckboxModule,
    MatDialogModule,
    MatChipsModule,
    MatSlideToggleModule,
    MatButtonToggleModule,
    MatRadioModule,
    MatMenuModule,
    NgbModule,
    MatProgressBarModule,
    NgToggleModule,
    NgxDatatableModule.forRoot({
      messages: {
        emptyMessage: '', // Message to show when array is presented, but contains no values
        totalMessage: 'total', // Footer total message
        selectedMessage: 'selected' // Footer selected message
      }
    }),
  ],
  exports: [
    TripManagementLibComponent
  ],
  providers: [
    {
      provide: RxStompService,
      useFactory: rxStompServiceFactory,
    },
    DataTransferService,
    ChartDataManipulationService
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class TripManagementLibModule { }
/*
    // jscpd:ignore-end
  */
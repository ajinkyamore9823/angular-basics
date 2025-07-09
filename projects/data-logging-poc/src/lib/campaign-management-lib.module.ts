import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { CommonLibModule } from 'common-lib';
import { CampaignManagementLibComponent } from './campaign-management-lib.component';
import { PackageManagementRoutingModule } from './campaign-management-lib.routing';
import { CampaignDetailsScreenComponent } from './components/screens/config-table-campaign/campaign-details-screen/campaign-details-screen.component';
import { NewCampaignScreenComponent } from './components/screens/config-table-campaign/new-campaign-screen/new-campaign-screen.component';
import { ConfigTableComponent } from './components/shared/config-table/config-table.component';
import { ConfigTableViewComponent } from './components/screens/config-table/config-table-view/config-table-view.component';
import { ConfigTableDetailsComponent } from './components/screens/config-table/config-table-details/config-table-details.component';
import { UploadTablePackagesComponent } from './components/screens/config-table/upload-table-packages/upload-table-packages.component';
import { SharedTableComponent } from './components/shared-table/shared-table.component';
import { CampaignListScreenComponent } from './components/screens/config-table-campaign/campaign-list-screen/campaign-list-screen.component';
import { MatRadioModule } from '@angular/material/radio';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { CreateCampaignPopupComponent } from './components/shared/create-campaign-popup/create-campaign-popup.component';
import { SoftwareCampaignDetailsScreenComponent } from './components/screens/software-campaign/software-campaign-details-screen/software-campaign-details-screen.component';
import { SoftwareCampaignListScreenComponent } from './components/screens/software-campaign/software-campaign-list-screen/software-campaign-list-screen.component';
import { SoftwareNewCampaignScreenComponent } from './components/screens/software-campaign/software-new-campaign-screen/software-new-campaign-screen.component';
import { MultipleSelectionPopupComponent } from './components/shared/multiple-selection-popup/multiple-selection-popup.component';
import { MatSelect } from '@angular/material/select';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { CreateSoftwareCampaignComponent } from './components/screens/software-campaign/create-software-campaign/create-software-campaign.component';
import { BatchCampaignDetailsScreenComponent } from './components/screens/batch-campaign-details-screen/batch-campaign-details-screen.component';
import { MatStepperModule } from '@angular/material/stepper';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RxStompService } from './components/services/rx-stomp.service';
import { rxStompServiceFactory } from './components/services/rx-stomp-service-factory';
import { WebSocketServiceService } from './components/services/web-socket-service.service';
import { AssetUrlPipe } from './pipes/asseturl.pipe';
import { CreateConfigurationCampaignComponent } from './components/screens/config-table-campaign/new-campaign-screen/create-configuration-campaign/create-configuration-campaign.component';
import { AccordianTableComponent } from './components/shared/accordian-table/accordian-table.component';
import { OtaSoftwareTcuComponent } from './components/screens/ota-software-tcu/ota-software-tcu.component';
import { MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { DataTableComponent, FilterByPipe } from './components/shared/data-table/data-table.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { VehicleMonitoringComponent } from './components/screens/vehicle-monitoring/vehicle-monitoring.component';
import { SuccessPopupComponent } from './components/success-popup/success-popup.component';
import { SlotBookedPopupComponent } from './components/slot-booked-popup/slot-booked-popup.component';
import { SlotBookingPopupComponent } from './components/slot-booking-popup/slot-booking-popup.component';
import { NgxDaterangepickerMd } from 'ngx-daterangepicker-material';
import { HighchartsChartModule } from 'highcharts-angular';
import { DataTableNewComponent } from './components/data-table-new/data-table-new.component';
import { KpitButtonComponent } from './ECU/common/kpit-button/kpit-button.component';
import { KpitCardComponent } from './ECU/common/kpit-card/kpit-card.component';
import { KpitInputComponent } from './ECU/common/kpit-input/kpit-input.component';
import { KpitSelectComponent } from './ECU/common/kpit-select/kpit-select.component';
import { KpitToastComponent } from './ECU/common/kpit-toast/kpit-toast.component';
import { KpitTooltipComponent } from './ECU/common/kpit-tooltip/kpit-tooltip.component';
import { ConfigAuthFeatureDetailComponent } from './ECU/pages/config-auth-feature-detail/config-auth-feature-detail.component';
import { ConfigAuthoringComponent } from './ECU/pages/config-authoring/config-authoring.component';
import { ConfigDefinitionComponent } from './ECU/pages/config-definition/config-definition/config-definition.component';
import { ConfigurationComponent } from './ECU/pages/configuration/configuration.component';
import { ExportOptionComponent } from './ECU/pages/export/export-option/export-option.component';
import { ExportConfigurationComponent } from './ECU/pages/export/export-configuration/export-configuration.component';
import { ToolSettingComponent } from './ECU/pages/tool-setting/tool-setting.component';
import { AssetUrlPipeStandalone } from './ECU/Pipe/asset-url.pipe';
import { ConfigDataService } from './ECU/services/config-data.service';
import { HttpRequestInterceptor } from './ECU/services/api.interceptor';
import { AzureStorageService } from './ECU/services/azure-storage.service';
import { CacheService } from './ECU/services/cache.service';
import { CommonService } from './ECU/services/common.service';
import { CryptoService } from './ECU/services/crypto.service';
import { ConfigurationService } from './ECU/services/configuration.service';
import { DefinitionService } from './ECU/services/definition.service';
import { IdleService } from './ECU/services/idle.service';
import { LoadingService } from './ECU/services/loading.service';
import { ModalService } from './ECU/services/modal.service';
import { PermissionValidationService } from './ECU/services/permission-validation.service';
import { RestService } from './ECU/services/rest.service';
import { StorageService } from './ECU/services/storage.service';
import { ToastService } from './ECU/services/toast.service';
import { TranslationService } from './ECU/services/translation.service';
import { IndexComponent } from './ECU/index/index.component';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { SignalChartComponent } from './components/screens/signal-chart/signal-chart.component';
import { NgxSpinnerModule } from 'ngx-spinner';
import { MatButtonToggleModule } from '@angular/material/button-toggle';


export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

@NgModule({
  declarations: [
    AssetUrlPipe,
    CampaignManagementLibComponent,
    CampaignDetailsScreenComponent,
    NewCampaignScreenComponent,
    ConfigTableComponent,
    CampaignListScreenComponent,
    CreateCampaignPopupComponent,
    ConfigTableViewComponent,
    ConfigTableDetailsComponent,
    UploadTablePackagesComponent,
    SharedTableComponent,
    CampaignListScreenComponent,
    SoftwareCampaignDetailsScreenComponent,
    SoftwareCampaignListScreenComponent,
    SoftwareNewCampaignScreenComponent,
    MultipleSelectionPopupComponent,
    CreateSoftwareCampaignComponent,
    BatchCampaignDetailsScreenComponent,
    CreateConfigurationCampaignComponent,
    AccordianTableComponent,
    OtaSoftwareTcuComponent,
    DataTableComponent,
    FilterByPipe,
    VehicleMonitoringComponent,
    SuccessPopupComponent,
    SlotBookedPopupComponent,
    SlotBookingPopupComponent,
    DataTableNewComponent,
    SignalChartComponent
  ],
  imports: [
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    NgxDaterangepickerMd.forRoot(),
    // HighchartsChartModule,
    CommonModule,
    PackageManagementRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    CommonLibModule,
    MatTableModule,
    MatIconModule,
    MatRadioModule,
    MatCardModule,
    MatDividerModule,
    MatCheckboxModule,
    MatSidenavModule,
    MatToolbarModule,
    MatButtonModule,
    MatMenuModule,
    MatStepperModule,
    MatTooltipModule,
    MatTableModule,
    MatSortModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    NgbModule,
    KpitButtonComponent,
    KpitCardComponent,
    KpitInputComponent,
    KpitSelectComponent,
    KpitToastComponent,
    KpitTooltipComponent,
    ConfigAuthFeatureDetailComponent,
    ConfigAuthoringComponent,
    ConfigDefinitionComponent,
    ConfigurationComponent,
    ExportOptionComponent,
    ExportConfigurationComponent,
    ToolSettingComponent,
    AssetUrlPipeStandalone,
    IndexComponent,
    NgxSpinnerModule,
    MatButtonToggleModule
  ],
  exports: [
    CampaignManagementLibComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [
    MatSelect,
    WebSocketServiceService,
    {
      provide: RxStompService,
      useFactory: rxStompServiceFactory,
    },
    ConfigDataService,
    AssetUrlPipeStandalone,
    HttpRequestInterceptor,
    AzureStorageService,
    CacheService,
    CommonService,
    CryptoService,
    ConfigurationService,
    DefinitionService,
    IdleService,
    LoadingService,
    ModalService,
    PermissionValidationService,
    RestService,
    StorageService,
    ToastService,
    TranslationService
  ]
})
export class CampaignManagementLibModule {
  constructor(private configDataService: ConfigDataService) {
    configDataService.getData();
  }
}

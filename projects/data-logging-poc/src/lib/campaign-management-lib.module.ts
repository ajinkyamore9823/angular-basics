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
import {MatCardModule} from '@angular/material/card';
import {MatDividerModule} from '@angular/material/divider';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { CreateCampaignPopupComponent } from './components/shared/create-campaign-popup/create-campaign-popup.component';
import { SoftwareCampaignDetailsScreenComponent } from './components/screens/software-campaign/software-campaign-details-screen/software-campaign-details-screen.component';
import { SoftwareCampaignListScreenComponent } from './components/screens/software-campaign/software-campaign-list-screen/software-campaign-list-screen.component';
import { SoftwareNewCampaignScreenComponent } from './components/screens/software-campaign/software-new-campaign-screen/software-new-campaign-screen.component';
import { MultipleSelectionPopupComponent } from './components/shared/multiple-selection-popup/multiple-selection-popup.component';
import { MatSelect } from '@angular/material/select';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatToolbarModule} from '@angular/material/toolbar';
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
    DataTableNewComponent
  ],
  imports: [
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
  ],
  exports: [
    CampaignManagementLibComponent
  ],
     schemas: [CUSTOM_ELEMENTS_SCHEMA],
     providers: [MatSelect, WebSocketServiceService,
      {
        provide: RxStompService,
        useFactory: rxStompServiceFactory,
      } ]
})
export class CampaignManagementLibModule { }

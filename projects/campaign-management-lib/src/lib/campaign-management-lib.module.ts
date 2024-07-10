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
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}
import { CampaignDashboardComponent } from './components/screens/campaign-dashboard/campaign-dashboard.component';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { NgbModule, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CampaignChangeConfirmationPopupComponent } from './components/popups/campaign-change-confirmation-popup/campaign-change-confirmation-popup.component';
import { CampaignChangeSuccessPopupComponent } from './components/popups/campaign-change-success-popup/campaign-change-success-popup.component';
import { CampaignChangeErrorPopupComponent } from './components/popups/campaign-change-error-popup/campaign-change-error-popup.component';
import { CampaignConfirmationPopupComponent } from './components/popups/campaign-confirmation-popup/campaign-confirmation-popup.component';
import { NewCampaignPopupComponent } from './components/popups/new-campaign-popup/new-campaign-popup.component';

@NgModule({
  declarations: [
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
    CampaignDashboardComponent,
    CampaignChangeConfirmationPopupComponent,
    CampaignChangeSuccessPopupComponent,
    CampaignChangeErrorPopupComponent,
    CampaignConfirmationPopupComponent,
    NewCampaignPopupComponent,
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
    NgxDatatableModule,
    NgbModule,
    NgbTooltipModule,
    MatDialogModule

  ],
  exports: [
    CampaignManagementLibComponent,
    CampaignDashboardComponent
  ],
     schemas: [CUSTOM_ELEMENTS_SCHEMA],
     providers: [MatSelect, WebSocketServiceService,
      {
        provide: RxStompService,
        useFactory: rxStompServiceFactory,
      } ]
})
export class CampaignManagementLibModule { }

import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { CommonLibModule } from 'common-lib';
import { CampaignManagementLibComponent } from './campaign-management-lib.component';
import { PackageManagementRoutingModule } from './campaign-management-lib.routing';
import { CampaignDetailsScreenComponent } from './components/screens/campaign-details-screen/campaign-details-screen.component';
import { NewCampaignScreenComponent } from './components/screens/new-campaign-screen/new-campaign-screen.component';
import { ConfigTableComponent } from './components/shared/config-table/config-table.component';
import { ConfigTableViewComponent } from './components/screens/config-table/config-table-view/config-table-view.component';
import { ConfigTableDetailsComponent } from './components/screens/config-table/config-table-details/config-table-details.component';
import { UploadTablePackagesComponent } from './components/screens/config-table/upload-table-packages/upload-table-packages.component';
import { SharedTableComponent } from './components/shared-table/shared-table.component';
import { CampaignListScreenComponent } from './components/screens/campaign-list-screen/campaign-list-screen.component';
import { MatRadioModule } from '@angular/material/radio';
import {MatCardModule} from '@angular/material/card';
import {MatDividerModule} from '@angular/material/divider';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { CreateCampaignPopupComponent } from './components/shared/create-campaign-popup/create-campaign-popup.component';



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
    CampaignListScreenComponent
  ],
  imports: [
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
    MatCheckboxModule
  ],
  exports: [
    CampaignManagementLibComponent
  ],
     schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CampaignManagementLibModule { }

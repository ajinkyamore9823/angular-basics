import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { CommonLibModule } from 'common-lib';
import { CampaignManagementLibComponent } from './campaign-management-lib.component';
import { PackageManagementRoutingModule } from './campaign-management-lib.routing';
import { CampaignDetailsScreenComponent } from './components/screens/campaign-details-screen/campaign-details-screen.component';



@NgModule({
  declarations: [
    CampaignManagementLibComponent,
    CampaignDetailsScreenComponent
  ],
  imports: [
    CommonModule,
    PackageManagementRoutingModule,
     FormsModule,
    ReactiveFormsModule,
    CommonModule,
    CommonLibModule,
    MatTableModule,
    MatIconModule
  ],
  exports: [
    CampaignManagementLibComponent
  ],
     schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CampaignManagementLibModule { }

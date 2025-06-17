import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChargingSessionsLibModule } from 'charging-sessions-lib';
import { CampaignManagementLibModule } from 'projects/data-logging-poc/src/public-api';
// import { CampaignManagementLibModule } from 'campaign-management-lib';



@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    CampaignManagementLibModule
  ]
})
export class DataLoggingPocModule { }

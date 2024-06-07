import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { FleetManagementLibComponent } from './fleet-management-lib.component';
import { FleetDetailsComponent } from './screens/fleet-details/fleet-details.component';
import { FleetManagementRoutingModule } from './fleet-management-routing.module';
import { CommonModule } from '@angular/common';
import { CommonLibModule } from 'common-lib';
import { FleetOverviewComponent } from './screens/fleet-overview/fleet-overview.component';
import { MatIconModule } from '@angular/material/icon';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { ConfirmationPopupComponent } from './components/confirmation-popup/confirmation-popup.component';
import { SuccessPopupComponent } from './components/success-popup/success-popup.component';
import { DeviceMessageComponent } from './screens/device-message/device-message.component';
import { FleetDashboardComponent } from './screens/fleet-dashboard/fleet-dashboard.component';
import { CampaignDashboardComponent } from './screens/campaign-dashboard/campaign-dashboard.component'
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { FormsModule } from '@angular/forms';
import { MatTooltipModule} from '@angular/material/tooltip';
import { MatMenuModule } from '@angular/material/menu';
import { NgbModule, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';


@NgModule({
  declarations: [
    FleetManagementLibComponent,
    FleetDetailsComponent,
    FleetOverviewComponent,
    ConfirmationPopupComponent,
    SuccessPopupComponent,
    DeviceMessageComponent,
    FleetDashboardComponent,
    CampaignDashboardComponent
  ],
  imports: [
    CommonModule,
    FleetManagementRoutingModule,
    CommonLibModule,
    MatIconModule,
    NgxChartsModule,
    NgxDatatableModule,
    FormsModule,
    MatTooltipModule,
    MatMenuModule,
    NgbModule,
    NgbTooltipModule
  ],
  exports: [
    FleetManagementLibComponent,
    FleetOverviewComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class FleetManagementLibModule { }

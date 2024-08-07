/*
    // jscpd:ignore-start
  */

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
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';


export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}
@NgModule({
  declarations: [
    FleetManagementLibComponent,
    FleetDetailsComponent,
    FleetOverviewComponent,
    ConfirmationPopupComponent,
    SuccessPopupComponent,
    DeviceMessageComponent,
    FleetDashboardComponent,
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
    FleetManagementRoutingModule,
    CommonLibModule,
    MatIconModule,
    NgxChartsModule,
  ],
  exports: [
    FleetManagementLibComponent,
    FleetOverviewComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class FleetManagementLibModule { }
/*
    // jscpd:ignore-end
  */
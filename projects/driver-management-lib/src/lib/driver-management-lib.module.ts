import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { DriverManagementLibComponent } from './driver-management-lib.component';
import { DriverDetailsScreenComponent } from './screens/driver-details-screen/driver-details-screen.component';
import { CommonModule } from '@angular/common';
import { DriverManagementRoutingModule } from './driver-management-lib.routing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatRadioModule } from '@angular/material/radio';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatTabsModule } from '@angular/material/tabs';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { CommonLibModule } from 'common-lib';
// import { NgxOrgChartModule } from 'ngx-org-chart';
import { DriverScoreBreakupComponent } from './screens/driver-score-breakup/driver-score-breakup.component';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { DriverDetailsFeatureTabsComponent } from './components/driver-details-feature-tabs/driver-details-feature-tabs.component';
import { MatTableModule } from '@angular/material/table';
import { FaultsDetailsComponent } from './screens/faults-details/faults-details.component';
import { AlertDetailsScreenComponent } from './screens/alert-details-screen/alert-details-screen.component';
import { VehiclesUsedScreenComponent } from './screens/vehicles-used-screen/vehicles-used-screen.component';
import { TripsDetailsScreenComponent } from './screens/trips-details-screen/trips-details-screen.component';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';
/*
    // jscpd:ignore-start
  */
export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}


@NgModule({
  declarations: [
    DriverManagementLibComponent,
    DriverDetailsScreenComponent,
    DriverScoreBreakupComponent,
    FaultsDetailsComponent,
    DriverDetailsFeatureTabsComponent,
    AlertDetailsScreenComponent,
    VehiclesUsedScreenComponent,
    TripsDetailsScreenComponent,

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
    DriverManagementRoutingModule,
    MatTabsModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    FormsModule,
    ReactiveFormsModule,
    // NgxOrgChartModule,
    MatDialogModule,
    MatCheckboxModule,
    MatRadioModule,
    MatMenuModule,
    CommonLibModule,
    MatDividerModule,
    NgbModule,
    NgxDatatableModule,
    MatSidenavModule,
    NgxChartsModule,
    MatTableModule
  ],
  exports: [
    DriverManagementLibComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DriverManagementLibModule { }
/*
    // jscpd:ignore-end
  */
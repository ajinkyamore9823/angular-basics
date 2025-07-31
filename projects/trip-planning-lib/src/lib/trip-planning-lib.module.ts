import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { TripPlanningLibComponent } from './trip-planning-lib.component';
import { CommonModule } from '@angular/common';
import { CommonLibModule } from 'common-lib';
import { TripPlanningLibRoutingModule } from './trip-planning-lib-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatDialogModule } from '@angular/material/dialog';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatListModule } from '@angular/material/list';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSliderModule } from '@angular/material/slider';
import { MatStepperModule } from '@angular/material/stepper';
import { MatTableModule } from '@angular/material/table';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { UiSwitchModule } from 'ngx-ui-switch';
import { TripPlanningComponent } from './screens/trip-planning/trip-planning.component';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { DashboardPlannedTripComponent } from './screens/dashboard-planned-trip/dashboard-planned-trip.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { MatTooltipModule } from '@angular/material/tooltip';
import { EditTripPlanningComponent } from './screens/edit-trip-planning/edit-trip-planning.component';
import { EditTripDetailsComponent } from './screens/edit-trip-details/edit-trip-details.component';
import { TripSuccessPopupComponent } from './components/trip-success-popup/trip-success-popup.component';
import { MatExpansionModule } from '@angular/material/expansion';
import { EditVehiclesDriverComponent } from './screens/edit-vehicles-driver/edit-vehicles-driver.component';
import { EditConfirmationPopupComponent } from './components/edit-confirmation-popup/edit-confirmation-popup.component';
import { DeleteRouteConfirmationComponent } from './components/delete-route-confirmation/delete-route-confirmation.component';
import { TripDeleteSuccessComponent } from './components/trip-delete-success/trip-delete-success.component';
import { AssignVehiclesConfirmationComponent } from './components/assign-vehicles-confirmation/assign-vehicles-confirmation.component';
import { MatMenuModule } from '@angular/material/menu';
import { ChangeDriverConfirmationComponent } from './components/change-driver-confirmation/change-driver-confirmation.component';
import { ChangeDriverSuccessComponent } from './components/change-driver-success/change-driver-success.component';
import { ComponentsForReferenceComponent } from './components/components-for-reference/components-for-reference.component';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';
import { DashboardTmsComponent } from './screens/dashboard-tms/dashboard-tms.component';
import { ScbTmsDashboardComponent } from './screens/SCB/scb-tms-dashboard/scb-tms-dashboard.component';
import { ScbCreateTripDetailsComponent } from './screens/SCB/scb-create-trip-details/scb-create-trip-details.component';
import { WashingBookingPopupComponent } from './components/washing-booking-popup/washing-booking-popup.component';
import { ScbViewTripDetailsComponent } from './screens/SCB/scb-view-trip-details/scb-view-trip-details.component';
 /*
    // jscpd:ignore-start
  */
export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

@NgModule({
  declarations: [
    TripPlanningLibComponent,
    TripPlanningComponent, 
    DashboardPlannedTripComponent, 
    TripSuccessPopupComponent,
    EditTripPlanningComponent,
    EditTripDetailsComponent,
    EditVehiclesDriverComponent,
    EditConfirmationPopupComponent,
    DeleteRouteConfirmationComponent,
    TripDeleteSuccessComponent,
    AssignVehiclesConfirmationComponent,
    ChangeDriverConfirmationComponent,
    ChangeDriverSuccessComponent,
    ComponentsForReferenceComponent,
    DashboardTmsComponent,
    ScbTmsDashboardComponent,
    ScbCreateTripDetailsComponent,
    WashingBookingPopupComponent,
    ScbViewTripDetailsComponent
  ],
  imports: [
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    TripPlanningLibRoutingModule,
    MatCardModule,
    MatDividerModule,
    CommonModule,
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
    NgbModule,
    MatTooltipModule,
    MatRadioModule,
    MatMenuModule,
    NgxDatatableModule.forRoot({
      messages: {
        emptyMessage: '', // Message to show when array is presented, but contains no values
        totalMessage: 'total', // Footer total message
        selectedMessage: 'selected' // Footer selected message
      }
    }),

    MatExpansionModule
  ],
  exports: [
    TripPlanningLibComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class TripPlanningLibModule { }
 /*
    // jscpd:ignore-end
  */
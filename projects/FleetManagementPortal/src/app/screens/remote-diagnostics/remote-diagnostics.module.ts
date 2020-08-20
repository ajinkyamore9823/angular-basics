import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RemoteDiagnosticsRoutingModule } from './remote-diagnostics-routing.module';
import { VehicleDtcListComponent } from './vehicle-dtc-list/vehicle-dtc-list.component';
import { DtcListComponent } from './dtc-list/dtc-list.component';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { CommonLibModule } from 'common-lib';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { MatProgressButtonsModule } from 'mat-progress-buttons';
import { BaseLayoutComponent } from './base-layout/base-layout.component';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
import { AccordionModule } from 'ngx-bootstrap/accordion';

@NgModule({
  declarations: [BaseLayoutComponent, VehicleDtcListComponent, DtcListComponent],
  imports: [
    NgbModule,
    CommonModule,
    RemoteDiagnosticsRoutingModule,
    NgxDatatableModule,
    SharedMaterialLibModule,
    CommonLibModule,
    ReactiveFormsModule,
    FormsModule,
    MatProgressButtonsModule,
    AccordionModule.forRoot()
  ]
})
export class RemoteDiagnosticsModule { }

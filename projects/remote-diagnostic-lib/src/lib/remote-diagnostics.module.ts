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

@NgModule({
  declarations: [BaseLayoutComponent, VehicleDtcListComponent, DtcListComponent],
  imports: [
    CommonModule,
    RemoteDiagnosticsRoutingModule,
    NgxDatatableModule,
    SharedMaterialLibModule,
    CommonLibModule,
    ReactiveFormsModule,
    FormsModule,
    MatProgressButtonsModule
  ]
})
export class RemoteDiagnosticsModule { }

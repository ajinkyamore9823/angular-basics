import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DeviceManagementRoutingModule } from './device-management-routing.module';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { CommonLibModule } from 'common-lib';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { SoftwareComponentListComponent } from './screens/device-type/software-component-list/software-component-list.component';
import { MatTableModule } from '@angular/material/table';
import { HardwareComponentListComponent } from './screens/device-type/hardware-component-list/hardware-component-list.component';
import { WritebackCommandListComponent } from './screens/device-type/writeback-command-list/writeback-command-list.component';

import { DeviceManagementLibComponent } from './device-management-lib.component';
import { NewDeviceScreenComponent } from './screens/device-type/new-device-screen/new-device-screen.component';
import { DeviceTypeScreenComponent } from './screens/device-type/device-type-screen/device-type-screen.component';
import { MatTabsModule } from '@angular/material/tabs';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
// import { NgxOrgChartModule } from 'ngx-org-chart';
import { MatDialogModule } from '@angular/material/dialog';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatMenuModule } from '@angular/material/menu';
import { AzureMapsModule } from 'ng-azure-maps';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { NewDeviceGroupScreenComponent } from './screens/device-group/new-device-group-screen/new-device-group-screen.component';
import { MatInputModule } from '@angular/material/input';
import * as atlas from 'azure-maps-control';
import { ViewDeviceGroupComponent } from './screens/device-group/view-device-group/view-device-group.component';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { EditDeviceGroupScreenComponent } from './screens/device-group/edit-device-group-screen/edit-device-group-screen.component';
import { ViewDeviceMonitorScreenComponent } from './screens/device-monitoring/view-device-monitor-screen/view-device-monitor-screen.component';
import { DeviceMonCmdHistComponent } from './screens/device-monitoring/tables/device-mon-cmd-hist/device-mon-cmd-hist.component';

import { SharedJsonEditorComponent } from './components/shared-json-editor/shared-json-editor.component';
import { JsonRowComponent } from './components/shared-json-editor/json-row/json-row.component';
import { SharedTableComponent } from './components/shared-table/shared-table.component';
import { SelectCommandPopupComponent } from './components/select-command-popup/select-command-popup.component';
import { ExecuteCommandPopupComponent } from './components/execute-command-popup/execute-command-popup.component';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NestedTabTableComponent } from './screens/device-monitoring/tables/nested-tab-table/nested-tab-table.component';

import { DeviceMessageComponent } from './screens/device-monitoring/device-message/device-message.component';
import { DeviceGroupListComponent } from './screens/device-monitoring/device-group-list/device-group-list.component';
import { ConfirmationPopupComponent } from './components/confirmation-popup/confirmation-popup.component';
import { DeviceMonitoringMapComponent } from './components/device-monitoring-map/device-monitoring-map.component';
import { DeviceMonitoringFilterComponent } from './components/device-monitoring-filter/device-monitoring-filter.component';
import { EditDeviceTypeScreenComponent } from './screens/device-type/edit-device-type-screen/edit-device-type-screen.component';



// tslint:disable-next-line: max-line-length
//import { DeviceMonEventHistComponent} from './screens/device-monitoring/tables/device-mon-event-hist/device-mon-event-hist.component';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatToolbarModule} from '@angular/material/toolbar';
import { DeviceActiveFaultsHistComponent } from './screens/device-monitoring/tables/device-active-faults-hist/device-active-faults-hist.component';
import { DeviceHierarchyComponent } from './screens/device-monitoring/device-hierarchy/device-hierarchy.component';
import { DeviceMonEventHistComponent } from './screens/device-monitoring/tables/device-mon-event-hist/device-mon-event-hist.component';
import { DeviceStatusCodesComponent } from './screens/device-type/device-status-codes/device-status-codes.component';
import { EditableParameterComponent } from './screens/device-type/editable-parameter/editable-parameter.component';

import { MatTreeModule } from '@angular/material/tree';
import { AddNodeComponent, NewNodeDialog } from './components/shared-json-editor/add-node/add-node.component';
import { DeleteNodeComponent } from './components/shared-json-editor/delete-node/delete-node.component';
// import { TreeNodesComponent } from './components/shared-json-editor/tree-nodes/tree-nodes.component';
import {CdkTableModule} from '@angular/cdk/table';
import {CdkTreeModule} from '@angular/cdk/tree';
import {HttpClient, HttpClientModule} from '@angular/common/http';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NodePopupComponent, AddNodeDialog } from './components/shared-json-editor/node-popup/node-popup.component';
import { RemoveConfirmPopupComponent } from './components/shared-json-editor/remove-confirm-popup/remove-confirm-popup.component';
import { AddPopupComponent } from './components/shared-json-editor/add-popup/add-popup.component';
import { Configuration, OtaTypeResourceService, ProtocolResourceService } from 'api-lib';
import { DeviceManagementLibService } from './device-management-lib.service';
import { FaultResolutionPopupComponent } from './components/fault-resolution-popup/fault-resolution-popup.component';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}
@NgModule({
  declarations: [
    DeviceManagementLibComponent,
    NewDeviceScreenComponent,
    DeviceTypeScreenComponent,
    WritebackCommandListComponent,
    SoftwareComponentListComponent,
    HardwareComponentListComponent,
    NewDeviceGroupScreenComponent,
    ViewDeviceGroupComponent,
    EditDeviceGroupScreenComponent,
    ViewDeviceMonitorScreenComponent,
    DeviceMonCmdHistComponent,
    DeviceMonEventHistComponent,
    SharedJsonEditorComponent,
    JsonRowComponent,
    SharedTableComponent,
    SelectCommandPopupComponent,
    ExecuteCommandPopupComponent,
    NestedTabTableComponent,
    DeviceMessageComponent,
    DeviceGroupListComponent,
    ConfirmationPopupComponent,
    DeviceMonitoringMapComponent,
    DeviceMonitoringFilterComponent,
    DeviceMonEventHistComponent,
    EditDeviceTypeScreenComponent,
    DeviceActiveFaultsHistComponent,
    DeviceHierarchyComponent,
    DeviceStatusCodesComponent,
    EditableParameterComponent,
    AddNodeComponent,
    NewNodeDialog,
    AddNodeDialog,
    DeleteNodeComponent,
    // TreeNodesComponent,
    NodePopupComponent,
    RemoveConfirmPopupComponent,
    AddPopupComponent,
    FaultResolutionPopupComponent,
  ],
  imports: [
    NgxDatatableModule.forRoot({
      messages: {
        emptyMessage: 'No data to display', // Message to show when array is presented, but contains no values
        totalMessage: 'total', // Footer total message
        selectedMessage: 'selected' // Footer selected message
      }
    }),
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    CommonModule,
    NgbModule,
    HttpClientModule,
    DeviceManagementRoutingModule,
    SharedMaterialLibModule,
    CommonLibModule,
    ReactiveFormsModule,
    FormsModule,
    MatTabsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    // NgxOrgChartModule,
    MatDialogModule,
    MatCheckboxModule,
    MatRadioModule,
    MatMenuModule,
    MatInputModule,
    MatTooltipModule,
    MatSidenavModule,
    MatToolbarModule,
    MatTreeModule,
    CdkTableModule,
    CdkTreeModule,
    HttpClientModule,
    AzureMapsModule.forRoot({
      authOptions: {
        authType: atlas.AuthenticationType.subscriptionKey,
        subscriptionKey: 'c_qbw-6pnKIOqGoFKhRFeZcLXVRa0j9Ka-ocrxeMz2M'
      }
    }),
    NgxChartsModule,
  ],
  providers: [
    // Provide the services with appropriate configurations
    {
      provide: ProtocolResourceService,
      useFactory: (httpClient: HttpClient) => {
        const deviceManagementBasePath = 'https://your-device-management-api-url';
        const configuration = new Configuration();
        return new ProtocolResourceService(httpClient, deviceManagementBasePath, configuration);
      },
      deps: [HttpClient],
    },
    {
      provide: OtaTypeResourceService,
      useFactory: (httpClient: HttpClient) => {
        const deviceManagementBasePath = 'https://your-device-management-api-url';
        const configuration = new Configuration();
        return new OtaTypeResourceService(httpClient, deviceManagementBasePath, configuration);
      },
      deps: [HttpClient],
    },
    // Other providers
  ],
  exports: [
    DeviceManagementLibComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
  
})

export class DeviceManagementLibModule { }

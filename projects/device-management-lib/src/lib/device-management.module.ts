import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DeviceManagementRoutingModule } from './device-management-routing.module';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { CommonLibModule } from 'common-lib';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { VehicleListComponent } from './vehicle-list/vehicle-list.component';
import { DeviceListComponent } from './device-list/device-list.component';
import { BaseLayoutComponent } from './base-layout/base-layout.component';
import { SoftwareComponentListComponent } from './software-component-list/software-component-list.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { MatTableModule } from '@angular/material/table';
import { HardwareComponentListComponent } from './hardware-component-list/hardware-component-list.component';
import { WritebackCommandListComponent } from './writeback-command-list/writeback-command-list.component';
import { HeaderComponent } from './components/header/header.component';
import { CustomerSelectionDropdownComponent } from './components/customer-selection-dropdown/customer-selection-dropdown.component';


import { DeviceManagementLibComponent } from './device-management-lib.component';
import { DeviceListSidebarComponent } from './device-list-sidebar/device-list-sidebar.component';
import { SearchBarComponent } from './components/shared/search-bar/search-bar.component';
import { MainContentComponent } from './components/shared/main-content/main-content.component';
import { NewDeviceScreenComponent } from './screens/new-device-screen/new-device-screen.component';
import { DeviceTypeScreenComponent } from './screens/device-type-screen/device-type-screen.component';
import { ScrollabelTabsComponent } from './components/shared/scrollabel-tabs/scrollabel-tabs.component';
import { GenericListSidebarComponent } from './components/generics/generic-list-sidebar/generic-list-sidebar.component';
import { MatTabsModule } from '@angular/material/tabs';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { NgxOrgChartModule } from 'ngx-org-chart';
import { MatDialogModule } from '@angular/material/dialog';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatMenuModule } from '@angular/material/menu';
import { DeviceStatusComponent } from './device-status/device-status.component';
import { NgxDatatableModule} from '@swimlane/ngx-datatable';
import { AzureMapsModule } from 'ng-azure-maps';
// import { AzureMapsModule } from 'ng-azure-maps';
 import * as atlas from 'azure-maps-control';


@NgModule({
  declarations: [VehicleListComponent,
     DeviceListComponent, 
     BaseLayoutComponent,
     DeviceManagementLibComponent,
     DeviceListSidebarComponent,
     SearchBarComponent,
     MainContentComponent,
     SidebarComponent,
     HeaderComponent,
     NewDeviceScreenComponent,
     DeviceTypeScreenComponent,
     ScrollabelTabsComponent,
     GenericListSidebarComponent,
     CustomerSelectionDropdownComponent,
     WritebackCommandListComponent,
     SoftwareComponentListComponent,
     HardwareComponentListComponent,
     DeviceStatusComponent
    ],
  imports: [
    NgxDatatableModule.forRoot({
      messages: {
        emptyMessage: 'No data to display', // Message to show when array is presented, but contains no values
        totalMessage: 'total', // Footer total message
        selectedMessage: 'selected' // Footer selected message
      }
    }),
    CommonModule,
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
    NgxOrgChartModule,
    MatDialogModule,
    MatCheckboxModule,
    MatRadioModule,
    MatMenuModule,
    // AzureMapsModule.forRoot({
    //   authOptions:{
    //     authType: atlas.AuthenticationType.subscriptionKey,
    //     subscriptionKey: "3FWH_Lw3lndw8Pe2af_3lOydNCwgN5Mp7oJjCGw94cA"
    //   }
    // })
    AzureMapsModule.forRoot({
      
      authOptions: {
        authType: atlas.AuthenticationType.subscriptionKey,
        subscriptionKey: 'c_qbw-6pnKIOqGoFKhRFeZcLXVRa0j9Ka-ocrxeMz2M'
      }
    })
  ],
  exports: [
    DeviceManagementLibComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})

export class DeviceManagementLibModule {}

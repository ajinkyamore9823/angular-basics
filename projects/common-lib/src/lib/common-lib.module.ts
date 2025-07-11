import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
// import { DefaultModalComponent } from './default-modal/default-modal.component';
import { ModalModule, BsModalRef } from 'ngx-bootstrap/modal';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DefaultModalDirectiveComponent,
         DefaultModalSelectorComponent } from './kpit-component/default-modal-directive/default-modal-directive.component';
import { CommonModule } from '@angular/common';
import { ErrorComponent } from './kpit-component/error/error.component';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { BreadcrumbComponent } from './kpit-component/breadcrumb/breadcrumb.component';
import { RouterModule } from '@angular/router';
import { FilterPipe } from './kpit-component/pipes/filter.pipe';
import { LayoutComponent } from './layout/layout.component';
import { MenuListItemComponent } from './layout/menu-list-item/menu-list-item.component';
import { DayDatePipe } from './kpit-component/pipes/day-date.pipe';
import { DateTimePipe } from './kpit-component/pipes/date-time.pipe';
import { TimeConversionPipe } from './kpit-component/pipes/time-conversion.pipe';
import { AddZeroForSingalDigitPipe } from './kpit-component/pipes/add-zero-for-singal-digit.pipe';
import { SpinnerComponent } from './kpit-component/spinner/spinner.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ContactNumberDirective, maximumAllowedInputDirective } from './kpit-component/custom-directives/contact-number.directive';
import { ZipCodeDirective } from './kpit-component/custom-directives/zip-code.directive';
import { TextOnlyDirective } from './kpit-component/custom-directives/text-only.directive';
import { FocusDirective } from './kpit-component/custom-directives/focus.directive';
import { BulkUploadComponent } from './kpit-component/bulk-upload/bulk-upload.component';
import { DragDropDirective } from './kpit-component/custom-directives/drag-drop.directive';
// import { PaginatedFleetDropdownComponent } from './paginated-fleet-dropdown/paginated-fleet-dropdown.component';
// import { MatSelectSearchModule } from './paginated-fleet-dropdown/mat-select-search/mat-select-search.module';
import { NgxPermissionsModule } from 'ngx-permissions';
import { CustomToolTipComponent } from './kpit-component/custom-tool-tip/custom-tool-tip.component';
import { ToolTipRendererDirective } from './kpit-component/custom-directives/tool-tip-renderer.directive';
import { TextNumberOnlyDirective } from './kpit-component/custom-directives/text-number-only.directive';
import { TextWithSpecialCharDirective } from './kpit-component/custom-directives/text-with-special-char.directive';
import { TextWithDashlineDirective } from './kpit-component/custom-directives/text-with-dashline.directive';
import { NumberOnlyDirective } from './kpit-component/custom-directives/number-only.directive';
import { PaginatedDropdownComponent } from './paginated-drop-down/paginated-dropdown.component';
import { TrimFormFieldDirective } from './kpit-component/custom-directives/trim-form-field.directive';
import { UploadFileComponent } from './upload-file/upload-file.component';
import { AngularResizeEventModule } from 'angular-resize-event';
// import { DataTableComponent } from './kpit-component/data-table/data-table.component';
import { DataTablesModule } from 'angular-datatables';
import { MatSelectSearchModule } from './paginated-drop-down/mat-select-search/mat-select-search.module';
import { AlertComponent } from './kpit-component/alert/alert.component';
import { TimeZonePipePipe } from './kpit-component/pipes/time-zone-pipe.pipe';
import { CustomPaginaterComponent } from './kpit-component/custom-paginater/custom-paginater.component';
import { TabsLayoutComponent } from './tabs-layout/tabs-layout.component';
import { TabsLayoutComponentOld } from './tabs-layout-old/tabs-layout.component';
import { TimeDifferencePipe } from './kpit-component/pipes/time-difference.pipe';
import { ScrollabelTabsComponent } from './scrollabel-tabs/scrollabel-tabs.component';
import { PopupComponent } from './popup/popup.component';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { GenericListSidebarComponent } from './generics/generic-list-sidebar/generic-list-sidebar.component';
import { NavSidebarComponent } from './nav-sidebar/nav-sidebar.component';
import { HeaderComponent } from './header/header.component';
import { CustomerSelectionDropdownComponent } from './customer-selection-dropdown/customer-selection-dropdown.component';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NestedCollapsibleTableComponent } from './nested-collapsible-table/nested-collapsible-table.component';
import { MatTableModule } from '@angular/material/table';
import { DropdownComponent } from './dropdown/dropdown.component';
import { MatMenuModule } from '@angular/material/menu';
import { PaginationComponent } from './pagination/pagination.component';
import { PaginationComponentPoc } from './pagination-paccar-poc/pagination-paccar-poc.component';
import { TabsComponent } from './tabs/tabs.component';
import { TabsComponentPoc } from './tabs-paccar-poc/tabs-paccar-poc.component';
import { GenericCollapsibleTableComponent } from './generics/generic-collapsible-table/generic-collapsible-table.component';
import { BaseLayoutComponent } from './layouts/base-layout/base-layout.component';
import { CreationContentAreaComponent } from './layouts/creation-content-area/creation-content-area.component';
import { ButtonComponent } from './atoms/button/button.component';
import { ListingSidebarComponent } from './listing-sidebar/listing-sidebar.component';
import { SearchbarComponent } from './atoms/searchbar/searchbar.component';
import { ListingContentAreaComponent } from './layouts/listing-content-area/listing-content-area.component';
import { TabsContentAreaComponent } from './layouts/tabs-content-area/tabs-content-area.component';
import { GenericJsonEditorComponent } from './generics/generic-json-editor/generic-json-editor.component';
import { GenericJsonEditorRowComponent } from './generics/generic-json-editor/generic-json-editor-row/generic-json-editor-row.component';
import { SimplePopupComponent } from './simple-popup/simple-popup.component';
import { TruncatePipe } from './pipes/truncate.pipe';
import { DashboardComponent } from './screens/dashboard/dashboard.component';
import { NgxChartDesignerModule } from 'ngx-org-chart/lib/ngx-chart-designer/ngx-chart-designer.module';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { DashbordDropdwonComponent } from './screens/dashbord-dropdwon/dashbord-dropdwon.component';
import { AlertMessageComponent } from './atoms/alert-message/alert-message.component';
import { NestedTableComponent } from './nested-table/nested-table.component';
import { CalenderComponent } from './atoms/calender/calender.component';
import { DndDirective } from './directives/dnd.directive';
import { SelectSearchComponent } from './select-search/select-search/select-search.component';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelectModule } from '@angular/material/select';
import {NgxMaterialTimepickerModule} from 'ngx-material-timepicker';
import { DeviceCardComponent } from './device-card/device-card.component';
import { MatDividerModule } from '@angular/material/divider';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { MultiSelectTableComponent } from './multi-select-table/multi-select-table.component';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { ConfigListingSidebarComponent } from './config-listing-sidebar/config-listing-sidebar.component';
import { DataTableLibComponent } from './data-table/data-table.component';
import { MultiSelectTableVehicleComponent } from './multi-select-table-vehicle/multi-select-table-vehicle.component';
import { CardListSidebarComponent } from './card-list-sidebar/card-list-sidebar.component';
import { DirectivesModule } from './directives/directives.module';
import { HasPermissionDirective } from './directives/has-permission.directive';
import { CdkAccordionModule } from '@angular/cdk/accordion';
import { SuccessPopup } from './popups/success-popup/success-popup.component';
import { ErrorPopup } from './popups/error-popup/error-popup.component';
import { TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';
import { ErrorHandlingService } from './services/error-handling.service';
import { MobileCodeDropdownComponent } from './kpit-component/mobile-code-dropdown/mobile-code-dropdown.component';
import { CalenderRangePickerComponent } from './atoms/calender-range-picker/calender-range-picker.component';
import { RestrictStartSpaceForInputDirective } from './kpit-component/custom-directives/restrict-start-space-for-input.directive';
import { assetUrl } from './kpit-component/pipes/asset-url';
import { AssetUrlPipe } from './kpit-component/pipes/asseturl.pipe';
import { SearchHeaderComponent } from './custom-table/search-header.component';
import { DataTableSearchComponent, FilterByPipe } from './data-table-search/data-table-search.component';
import { MatSortModule } from '@angular/material/sort';
import { ListingContentAreaPocComponent } from './layouts/listing-content-area-poc/listing-content-area-poc.component';
import { ListingSidebarPocComponent } from './listing-sidebar-poc/listing-sidebar-poc.component';
import { CardListSidebarPocComponent } from './card-list-sidebar-poc/card-list-sidebar-poc.component';
import { DeviceCardPocComponent } from './device-card-poc/device-card-poc.component';
import { MultiSelectTableVehiclePocComponent } from './multi-select-table-vehicle-poc/multi-select-table-vehicle-poc.component';
import { PopupPocComponent } from './popup-poc/popup-poc.component';
import { DateFormatPipe } from './pipes/dateFormat.pipe';
import { SafeHtmlPipe } from './pipes/safehtml.pipe';
import { KpitToastComponent } from './ECU-common/components/kpit-toast/kpit-toast.component';
import { AssetUrlPipeStandaloneForToast } from './ECU-common/pipe/asset-url-toast.pipe';
import { DropdownPocComponent } from './dropdown-poc/dropdown.component';
import { SelectSearchPocComponent } from './select-search-poc/select-search/select-search.component';
import { SearchbarPocComponent } from './atoms/searchbar-poc/searchbar.component';
import { MatBadgeModule } from '@angular/material/badge';
import { CalenderPocComponent } from './atoms/calender-poc/calender-poc.component';
import { NgxSpinnerModule } from 'ngx-spinner';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}


@NgModule({
  declarations: [
    // DefaultModalComponent,
    AssetUrlPipe,
    SearchHeaderComponent,
    DefaultModalDirectiveComponent,
    DefaultModalSelectorComponent,
    ErrorComponent,
    BreadcrumbComponent,
    FilterPipe,
    ErrorComponent,
    BreadcrumbComponent,
    LayoutComponent,
    MenuListItemComponent,
    DayDatePipe,
    DateTimePipe,
    CustomToolTipComponent,
    ToolTipRendererDirective,
    TimeConversionPipe,
    AddZeroForSingalDigitPipe,
    SpinnerComponent,
    ContactNumberDirective,
    maximumAllowedInputDirective,
    ZipCodeDirective,
    TextOnlyDirective,
    TextNumberOnlyDirective,
    TextWithSpecialCharDirective,
    TrimFormFieldDirective,
    FocusDirective,
    BulkUploadComponent,
    DragDropDirective,
    TextWithDashlineDirective,
    NumberOnlyDirective,
    PaginatedDropdownComponent,
    // PaginatedFleetDropdownComponent,
    // DataTableComponent,
    UploadFileComponent,
    AlertComponent,
    TimeZonePipePipe,
    CustomPaginaterComponent,
    TabsLayoutComponent,
    TabsLayoutComponentOld,
    TimeDifferencePipe,
    ScrollabelTabsComponent,
    PopupComponent,
    PopupPocComponent,
    GenericListSidebarComponent,
    NavSidebarComponent,
    HeaderComponent,
    CustomerSelectionDropdownComponent,
    NestedCollapsibleTableComponent,
    DropdownComponent,
    DropdownPocComponent,
    PaginationComponent,
    PaginationComponentPoc,
    TabsComponent,
    TabsComponentPoc,
    GenericCollapsibleTableComponent,
    BaseLayoutComponent,
    CreationContentAreaComponent,
    ButtonComponent,
    ListingSidebarComponent,
    SearchbarComponent,
    SearchbarPocComponent,
    ListingContentAreaComponent,
    TabsContentAreaComponent,
    GenericJsonEditorComponent,
    GenericJsonEditorRowComponent,
    SimplePopupComponent,
    TruncatePipe,
    DateFormatPipe,
    SafeHtmlPipe,
    DashboardComponent,
    DashbordDropdwonComponent,
    AlertMessageComponent,
    NestedTableComponent,
    CalenderComponent,
    CalenderPocComponent,
    DndDirective,
    SelectSearchComponent,
    SelectSearchPocComponent,
    DeviceCardComponent,
    DeviceCardPocComponent,
    MultiSelectTableComponent,
    MultiSelectTableVehiclePocComponent,
    ConfigListingSidebarComponent,
    DataTableLibComponent,
    MultiSelectTableVehicleComponent,
    CardListSidebarComponent,
    HasPermissionDirective,
    SuccessPopup,
    ErrorPopup,
    MobileCodeDropdownComponent,
    CalenderRangePickerComponent,
    RestrictStartSpaceForInputDirective,
    DataTableSearchComponent,
    FilterByPipe,
    ListingContentAreaPocComponent,
    ListingSidebarPocComponent,
    CardListSidebarPocComponent,
    // AssetUrlPipeStandaloneForToast
  ],
  imports: [
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    ModalModule.forRoot(),
    FormsModule,
    CommonModule,
    SharedMaterialLibModule,
    RouterModule,
    DataTablesModule,
    MatSelectSearchModule,
    MatDialogModule,
    ReactiveFormsModule,
    NgxPermissionsModule.forChild(),
    AngularResizeEventModule,
    MatTooltipModule,
    MatTableModule,
    MatMenuModule,
    NgxChartsModule,
    MatSelectModule,
    MatCheckboxModule,
    NgxMaterialTimepickerModule,
    MatDividerModule,
    NgbModule,
    NgxDatatableModule,
    DirectivesModule,
    CdkAccordionModule,
    MatSortModule,
    KpitToastComponent,
    AssetUrlPipeStandaloneForToast,
    MatBadgeModule,
    NgxSpinnerModule,
  ],
  exports: [
    // DefaultModalComponent,
    DefaultModalDirectiveComponent,
    DefaultModalSelectorComponent,
    ErrorComponent,
    BreadcrumbComponent,
    LayoutComponent,
    TranslateModule,
    DayDatePipe,
    DateTimePipe,
    CustomToolTipComponent,
    ToolTipRendererDirective,
    TimeConversionPipe,
    TimeZonePipePipe,
    AddZeroForSingalDigitPipe,
    SpinnerComponent,
    ContactNumberDirective,
    maximumAllowedInputDirective,
    ZipCodeDirective,
    TextOnlyDirective,
    TextNumberOnlyDirective,
    TextWithSpecialCharDirective,
    FocusDirective,
    TrimFormFieldDirective,
    BulkUploadComponent,
    DragDropDirective,
    TextWithDashlineDirective,
    NumberOnlyDirective,
    PaginatedDropdownComponent,
    // PaginatedFleetDropdownComponent,
    // DataTableComponent,
    UploadFileComponent,
    AlertComponent,
    CustomPaginaterComponent,
    TabsLayoutComponent,
    TabsLayoutComponentOld,
    TimeDifferencePipe,
    ScrollabelTabsComponent,
    PopupComponent,
    PopupPocComponent,
    NavSidebarComponent,
    HeaderComponent,
    CustomerSelectionDropdownComponent,
    NestedCollapsibleTableComponent,
    DropdownComponent,
    DropdownPocComponent,
    CdkAccordionModule,
    PaginationComponent,
    PaginationComponentPoc,
    TabsComponent,
    TabsComponentPoc,
    GenericCollapsibleTableComponent,
    BaseLayoutComponent,
    CreationContentAreaComponent,
    ButtonComponent,
    ListingSidebarComponent,
    SearchbarComponent,
    SearchbarPocComponent,
    ListingContentAreaComponent,
    TabsContentAreaComponent,
    GenericJsonEditorComponent,
    GenericJsonEditorRowComponent,
    SimplePopupComponent,
    DashboardComponent,
    AlertMessageComponent,
    TruncatePipe,
    DateFormatPipe,
    SafeHtmlPipe,
    CalenderComponent,
    CalenderPocComponent,
    CalenderRangePickerComponent,
    DndDirective,
    SelectSearchComponent,
    SelectSearchPocComponent,
    DeviceCardComponent,
    DeviceCardPocComponent,
    ConfigListingSidebarComponent,
    DataTableLibComponent,
    MultiSelectTableComponent,
    MultiSelectTableVehicleComponent,
    MultiSelectTableVehiclePocComponent,
    HasPermissionDirective,
    SuccessPopup,
    ErrorPopup,
    MobileCodeDropdownComponent,
    RestrictStartSpaceForInputDirective,
    SearchHeaderComponent,
    DataTableSearchComponent,
    ListingContentAreaPocComponent,
    ListingSidebarPocComponent,
    CardListSidebarPocComponent,
    AssetUrlPipeStandaloneForToast
    ],
  providers: [
    ErrorHandlingService,
    BsModalRef,
    AssetUrlPipeStandaloneForToast,
    { provide: MatDialogRef, useValue: {} },
    { provide: MAT_DIALOG_DATA, useValue: {} },
  ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})

/*
This is a common module exported from this library which contains
angular-web-components, services, pipes, directives which are common across all the portals
*/
export class CommonLibModule { }

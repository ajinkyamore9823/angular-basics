import { NgModule } from '@angular/core';
// import { DefaultModalComponent } from './default-modal/default-modal.component';
import { ModalModule, BsModalRef } from 'ngx-bootstrap/modal';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DefaultModalDirectiveComponent, DefaultModalSelectorComponent } from './default-modal-directive/default-modal-directive.component';
import { CommonModule } from '@angular/common';
import { ErrorComponent } from './error/error.component';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { BreadcrumbComponent } from './breadcrumb/breadcrumb.component';
import { RouterModule } from '@angular/router';
import { FilterPipe } from './pipes/filter.pipe';
import { LayoutComponent } from './layout/layout.component';
import { MenuListItemComponent } from './layout/menu-list-item/menu-list-item.component';
import { DayDatePipe } from './pipes/day-date.pipe';
import { DateTimePipe } from './pipes/date-time.pipe';
import { TimeConversionPipe } from './pipes/time-conversion.pipe';
import { AddZeroForSingalDigitPipe } from './pipes/add-zero-for-singal-digit.pipe';
import { SpinnerComponent } from './spinner/spinner.component';
import { TranslateModule } from '@ngx-translate/core';
import { ContactNumberDirective } from './custom-directives/contact-number.directive';
import { ZipCodeDirective } from './custom-directives/zip-code.directive';
import { TextOnlyDirective } from './custom-directives/text-only.directive';
import { FocusDirective } from './custom-directives/focus.directive';
import { BulkUploadComponent } from './bulk-upload/bulk-upload.component';
import { DragDropDirective } from './custom-directives/drag-drop.directive';
// import { PaginatedFleetDropdownComponent } from './paginated-fleet-dropdown/paginated-fleet-dropdown.component';
// import { MatSelectSearchModule } from './paginated-fleet-dropdown/mat-select-search/mat-select-search.module';
import { NgxPermissionsModule } from 'ngx-permissions';
import { CustomToolTipComponent } from './custom-tool-tip/custom-tool-tip.component';
import { ToolTipRendererDirective } from './custom-directives/tool-tip-renderer.directive';
import { TextNumberOnlyDirective } from './custom-directives/text-number-only.directive';
import { TextWithSpecialCharDirective } from './custom-directives/text-with-special-char.directive';
import { TextWithDashlineDirective } from './custom-directives/text-with-dashline.directive';
import { NumberOnlyDirective } from './custom-directives/number-only.directive';
import { PaginatedDropdownComponent } from './paginated-drop-down/paginated-dropdown.component';
import { TrimFormFieldDirective } from './custom-directives/trim-form-field.directive';
import { UploadFileComponent } from './upload-file/upload-file.component';
import { AngularResizeEventModule } from 'angular-resize-event';
import { DataTableComponent } from './data-table/data-table.component';
import { DataTablesModule } from 'angular-datatables';
import { MatSelectSearchModule } from './paginated-drop-down/mat-select-search/mat-select-search.module';
import { AlertComponent } from './alert/alert.component';
import { TimeZonePipePipe } from './pipes/time-zone-pipe.pipe';
import { CustomPaginaterComponent } from './custom-paginater/custom-paginater.component';
import { TabsLayoutComponent } from './tabs-layout/tabs-layout.component';
import { TabsLayoutComponentOld } from './tabs-layout-old/tabs-layout.component';
import { TimeDifferencePipe } from './pipes/time-difference.pipe';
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
import { TabsComponent } from './tabs/tabs.component';
import { GenericCollapsibleTableComponent } from './generics/generic-collapsible-table/generic-collapsible-table.component';
import { GenericJsonEditorComponent } from './generics/generic-json-editor/generic-json-editor.component';
import { GenericJsonEditorRowComponent } from './generics/generic-json-editor/generic-json-editor-row/generic-json-editor-row.component';

@NgModule({
  declarations: [
    // DefaultModalComponent,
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
    DataTableComponent,
    UploadFileComponent,
    AlertComponent,
    TimeZonePipePipe,
    CustomPaginaterComponent,
    TabsLayoutComponent,
    TabsLayoutComponentOld,
    TimeDifferencePipe,
    ScrollabelTabsComponent,
    PopupComponent,
    GenericListSidebarComponent,
    NavSidebarComponent,
    HeaderComponent,
    CustomerSelectionDropdownComponent,
    NestedCollapsibleTableComponent,
    DropdownComponent,
    PaginationComponent,
    TabsComponent,
    GenericCollapsibleTableComponent,
    GenericJsonEditorComponent,
    GenericJsonEditorRowComponent
  ],
  imports: [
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
    DataTableComponent,
    UploadFileComponent,
    AlertComponent,
    CustomPaginaterComponent,
    TabsLayoutComponent,
    TabsLayoutComponentOld,
    TimeDifferencePipe,
    ScrollabelTabsComponent,
    PopupComponent,
    NavSidebarComponent,
    HeaderComponent,
    CustomerSelectionDropdownComponent,
    NestedCollapsibleTableComponent,
    DropdownComponent,
    PaginationComponent,
    TabsComponent,
    GenericCollapsibleTableComponent,
    GenericJsonEditorComponent,
    GenericJsonEditorRowComponent
  ],
  entryComponents: [
    CustomToolTipComponent, ScrollabelTabsComponent, PopupComponent,
    GenericListSidebarComponent, NavSidebarComponent, HeaderComponent,
    CustomerSelectionDropdownComponent, NestedCollapsibleTableComponent,
    DropdownComponent, PaginationComponent, TabsComponent, PaginationComponent
  ],
  providers: [
    BsModalRef,
    { provide: MatDialogRef, useValue: {} },
    { provide: MAT_DIALOG_DATA, useValue: {} },
  ]
})

/*
This is a common module exported from this library which contains
angular-web-components, services, pipes, directives which are common across all the portals
*/
export class CommonLibModule { }

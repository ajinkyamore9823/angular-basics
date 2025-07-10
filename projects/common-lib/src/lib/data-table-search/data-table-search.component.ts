import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, Pipe, PipeTransform, ChangeDetectorRef, HostListener } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Sort } from "@angular/material/sort";
import { Router } from "@angular/router";

import { Subject } from "rxjs";
import { debounceTime, distinctUntilChanged } from "rxjs/operators";
import { IntercomService } from "../services/intercom.service";
import { PopupComponent } from "../popup/popup.component";
import { PopupPocComponent, TOASTER_TYPES, UserAuthorityPaccarPoc } from "../../public-api";
import { VehicleSignalDataDTO1 } from "api-lib-poc";
import { SelectionModel } from "@angular/cdk/collections";

export interface ColumnDefinition {
  field: string;
  header?: string;
  sortable?: boolean;
  searchable?: boolean;
  customTemplate?: string;
  visible?: boolean;
  width?: string;
  padding?:string;
  componentName?:string;
}
@Pipe({
  name: 'filterBy'
})
export class FilterByPipe implements PipeTransform {
  transform(items: any[], field: string, value: any): any[] {
    if (!items) return [];
    return items.filter(item => item[field] === value);
  }
}


@Component({
  selector: 'lib-data-table-search2',
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.scss']
})
export class DataTableSearchComponent implements OnInit, OnChanges {
  @Input() columns: ColumnDefinition[] = [];
  @Input() dataSource: any[] = [];
  @Input() childDataSource: any[] = [];
  @Input() searchTextRetain: boolean = false
  @Input() scroll: boolean = false
  @Input() accordian: boolean = false
  @Input() selection: VehicleSignalDataDTO1[] = [];
  @Input() changedVehicleMapping= [];
  @Output() releaseNoteClicked: EventEmitter<any> = new EventEmitter<any>();
  @Output() approvalTypeFilterChange: EventEmitter<any> = new EventEmitter<any>();
  @Output() statusHistoryClicked: EventEmitter<any> = new EventEmitter<any>();
  @Output() singleCheckboxClicked: EventEmitter<any> = new EventEmitter<any>();
  @Output() onSelectAllCheckboxClicked: EventEmitter<any> = new EventEmitter<any>();
  @Output() macClicked = new EventEmitter<any>();
  @Output() ssnClicked = new EventEmitter<any>();
  @Output() versionClicked = new EventEmitter<any>();
  @Output() rowClicked = new EventEmitter<any>();
  @Output() onApproveClick = new EventEmitter<any>();
  @Output() onRejectClick = new EventEmitter<any>();
  @Output() onSortTrigger = new EventEmitter<any>();
  @Output() onSearchTrigger = new EventEmitter<any>();
  @Output() onDownloadPackageClicked = new EventEmitter<any>();
  @Output() packageSelectedEvent = new EventEmitter<any>();
  @Output() onApproveConfigClick = new EventEmitter<any>();
  @Output() onRejectConfigClick = new EventEmitter<any>();
  @Output() statusClicked = new EventEmitter<any>();
  @Output() campaignTypeChanged = new EventEmitter<any>();
  @Output() expandRowClick = new EventEmitter<any>();
  @Output() releaseNoteChildClicked = new EventEmitter<any>();
  @Output() dropdownValueSelected = new EventEmitter<any>();
  @Output() saveRowClicked = new EventEmitter<any>();
  @Output() valueChanged = new EventEmitter<any>();
  @Output() selectedSearchCriteriaClicked = new EventEmitter<any>();

  headers: string[] = [];
  headersFilters: string[] = [];
  filtersModel: any[] = [];
  filterKeys: any = {};
  toggleFilters = false;
  displayedColumns: string[] = [];
  filterColumns: string[] = []; // New property for filter columns
  sortedData: any[] = [];
  showColumnSelector = false;

  // Debounce search
  private searchSubject = new Subject<string>();
  readonly DEBOUNCE_TIME = 500; // milliseconds
  readonly MIN_SEARCH_LENGTH = 3;
  selectedItem:any
  isSelectedAll:boolean=false
  indeterminate: boolean=false
  componentFilterOptions = [
    {name:'Enabled'},
    {name:'Disabled'},
    {name:'All'}
  ]

  campaignTypeOptions = [
    'MANUAL',
    'AUTOMATIC'
  ];
  selectedCampaignType = 'MANUAL';
  selectedFilterType='All'
  selectedPackageVersion: any;
  selectedConfigId:any
  expandedElement: any = null
  public childDisplayedColumns = [
    "noFilter",
    "noSearch",
    "deviceType",
    "currentVersion",
    "nextVersion",
    "campaignName",
    'approval',
    'releaseNotes',
    'progress'
  ];

  childColumnWidths = {
    noFilter: '60px',
    noSearch:'80px',
    deviceType: '220px',
    currentVersion: '130px',
    nextVersion: '105px',
    campaignName: '150px',
    approval: '190px',
    releaseNotes: '110px',
    progress: '400px'

  };
  childTableData = []

  searchCriteriaDropdownSCM = [
    {
      displayName: 'VIN',
      fieldName:"vin"
    },
    {
      displayName: 'Registration No',
      fieldName:"ssn"
    },
    {
      displayName: 'Mkt Name',
      fieldName:"marketingName",
    }
  ]

  searchCriteriaDropdownTCU = [
    {
      displayName: 'VIN',
      fieldName:"vin"
    },
    {
      displayName: 'Registration No',
      fieldName:"ssn"
    },
    {
      displayName: 'Mac Id',
      fieldName:"macId"

    }
  ]

  closedToggle = "img/closed.png";
  openedToggle = "img/opened.png";
  loading: boolean = false
  screenWidth: number;
  viewAccordion=UserAuthorityPaccarPoc.OTA_Software.VIEW_ACCORDION
  editRowClicked: boolean=true
  searchCriteria:string=this.searchCriteriaDropdownTCU[0].displayName
  selectedModule = ''

  constructor(
    private router: Router,
    public dialog: MatDialog,
    public intercom: IntercomService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.screenWidth = window.innerWidth;
    this.adjustColumnWidth();
    this.initializeComponent();
    this.setupSearchDebounce();
    this.selectedModule = this.intercom.getPersist('selectedModule');

  }

  ngOnChanges(changes: SimpleChanges) {
    // Check if dataSource has changed
    if (changes['dataSource'] && !changes['dataSource'].firstChange) {
      this.sortedData = [...this.dataSource];
      if(this.searchTextRetain){
        this.searchText()
      }
      else if (this.intercom.getPersist('selectedConfig')) {
        const config = this.intercom.getPersist('selectedConfig')
        this.selectedConfigId = config?.data?.configDataId;
      }
      else if (this.intercom.getPersist('selectedPak')) {
        const pak = this.intercom.getPersist('selectedPak')
        this.selectedPackageVersion = pak?.data?.pkgVersionId;
      }
    }

    if (changes['childDataSource']) {
      this.childTableData = changes.childDataSource.currentValue
      this.loading = false
    }


    if(this.dataSource.length && (this.dataSource[0]['componentName'] == 'vehicle-mapping' || this.dataSource[0]['componentName'] == 'vehicle-non-approved-mapping') && changes['selection']){
       this.selectedItem=changes.selection.currentValue;
       if(this.selectedItem.length ===0){
        this.isSelectedAll=false
        this.indeterminate=false
        return;
      }
      if(changes.changedVehicleMapping.currentValue.length===this.selectedItem.length ){
        this.isSelectedAll=true
        this.indeterminate=false
         return;
      }

      if(changes.changedVehicleMapping.currentValue.length >this.selectedItem.length){
        this.indeterminate=true
        this.isSelectedAll=false
         return;
      }
    }

    if(changes['selection']){
      this.selectedItem=changes.selection.currentValue
      if(this.selectedItem.length ===0){
        this.isSelectedAll=false
        this.indeterminate=false
      }
     else if(this.intercom.getPersist('totalRecords')===this.selectedItem.length ){
        this.isSelectedAll=true
        this.indeterminate=false
      }

     else if(this.intercom.getPersist('totalRecords') >this.selectedItem.length){
        this.indeterminate=true

      }

      }

    // Check if columns have changed
    if (changes['columns'] && !changes['columns'].firstChange) {
      this.initializeComponent();
    }
  }

  isSelected(element): boolean {
    if(element.componentName==="OTA-SCM"){
      return this.selectedItem?.some(item => item.vin[1] === element.vin[1]);
    }
    else if(element.componentName=="vehicle-mapping" || element.componentName == "vehicle-non-approved-mapping"){
      return this.selectedItem?.some(item => item.vin === element.vin);
    }
    else{
     return this.selectedItem?.some(item => item.signalName === element.signalName);
     }
  }


  // Setup debounced search
  private setupSearchDebounce() {
    this.searchSubject.pipe(
      debounceTime(this.DEBOUNCE_TIME),
      //distinctUntilChanged()
    ).subscribe(() => {
      this.searchColumns();
    });
  }

  // Extracted initialization logic to a separate method for reuse
  private initializeComponent() {
    // Initialize all columns as visible if not specified
    this.columns.forEach(column => {
      if (column.visible === undefined) {
        column.visible = true;
      }
    });

    this.headers = this.columns.map(x => x.field);
    this.headersFilters = this.headers.map((x, i) => x + '_' + i);
    this.updateDisplayedColumns();
    this.sortedData = [...this.dataSource];
  }

  // Update displayed columns based on visibility
  updateDisplayedColumns() {
    // Get only visible columns
    const visibleColumns = this.columns.filter(column => column.visible);

    // Set displayed columns
    this.displayedColumns = visibleColumns.map(column => column.field);

    // Set filter columns
    this.filterColumns = visibleColumns.map(column => column.field + '_filter');
  }

  // Get the original index of a column in the columns array
  getColumnIndex(column: ColumnDefinition): number {
    return this.columns.findIndex(c => c.field === column.field);
  }

  toggleColumnVisibility(column: ColumnDefinition) {
    column.visible = !column.visible;
    this.updateDisplayedColumns();
  }

  toggleColumnSelector() {
    this.showColumnSelector = !this.showColumnSelector;
  }

  // Method to handle input changes
  onSearchInputChange(columnIndex: number, value: string, column?) {
    this.filtersModel[columnIndex] = value;
    this.intercom.setPersist('filtersModel',this.filtersModel)

    if (this.selectedModule === 'vehicle-mapping-component' && value === '' && column) {
    const dropdownToSearchField = {
      dealerDropdown: 'dealerName',
      fleetDropdown: 'fleetName'
    };
    const searchField = dropdownToSearchField[column.field];
    if (searchField) {
       this.filterKeys[searchField] = null;
    }
  }

    if (column?.field == 'id' || column?.field == 'configDataId'  ||  value === '') {
      this.searchSubject.next(value);
      return;
    }
    // Only trigger search if value is at least MIN_SEARCH_LENGTH characters or empty
    if (value.length >= this.MIN_SEARCH_LENGTH || value === '') {
      this.searchSubject.next(value);
    }
  }

  searchColumns() {
    this.filtersModel.forEach((each, ind) => {
      if (this.columns[ind] && this.columns[ind].field) {
        this.filterKeys[this.columns[ind].field] = each || null;
      }
    });
    this.onSearchTrigger.emit(this.filterKeys);
  }

  searchText(){
    this.filtersModel=this.intercom.getPersist('filtersModel')

  }

  clearFilters() {
    this.filtersModel = [];
    this.filterKeys = {};
    this.intercom.setPersist('filtersModel',this.filtersModel)
    this.onSearchTrigger.emit(this.filterKeys);
  }

  afterTabClearFilters() {

    this.filtersModel = [];
    this.intercom.setPersist('filtersModel',this.filtersModel)
    this.filterKeys = {};

  }

  sortData(sort: Sort) {
    this.onSortTrigger.emit(sort);
  }

  compare(a: number | string, b: number | string, isAsc: boolean) {
    return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
  }

  isEvenPosition(position: number): boolean {
    return position % 2 === 0;
  }

  isSortable(column: ColumnDefinition): boolean {
    return column.sortable === true;
  }

  isSearchable(column: ColumnDefinition): boolean {
    return column.searchable === true;
  }

  handleStatusClick(element: any) {
    const statusType = element.weight < 10 ? 'check' : 'cross';
    console.log(`Status icon clicked for ${element.name}: ${statusType} (weight: ${element.weight})`);
    alert(`Status icon clicked for ${element.name}: ${statusType} (weight: ${element.weight})`);
  }

  handleWarningClick(element: any) {
    console.log(`Warning icon clicked for ${element.name} (position: ${element.position})`);
    alert(`Warning: This is an element with even position number (${element.position})`);
  }

  onRelaseNotesClick(event, element) {
    event.stopPropagation();
    console.log(element);
    this.releaseNoteClicked.emit(element);
  }

  onReleaseNotesChildClick(element){


    event.stopPropagation();
    console.log(element);
    this.releaseNoteChildClicked.emit(element);

  }

  onstatusHistoryClick(event, element) {
    event.stopPropagation();
    console.log(element);
    this.statusHistoryClicked.emit(element);
  }

  onSingleCheckboxClick(event, element){

    event.stopPropagation();
    console.log(element);
    this.singleCheckboxClicked.emit(element);
  }

  onSelectAllCheckboxClick(){

    event.stopPropagation();
    this.isSelectedAll = !this.isSelectedAll
    this.onSelectAllCheckboxClicked.emit(this.isSelectedAll);
  }

  downloadPackage(event){
    console.log(event);
    this.onDownloadPackageClicked.emit(event);
  }

  naviagate(event, element,column) {
    event.stopPropagation();
    if(this.intercom.getPersist('selectedModule').length && this.intercom.getPersist('selectedModule') == 'product-registration-tcu'){
      if(column.field == 'macId'){
        this.macClicked.emit(element);
        return;
      }
      else if(column.field == 'packageVersion'){
        this.versionClicked.emit(element);
        return;
      }
    }

    if(this.intercom.getPersist('selectedModule').length && this.intercom.getPersist('selectedModule') == 'product-registration-vehicle'){
      if(column.field == 'ssn'){
        this.ssnClicked.emit(element);
        return;
      }
    }
    this.rowClicked.emit(element);
  }

  onApproveClicked(event, element) {
    console.log("Here 111", element);
    event.stopPropagation();
    const name =element?.campaignDataStatus? "Campaign" :"Package"
    const confirmationMessage = `Are you sure you want to Approve this package?`;
    this.openConfirmationDialog(
      `Confirm ${name} Approval`,
      confirmationMessage,
      "Reasons for approval / Remarks*",
      (result) => {
        result.data.element = element;
        result['element'] = element;
        this.onApproveClick.emit(result);
      }
    );
  }

  onRejectClicked(event, element) {
    event.stopPropagation();
    const confirmationMessage = `Are you sure you want to Reject this package?`;
      const name =element?.campaignDataStatus? "Campaign" :"Package"
    this.openConfirmationDialog(
      `Confirm ${name} Rejection`,
      confirmationMessage,
      "Reasons for rejection / Remarks*",
      (result) => {
        result.data.element = element;
        result['element'] = element;
        this.onRejectClick.emit(result);
      }
    );
  }

  onMappingApproveClicked(event, element) {
    console.log("Here 111", element);
    event.stopPropagation();
    this.onApproveClick.emit(element);
    // const name =element?.campaignDataStatus? "Campaign" :"Package"
    // const confirmationMessage = `Are you sure you want to Approve this package?`;
    // this.openConfirmationDialog(
    //   `Confirm ${name} Approval`,
    //   confirmationMessage,
    //   "Reasons for approval / Remarks*",
    //   (result) => {
    //     result.data.element = element;
    //     result['element'] = element;
    //     this.onApproveClick.emit(result);
    //   }
    // );
  }

  onMappingRejectClicked(event, element) {
    event.stopPropagation();
    this.onRejectClick.emit(element);
    // const confirmationMessage = `Are you sure you want to Reject this package?`;
    //   const name =element?.campaignDataStatus? "Campaign" :"Package"
    // this.openConfirmationDialog(
    //   `Confirm ${name} Rejection`,
    //   confirmationMessage,
    //   "Reasons for rejection / Remarks*",
    //   (result) => {
    //     result.data.element = element;
    //     result['element'] = element;
    //     this.onRejectClick.emit(result);
    //   }
    // );
  }

  clearFilterForColumn(index: number) {
    // Clear only the specific filter
    this.filtersModel[index] = '';
    this.intercom.setPersist('filtersModel',this.filtersModel)

   if(this.selectedModule == 'vehicle-mapping-component'){
      const dropdownToSearchField = {
      dealerDropdown: 'dealerName',
      fleetDropdown: 'fleetName'
    };

    if (this.selectedModule == 'vehicle-mapping-component') {
      const field = this.columns[index]?.field;
      const searchField = dropdownToSearchField[field];
      if (searchField) {
        this.filterKeys[searchField] = null;
      }
    }
   }

    // Update filterKeys
    if (this.columns[index] && this.columns[index].field) {
      this.filterKeys[this.columns[index].field] = null;
    }

    // Call the search/filter method to apply changes
    this.searchColumns();
  }

  openConfirmationDialog(
    title: string,
    message: string,
    subHeading: string,
    callback: (reason) => void
  ) {
    const dialogRef = this.dialog.open(PopupPocComponent, {
      data: {
        title: title,
        description: message,
        progressTitle: "",
        showLoading: false,
        showCompleted: false,
        showConfirm: true,
        showInput: true,
        subHeading: subHeading,
        type: TOASTER_TYPES.CONFIRMATION
      },
      disableClose: true,
    });

    dialogRef?.afterClosed()?.subscribe((result: { confirmed: boolean; reason?: string, data }) => {
      if (result && result.confirmed) {
        callback(result);
      }
    });
  }

  getSelectedSignal(row) {

    if(row.componentName==="OTA-SCM" || row.componentName==="vehicle-mapping" || row.componentName === "vehicle-non-approved-mapping"){
      return false
    }
    else{
      return this.selectedItem?.find(signal => signal.data.signalName === row.data.signalName) ? true : false;
     }

  }


  onComponentFilterChange(option){

    this.selectedFilterType=option.name
    this.approvalTypeFilterChange.emit(option.name)

  }


  getPackageId(element) {
    let packageId;
    packageId = element.data.pkgVersionId;
    return packageId;
  }

  getConfigId(element){
    let configId;
    configId = element.data.configDataId;
    return configId;
  }


  packageSelected(element) {
    this.intercom.setPersist('selectedPak',element)
    this.selectedPackageVersion = element.data.pkgVersionId;
    this.packageSelectedEvent.emit(element);
  }

  configSelected(element){
    this.intercom.setPersist('selectedConfig',element)
    this.selectedConfigId = element.data.configDataId;
    this.packageSelectedEvent.emit(element);
  }

  onApproveConfigClicked(element){
    this.onApproveConfigClick.emit(element);
  }

  onRejectConfigClicked(element){
    this.onRejectConfigClick.emit(element);
  }

  showStatusHistory(element){
    this.statusClicked.emit(element);
  }

  onCampaignTypeChange(value) {
    this.selectedCampaignType = value;
    this.campaignTypeChanged.emit(value);
  }

  toggle(row: any) {
    this.loading = true
    this.childTableData = []
    const isExpanded = this.expandedElement === row;


    this.sortedData = this.sortedData.filter(item => !item.detailRow);
    const index = this.sortedData.indexOf(row);


    this.expandedElement = isExpanded ? null : row;


    if (!isExpanded) {
      this.sortedData.splice(index + 1, 0, { detailRow: true, parent: row });
    }

    if (this.expandedElement) {
      this.expandRowClick.emit(row);

    }

    this.sortedData = [...this.sortedData];
    this.cdr.detectChanges();

  }


  isExpanded(row: any): boolean {
    return this.expandedElement === row;
  }

  toggleSecondChildTable(element) {

  }

  isExpansionDetailRow = (index: number, row: any) => row.detailRow === true;





  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    this.screenWidth = window.innerWidth;
    this.adjustColumnWidth();
  }


  adjustColumnWidth() {
    if (this.screenWidth <= 1537) {
      // for smaller screen
      this.childColumnWidths = {
        noFilter: '60px',
        noSearch:'90px',
        deviceType: '200px',
        currentVersion: '170px',
        nextVersion: '170px',
        campaignName: '180px',
        approval: '197px',
        releaseNotes: '110px',
        progress: '400px'

      };

    }
    else {

      this.childColumnWidths = {
        noFilter: '60px',
        noSearch:'80px',
        deviceType: '220px',
        currentVersion: '130px',
        nextVersion: '105px',
        campaignName: '150px',
        approval: '190px',
        releaseNotes: '110px',
        progress: '400px'

      };
    }
  }


  afterSelectingCustomer(event,element,field){
    this.dropdownValueSelected.emit({event,element,field})
  }


   hasAnyChangedRows(): boolean {
    if (this.selectedModule === 'vehicle-mapping-component') {
      return this.sortedData?.some(row => (row.dealerChanged || row.fleetChanged) && (row.componentName === 'vehicle-mapping' || row.componentName === 'vehicle-non-approved-mapping'));
    }
    return true

  }

enableEdit(row: any): void {
  row.isEditing = true;
  this.editRowClicked=false
}

  saveRow(row) {
    this.saveRowClicked.emit(row)
    row.isEditing = false;
  }


  onSsnVinChange(element: any, field: string): void {
    this.valueChanged.emit(element)
  }

  getVehicleMappingDropdownValue(column,element){
    if(column.field === 'dealerDropdown' ){
      return element.dealerName;
    }else if(column.field === 'fleetDropdown'){
      return element.fleetName;
    }
    return null;
  }


  afterSelectingSearchCriteria(event) {

    this.searchCriteria=event.displayName
    this.selectedSearchCriteriaClicked.emit(event.fieldName);

  }


  updateOption(column) {

    if (this.dataSource[0]?.activeTab === "TCU") {

      return this.searchCriteriaDropdownTCU

    } else {
      return this.searchCriteriaDropdownSCM
    }
  }

  checkApproval(column: string, row:any){
    if((column === "dealerDropdown" || column === "dealerName") && row?.data?.dealerStatus){
      return row?.data?.dealerStatus === 'Approved' && row?.dealerChanged === false ? true : false;
    }
    if((column === "fleetDropdown" || column === "fleetName") && row?.data?.fleetStatus){
      return row?.data?.fleetStatus === 'Approved' && row?.fleetChanged === false && row?.dealerChanged === false ? true : false;
    }
    if((column === "oemDropdown" || column === "oemName") && row?.data?.oemStatus){
      return row?.data?.oemStatus === 'Approved' ? true : false;
    }
  }
}

import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, Pipe, PipeTransform } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Sort } from "@angular/material/sort";
import { Router } from "@angular/router";
import { IntercomService, PopupComponent, PopupPocComponent, TOASTER_TYPES } from "common-lib";
import { Subject } from "rxjs";
import { debounceTime, distinctUntilChanged } from "rxjs/operators";

export interface ColumnDefinition {
  field: string;
  header?: string;
  sortable?: boolean;
  searchable?: boolean;
  customTemplate?: string;
  visible?: boolean;
  width?: string; // Added for custom column widths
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
  selector: 'lib-data-table-search',
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.scss']
})
export class DataTableComponent implements OnInit, OnChanges {
  @Input() columns: ColumnDefinition[] = [];
  @Input() dataSource: any[] = [];
  @Output() releaseNoteClicked: EventEmitter<any> = new EventEmitter<any>(); 
  @Output() rowClicked = new EventEmitter<any>();
  @Output() onApproveClick = new EventEmitter<any>();
  @Output() onRejectClick = new EventEmitter<any>();
  @Output() onSortTrigger = new EventEmitter<any>();
  @Output() onSearchTrigger = new EventEmitter<any>();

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
  public searchSubject = new Subject<string>();
  readonly DEBOUNCE_TIME = 500; // milliseconds
  readonly MIN_SEARCH_LENGTH = 3;

  constructor(
    private router: Router,  
    public dialog: MatDialog, 
    public intercom: IntercomService
  ) {}

  ngOnInit() {
    this.initializeComponent();
    this.setupSearchDebounce();
  }

  ngOnChanges(changes: SimpleChanges) {
    // Check if dataSource has changed
    if (changes['dataSource'] && !changes['dataSource'].firstChange) {
      this.sortedData = [...this.dataSource];
    }

    // Check if columns have changed
    if (changes['columns'] && !changes['columns'].firstChange) {
      this.initializeComponent();
    }
  }

  // Setup debounced search
  private setupSearchDebounce() {
    this.searchSubject.pipe(
      debounceTime(this.DEBOUNCE_TIME),
      distinctUntilChanged()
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
  onSearchInputChange(columnIndex: number, value: string,column?) {
    this.filtersModel[columnIndex] = value;

    if(column?.field == 'deviceCount' || column?.field == 'id' || value === ''){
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
    console.log(this.filterKeys);
    this.onSearchTrigger.emit(this.filterKeys);
  }

  clearFilters() {
    this.filtersModel = [];
    this.filterKeys = {};
    this.onSearchTrigger.emit(this.filterKeys);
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

  naviagate(event, element) {
    event.stopPropagation();
    this.rowClicked.emit(element);
  }

  onApproveClicked(event, element) {
    console.log("Here 111", element);
    event.stopPropagation();
    const confirmationMessage = `Are you sure you want to Approve this campaign?`;
    this.openConfirmationDialog(
      "Confirm Campaign Approval",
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
    const confirmationMessage = `Are you sure you want to Reject this campaign?`;
    this.openConfirmationDialog(
      "Confirm Campaign Rejection",
      confirmationMessage,
      "Reasons for rejection / Remarks*",
      (result) => {
        result.data.element = element;
        result['element'] = element;
        this.onRejectClick.emit(result);
      }
    );
  }

  clearFilterForColumn(index: number) {
    // Clear only the specific filter
    this.filtersModel[index] = '';
    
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
}

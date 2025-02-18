import { animate, state, style, transition, trigger } from '@angular/animations';
import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, OnInit, Output, QueryList, SimpleChanges, ViewChild, ViewChildren } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { IntercomService, MenuService, TOASTER_TYPES } from 'common-lib';
import { MultipleSelectionPopupComponent } from '../multiple-selection-popup/multiple-selection-popup.component';
import { Router } from '@angular/router';
import { element } from 'protractor';
import { MatTable, MatTableDataSource } from '@angular/material/table';
import { MatSort, Sort } from '@angular/material/sort';
import { Address } from 'cluster';
import { event } from 'jquery';
import { TranslateService } from '@ngx-translate/core';
import { Subject, debounceTime } from 'rxjs';
@Component({
  selector: 'lib-config-table',
  templateUrl: './config-table.component.html',
  /*
   // jscpd:ignore-start
 */
  styleUrls: ['./config-table.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({ height: '0px', minHeight: '0' })),
      state('expanded', style({ height: '*' })),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})
export class ConfigTableComponent implements OnInit, OnChanges, AfterViewInit {

  MULTIPLE_SELECT_NOT_AVAILABLE = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.MULTIPLE_SELECT_NOT_AVAILABLE';
  FEATURE_COMING_SOON = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.FEATURE_COMING_SOON';

  /*
   // jscpd:ignore-end
 */
  @ViewChildren('innerTables') innerTables: any;
  @ViewChild(MatSort) sortVar!: MatSort;
  @Input() downloadPackage: any;

  @Input() dataSource: any;
  @Input() forSoftware = true;
  @Input() forDetails = true;
  @Input() forNewCampaign = false;
  @Input() openedElement: any = false;
  @Output() rowClicked = new EventEmitter<any>();
  @Output() actionButtonClick: EventEmitter<any> = new EventEmitter<any>();
  @Output() pauseButtonClicked: EventEmitter<any> = new EventEmitter<any>();
  @Output() resumeButtonClicked: EventEmitter<any> = new EventEmitter<any>();
  @Output() stopButtonClicked: EventEmitter<any> = new EventEmitter<any>();
  @Output() onCheckClicked: EventEmitter<any> = new EventEmitter<any>();
  @Output() batchRowClicked = new EventEmitter<any>();
  @Output() packageSelectedEvent = new EventEmitter<any>();
  @Output() clearSearchInput = new EventEmitter<any>();
  @Output() searchColumn = new EventEmitter<any>();
  @Output() sortHeader = new EventEmitter<any>();
  @Output() selectionChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Input() isButtonDisabled: boolean;
  @Input() showSelection: boolean = false;
  @Input() searchHeader: boolean = false;
  @Input() headersFilters = [];
  @Input() headerFiltersDisplay = [];
  @Input() selectedCampaignsId = [];

  searchText: { [key: string]: string } = {};
  selectedPackageVersion: number;
  showFirstChildTable: boolean = false;
  showSecondChildTable: boolean = true;
  currentExpandedElement: any = null;
  isExpanded: boolean = false;
  isPaused: boolean = true;
  public displayedColumns = ['Software components file name', 'Version No.', 'Collection Name', 'Device Type', '#'];
  public innerDisplayedColumns = ['Component File Name', 'Version No.', 'Activation Time'];
  public innerDisplayedColumns2 = ['Component File Name', 'Version No.', 'Activation Time'];
  public expandedElement: any;
  public selectedRow: any;
  public selectedPackage: any;
  isDesc: boolean = false;
  //@ViewChild('outerSort', { static: true }) sort: MatSort;
  @ViewChildren('innerSort') innerSort: QueryList<MatSort>;
  public expandedElement2: any;

  allPackageSelectedCheck: boolean = false;
  fontStyleBold = 'font-weight: normal';
  yourCheckboxModel: boolean = false; // or true, depending on your initial state
  selectedItems: any[] = [];
  isSelected: boolean = false;
  authorities: any;
  showCancelBtn = false;
  showPlayBtn = false;
  searchSubject = new Subject<{ column: string; value: string }>();
  deviceCount = 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DEVICE_COUNT';

  constructor(private router: Router,
    private changeDetectorRef: ChangeDetectorRef, private dialog: MatDialog, public intercom: IntercomService,
    public menuService: MenuService,
    private translateService: TranslateService
  ) {
    this.searchSubject
      .pipe(debounceTime(500))
      .subscribe(({ column, value }) => {
        this.performSearch(column, value);
      });
  }

  ngAfterViewInit(): void {
    this.checkAuthorities();
    if (localStorage.getItem('selectedPackageVersionId') !== undefined) {
      const storedData = localStorage.getItem('selectedPackageVersionId');
      if (storedData) {
        this.selectedPackageVersion = JSON.parse(storedData)['data']['packageVersionId'];
        this.packageSelected(JSON.parse(storedData));
      }

    }
  }


  checkAuthorities() {
    this.authorities = this.menuService.getClickedMenuItemAuthorities();
    this.showCancelBtn = this.authorities.includes('campaigns:cancel-campaign');
    this.showPlayBtn = this.authorities.includes('campaigns:start-campaign');
  }

  ngOnInit(): void {
    console.log(this.forSoftware);

    this.process(this.dataSource);
    if (typeof this.openedElement === 'number') {
      this.expandedElement = -1; // this.openedElement; // parseInt(this.openedElement, 0);
      this.fontStyleBold = 'font-weight: bold';
    }
    console.log('Opened Element: ', typeof this.openedElement);
    this.expandedElement = -1;
  }

  //   onPlayClicked(element){
  // console.log("play button clicked",element)

  //   }

  onPauseClicked(element: any): void {
    let status = '';
    if (element['CAMPAIGN STATUS'] === 'IN_PROGRESS') {

      status = 'PAUSED';
    } else if (element['CAMPAIGN STATUS'] === 'PAUSED') {

      status = 'IN_PROGRESS';
    }

    this.pauseButtonClicked.emit(element);
    console.log("status", element)
  }
  onStopClicked(element: any): void {
    this.stopButtonClicked.emit(element);
  }

  onCheckboxClicked(element: any): void {
    this.onCheckClicked.emit(element);
  }


  onResumeClicked(element: any): void {
    let status = '';
    if (element['CAMPAIGN STATUS'] === 'IN_PROGRESS') {

      status = 'PAUSED';
    } else if (element['CAMPAIGN STATUS'] === 'PAUSED') {

      status = 'IN_PROGRESS';
    }

    this.resumeButtonClicked.emit(element);
    console.log("status", element)
  }
  onEventClicked(event) {
    event.stopPropagation();
  }
  parentRowClick() {
    console.log("parent row click", this.dataSource[0].children)
  }

  handleButtonClick(element: any, event: any) {
    console.log("inprogresssssss", element);
    event.stopPropagation();

    if (this.dataSource[0]['ORCHESTRATION TYPE'] === 'MANUAL' &&
      element['BATCH STATUS'] !== 'in-progress' &&
      element['BATCH STATUS'] !== 'successful' && element['ACTION'] !== false) {
      let index = 0;
      this.dataSource[0].children2.forEach(data => {
        if (data.NAME === element.NAME) {
          this.actionButtonClick.emit({ element, index });
          console.log('BatchRowClicked event emitted:', { element, index });
        }
        index++;
      });
    }
  }

  toggleRow(element: any, index: number) {

    if (this.forSoftware) {
      element.submanifest && (element.submanifest as any).length ? (this.expandedElement = this.expandedElement === element ? null : element) : null;
    }
    this.rowClicked.emit({ element, index });
    if (element && element?.children?.length > 0) {
      if (this.expandedElement == index) {
        this.expandedElement = null;
      } else {
        this.expandedElement = index;
      }
    }
    if (element && element?.children2?.length > 0) {
      if (this.expandedElement == index) {
        this.expandedElement = -1;
      } else {
        this.expandedElement = index;
      }
    }
    // element.children && (element.children as any).length ? (this.expandedElement = this.expandedElement === element ? null : element) : null;
  }

  toggleSecondChildTable(element: any) {
    element.isExpanded = !element.isExpanded;
    if (element.isExpanded) {
      this.currentExpandedElement = element;
    } else {
      this.currentExpandedElement = null;
    }
    this.dataSource[0].children = [];
    this.dataSource[0].children2.forEach(data => {
      data.isExpanded = (this.currentExpandedElement !== null) && (data.NAME === this.currentExpandedElement.NAME);
    });

    const index = this.dataSource[0].children2.indexOf(element);
    if (element.isExpanded) {
      this.batchRowClicked.emit({ element, index });
      console.log('BatchRowClicked event emitted:', { element, index });
    }
  }

  ngOnChanges(changes: SimpleChanges) {

    console.log('in table component selectedCampaignsId array -> ',this.selectedCampaignsId);
    

    console.log("datasource changed", this.dataSource)
    //if (this.forNewCampaign) {
    this.process(this.dataSource);
    //}
    if (typeof this.openedElement === 'number') {
      // this.expandedElement = 0; // this.openedElement; // parseInt(this.openedElement, 0);
    }
  }

  /*
    // jscpd:ignore-start
  */
  process(data) {
    if (!data || !data?.length) {
      console.error('Data is empty or undefined');
      return;
    }

    const labels = Object.keys(data[0]);;
    if (labels.indexOf('data') > -1) {
      labels.splice(labels.indexOf('data'), 1);
    }
    if (labels.indexOf('children') > -1) {
      labels.splice(labels.indexOf('children'), 1);
      if (labels.indexOf('data') > -1) {
        labels.splice(labels.indexOf('data'), 1);
      }
      if (labels.indexOf('children2') > -1) {
        labels.splice(labels.indexOf('children2'), 1);
        if (labels.indexOf('data') > -1) {
          labels.splice(labels.indexOf('data'), 1);
        }
        console.log("Labels after children2 manipulation:", labels);
      }
      if (typeof this.openedElement === 'number') {
        this.displayedColumns = [...labels];
      } else {
        this.displayedColumns = [...labels, '#'];
      }

      // if (data[0]?.children2?.length > 0) {
      //   this.innerDisplayedColumns2 = Object.keys(data[0]?.children2[0]);
      // }
      if (data[0]?.children2?.length > 0) {
        this.innerDisplayedColumns2 = Object.keys(data[0]?.children2[0])
          .map(column => column !== 'isExpanded' ? column : null)
          .filter(column => column !== null);
      }

      if (data[0]?.children?.length > 0) {

        this.innerDisplayedColumns = Object.keys(data[0]?.children[0]);

        this.changeDetectorRef.detectChanges()
      }

    } else {
      this.displayedColumns = labels;
    }
    return data;
  }
  /*
    // jscpd:ignore-end
  */

  mouseEnter(row) {
    if (this.forNewCampaign) {
      this.selectedRow = row;
    }
  }

  mouseLeave(row) {
    if (this.forNewCampaign) {
      this.selectedRow = null;
    }
  }

  packageSelected(element) {
    console.log("package checked", this.selectedPackage, element)
    this.selectedPackageVersion = element.data.packageVersionId;
    this.packageSelectedEvent.emit(element);
    //             if(this.selectedPackage === element){
    //               this.allPackageSelectedCheck = false;
    //                         this.packageSelectedEvent.emit()
    // console.log("1",this.selectedPackage,element);
    // this.selectedPackage = undefined
    //             }
    //       else if(!this.selectedPackage && this.selectedPackage != element){
    //       this.selectedPackage = element;
    //       this.packageSelectedEvent.emit(this.selectedPackage)
    //       console.log("single selected>>",this.selectedPackage)
    //       this.allPackageSelectedCheck = true;
    //       }else{
    //         if(this.selectedPackage != element){
    //       console.log("multiple selected>>",this.selectedPackage)
    //  const dialogRef = this.dialog.open(MultipleSelectionPopupComponent);
    //         }else{
    //           this.packageSelectedEvent.emit();
    //           this.allPackageSelectedCheck = false;
    //               }
    //       }
  }

  /*
    // jscpd:ignore-start
  */
  sort(property) {
    this.isDesc = !this.isDesc;
    // this.column = property;
    let direction = this.isDesc ? 1 : -1;
    this.dataSource.sort(function (a, b) {
      if (a[property] < b[property]) {
        return -1 * direction;
      }
      else if (a[property] > b[property]) {
        return 1 * direction;
      }
      else {
        return 0;
      }
    });
    //          console.log("sort",this.dataSource)    
    this.dataSource = [...this.dataSource]
  }
  /*
    // jscpd:ignore-end
  */

  showCheckbox: boolean = false
  showCheckboxEvent(show) {
    if (show === false) {
      setTimeout(() => {
        this.showCheckbox = show;
      }, 100);
    } else {
      this.showCheckbox = show;
    }
    //console.log("show checkbox",this.showCheckbox)
  }

  /*
      // jscpd:ignore-start
  */
  selectAllToggle() {
    const updated_multiple_select_not_available = this.translateService.instant(this.MULTIPLE_SELECT_NOT_AVAILABLE);
    const updated_feature_coming_soon = this.translateService.instant(this.FEATURE_COMING_SOON);

    if (this.selectedPackage) {
      this.allPackageSelectedCheck = !this.allPackageSelectedCheck;
      if (!this.allPackageSelectedCheck) {
        this.packageSelectedEvent.emit();
        this.selectedPackage = undefined;
      }
    } else {
      console.log("select all toggle error", this.selectedPackage);
      this.intercom.showToaster(
        updated_multiple_select_not_available,
        updated_feature_coming_soon,
        TOASTER_TYPES.ERROR
      );
    }
    this.isSelected = this.selectedItems.length > 0;
    this.selectionChanged.emit(this.isSelected); // Emit the selection state
  }

  toggleSelection(element: any) {

    const clickedCampaignId = element?.data?.id;
    let ind = this.selectedCampaignsId.findIndex(ele => ele === clickedCampaignId);
    if (ind === -1) {
      this.selectedCampaignsId.push(clickedCampaignId);
    } else {
      this.selectedCampaignsId.splice(ind,1);
    }

    console.log("Selected items in table:", this.selectedCampaignsId);



    element.isSelected = !element.isSelected;
    if (element.isSelected) {
      this.selectedItems.push(element);
    } else {
      const index = this.selectedItems.indexOf(element);
      if (index !== -1) {
        this.selectedItems.splice(index, 1);
      }
    }
    this.isSelected = this.selectedItems.length > 0;
    this.selectionChanged.emit(this.isSelected); // Emit the selection state
  }
  /*
    // jscpd:ignore-end
*/


  /*================================================
   new search and sort, Pagination functionality 
  ==================================================*/

  isSortable(column) {
    return column === 'SELECT' ? false : true;
  }

  // when user search anything from input field
  onSearch(event: Event, column: string): void {
    const inputValue = (event.target as HTMLInputElement).value;
    this.searchSubject.next({ column, value: inputValue });
  }

  performSearch(column: string, value: string): void {
    const selectedColumn = column.slice(0, column.lastIndexOf('_'));
    if (value !== '') {
      value = value.replace(/^\s+/, '');
      if (value.length >= 3) {
        this.searchColumn.emit({ column: selectedColumn, searchString: value });
      }
    } else if (value === '') {
      this.searchColumn.emit({ column: selectedColumn, searchString: '' });
    }
  }

  // when user clicks on clear button
  clearSearch(columnName: string) {
    this.clearSearchInput.emit(columnName);
    this.searchText[columnName] = '';
  }

  clearAllSearchHeader() {
    // clear sort
    this.sortVar.active = '';
    this.sortVar.direction = '';
    this.sortVar.sortChange.emit();

    // clear search
    Object.keys(this.searchText).forEach(key => this.searchText[key] = '');
  }


  onMatSortChange(event: Sort) {
    if (event && event.active) {
      const columnName = this.getColumnName(event?.active);
      const sortDirection = event?.direction || '';
      this.sortHeader.emit({ direction: sortDirection, field: columnName });
    }
  }

  getColumnName(value: string): string {
    switch (value) {
      case 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.NAME':
        return 'title';
      case 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DESCRIPTION':
        return 'description';
      case 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.TARGET_DEVICE_TYPE':
        return 'targetType';
      case 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DEVICE_COUNT':
        return 'deviceCount';
      case 'CAMPAIGN STATUS':
        return 'status';
      case 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CREATED_BY':
        return 'createdBy';
      case 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.DATE':
        return 'createdOn';
      default:
        return 'unknown';
    }
  }

  clearSelectedCampaigns(){
    this.selectedCampaignsId = [];
  }

}




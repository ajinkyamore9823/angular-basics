import {animate,state, style, transition,trigger,
} from "@angular/animations";
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  QueryList,
  SimpleChanges,
  ViewChild,
  ViewChildren,
} from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import {
  IntercomService,
  PopupComponent,
  TOASTER_TYPES,
  MenuService,
  UserAuthorityPaccarPoc,
  PopupPocComponent,
} from "common-lib";
import { MultipleSelectionPopupComponent } from "../multiple-selection-popup/multiple-selection-popup.component";
import { Router } from "@angular/router";
// import { element } from "protractor";
import { MatTable, MatTableDataSource } from "@angular/material/table";
import { MatSort } from "@angular/material/sort";
// import { Address } from "cluster";
import { event } from "jquery";
import { assetUrl } from "../../../pipes/asset-url";
import { ConfigCampaignResourceService } from 'api-lib-poc';
import { PaginationComponent } from 'common-lib';

@Component({
  selector: "lib-config-table",
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: "./config-table.component.html",
  styleUrls: ["./config-table.component.scss"],
  animations: [
    trigger("detailExpand", [
      state("collapsed", style({ height: "0px", minHeight: "0" })),
      state("expanded", style({ height: "*" })),
      transition(
        "expanded <=> collapsed",
        animate("225ms cubic-bezier(0.4, 0.0, 0.2, 1)")
      ),
    ]),
  ],
})
export class ConfigTableComponent implements OnInit, OnChanges, AfterViewInit {
  @ViewChildren("innerTables") innerTables: any;
  @Input() downloadPackage: any;
  @Input() ogData: any = []
  @Input() dataSource: any;
  @Input() forSoftware = true;
  @Input() forDetails = true;
  @Input() forNewCampaign = false;
  @Input() openedElement: any = false;
  @Input() componentName: string;
  @Input() cols = [];
  @Input() sortHide: boolean = false;
  @Input() showCampaignTypeFilter: boolean = false;
  @Input() public isSelectedAll: boolean;
  @Input() public isUnCheck: boolean= false
  @Input() public isShowHeaderCheckBox: boolean;
  @Input() currentPage:any;
  @Input() pageSize:any;
  @Output() rowClicked = new EventEmitter<any>();
  @Output() actionButtonClick: EventEmitter<any> = new EventEmitter<any>();  
  @Output() releaseNoteClicked: EventEmitter<any> = new EventEmitter<any>();
  @Output() approvalTypeFilterChange: EventEmitter<any> = new EventEmitter<any>(); 
  @Output() statusHistoryClicked: EventEmitter<any> = new EventEmitter<any>(); 
  @Output() pauseButtonClicked: EventEmitter<any> = new EventEmitter<any>();
  @Output() resumeButtonClicked: EventEmitter<any> = new EventEmitter<any>();
  @Output() stopButtonClicked: EventEmitter<any> = new EventEmitter<any>();
  @Output() selectAllCheckBoxClicked: EventEmitter<any> = new EventEmitter<any>();
  @Output() onCheckClicked: EventEmitter<any> = new EventEmitter<any>();
  @Output() onToggleClicked: EventEmitter<any> = new EventEmitter<any>();
  @Output() batchRowClicked = new EventEmitter<any>();
  @Output() packageSelectedEvent = new EventEmitter<any>();
  @Output() selectionChanged: EventEmitter<boolean> =
    new EventEmitter<boolean>();
  @Output() onApproveClick = new EventEmitter<any>();
  @Output() onRejectClick = new EventEmitter<any>();
  @Output() statusClicked = new EventEmitter<any>();
  @Output() campaignTypeChanged = new EventEmitter<any>();
  @Output() onSort = new EventEmitter<any>();
  @Input() isButtonDisabled: boolean;
  @Input() showSelection: boolean = false;
  selectedPackageVersion: number;
  showFirstChildTable: boolean = false;
  showSecondChildTable: boolean = true;
  currentExpandedElement: any = null;
  isExpanded: boolean = false;
  isPaused: boolean = true;
  selectedModule;
  sortColumn:any;
  selectedCheckbox=[]
  public displayedColumns = [
    "Software components file name",
    "Version No.",
    "Collection Name",
    "Device Type",
    "#",
  ];
  public innerDisplayedColumns = [
    "Component File Name",
    "Version No.",
    "Activation Time",
  ];
  public innerDisplayedColumns2 = [
    "Component File Name",
    "Version No.",
    "Activation Time",
  ];
  public expandedElement: any;
  public selectedRow: any;
  public selectedPackage: any;
  isDesc: boolean = false;
  //@ViewChild('outerSort', { static: true }) sort: MatSort;
  @ViewChildren("innerSort") innerSort: QueryList<MatSort>;
  public expandedElement2: any;

  allPackageSelectedCheck: boolean = false;
  fontStyleBold = "font-weight: normal";
  yourCheckboxModel: boolean = false;
  selectedItems: any[] = [];
  isSelected: boolean = false;
  authorities: any;
  showCancelBtn = false;
  showPlayBtn = false;
  img1 = assetUrl('img/Minus.svg');
  img2 = assetUrl('img/Group 11.svg');
  img3 = assetUrl('img/Group 16.svg');
  img4 = assetUrl('img/check-disable.svg');
  img5 = assetUrl('img/Close.svg');
  img6 = assetUrl('img/remove-row.svg');
  campaignTypeOptions = [
    'MANUAL',
    'AUTOMATIC'
  ];
  selectedCampaignType = 'MANUAL';
  selectedFilterType='All'

  approveDLCampaignAuthority = UserAuthorityPaccarPoc.DL_CAMAPIGNS.APPROVE_DATA_LOGGING_CAMPAIGN;
  approveOTACampaignAuthority = UserAuthorityPaccarPoc.CAMPAIGNS.APPROVE_CAMPAIGN;

   //OTA History filter
   componentFilterOptions = [
    {name:'Enabled'},
    {name:'Disabled'},
    {name:'All'}
  ]
  filterDisable=false
  showOTAHistoryFilter=true

  constructor(private router: Router,
    public changeDetectorRef: ChangeDetectorRef,
    public dialog: MatDialog, public intercom: IntercomService,
    public menuService: MenuService, public configCampaignResourceService: ConfigCampaignResourceService
    ) { }
   
  ngAfterViewInit(): void {
    this.checkAuthorities();
    if(this.componentName === 'CONFIGURATION_REPOSITORY') {
      if (localStorage.getItem("selectedConfigPackageId") !== undefined) {
        const storedData = localStorage.getItem("selectedConfigPackageId");
        if (storedData) {
          this.selectedPackageVersion =
            JSON.parse(storedData)["data"]["configDataId"];
          this.packageSelected(JSON.parse(storedData));
        }
      }
    } else {
      if (localStorage.getItem("selectedPackageVersionId") !== undefined) {
        const storedData = localStorage.getItem("selectedPackageVersionId");
        if (storedData) {
          this.selectedPackageVersion =
            JSON.parse(storedData)["data"]["packageVersionId"];
          this.packageSelected(JSON.parse(storedData));
        }
      }
    }
  }

  checkAuthorities() {
    this.authorities = this.menuService.getClickedMenuItemAuthorities();
    this.showCancelBtn = this.authorities?.includes("campaigns:cancel-campaign");
    this.showPlayBtn = this.authorities?.includes("campaigns:start-campaign");
  }

  ngOnInit(): void {
    this.selectedModule = this.intercom?.getSelectedModule();
    console.log('Selected Moduleee:', this.selectedModule);
    this.process(this.dataSource);
    if (typeof this.openedElement === "number") {
      this.expandedElement = -1; // this.openedElement; // parseInt(this.openedElement, 0);
      this.fontStyleBold = "font-weight: bold";
    }
    if(this.cols.length > 0) {
      this.displayedColumns = this.cols;
    }
    if(this.componentName === 'CONFIGURATION_REPOSITORY') {
      this.displayedColumns = ['Configuration ID','Name', 'Configuration Type', 'Configuration Status', 'Vehicle Type', 
      'Approved By', 'Author'];
    }
    // if(this.componentName === 'CAMPAIGN_DETAILS') {
    //   this.innerDisplayedColumns = ['VEHICLE ID', 'UPDATE STATUS', 'TIMESTAMP', 'FILE NAME', 'DOWNLOAD'];
    // }
    // if(this.componentName === 'CAMPAIGN_DETAILS') {
    //   this.displayedColumns = ['NAME', 'Description', 'Vehicle Type', 'Vehicle Count', 
    //   'Configuration Type', 'Status', 'Action Taken By', 'Created By'];
    // }
    console.log('Opened Element: ', typeof this.openedElement);
    this.expandedElement = -1;
  }

  //   onPlayClicked(element){
  // console.log("play button clicked",element)

  //   }

  onPauseClicked(element: any): void {
    let status = "";
    if (element["Campaign Status"] === "IN_PROGRESS") {
      status = "PAUSED";
    } else if (element["Campaign Status"] === "PAUSED") {
      status = "IN_PROGRESS";
    }

    this.pauseButtonClicked.emit(element);
    console.log("status", element);
  }
  onStopClicked(element: any): void {
    this.stopButtonClicked.emit(element);
  }


  getFormattedColumnValue(column: any): any {
    if (column === 'OTA-TCU' || column === 'OTA-SCM') {
      const imageUrl = assetUrl('img/tcu.svg');
  
      // For OTA-SCM, include a checkbox before the rest of the content
      if (column === 'OTA-SCM') {
        return `
          <div style="display: flex; align-items: center;">
            <mat-checkbox></mat-checkbox>
            <img src="${imageUrl}" alt="Icon" class="action-icon pause-button" />
          </div>
          <div style="display: block;">
            MAC ID<br>Registration No:<br>VIN:
          </div>`;
      }
  
       if (column === 'OTA-TCU'){
      return `
        <div style="display: flex; align-items: center;">
          <img src="${imageUrl}" alt="Icon" class="action-icon pause-button" />
        </div>
        <div style="display: block;">
          MAC ID<br>Registration No:<br>VIN:
        </div>`;
       }
    }
    return column;
  }


  onResumeClicked(element: any): void {
    let status = "";
    if (element["Campaign Status"] === "IN_PROGRESS") {
      status = "PAUSED";
    } else if (element["Campaign Status"] === "PAUSED") {
      status = "IN_PROGRESS";
    }

    this.resumeButtonClicked.emit(element);
    console.log("status", element);
  }
  onEventClicked(event) {
    event.stopPropagation();
  }
  parentRowClick() {
    console.log("parent row click", this.dataSource?.[0]?.children);
  }

  handleButtonClick(element: any, event: any) {
    console.log("inprogresssssss", element);
    event.stopPropagation();

    if (
      this.dataSource[0]["Orchestration Type"] === "MANUAL" &&
      element["Batch Status"] !== "in-progress" &&
      element["Batch Status"] !== "successful" &&
      element["Action"] !== false
    ) {
      let index = 0;
      this.dataSource[0].children2.forEach((data) => {
        if (data.NAME === element.NAME) {
          this.actionButtonClick.emit({ element, index });
          console.log("BatchRowClicked event emitted:", { element, index });
        }
        index++;
        console.log("111", data);
      });
    }
  }

  toggleRow(element: any, index: number) {
    console.log("ele check",element)
    if (this.forSoftware) {
      element.submanifest && (element.submanifest as any).length
        ? (this.expandedElement =
            this.expandedElement === element ? null : element)
        : null;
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
        this.expandedElement = null;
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
    this.dataSource[0].children2.forEach((data) => {
      data.isExpanded =
        this.currentExpandedElement !== null &&
        data.NAME === this.currentExpandedElement.NAME;
    });

    const index = this.dataSource[0].children2.indexOf(element);
    if (element.isExpanded) {
      this.batchRowClicked.emit({ element, index });
      console.log("BatchRowClicked event emitted:", { element, index });
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    console.log("datasource changed", this.dataSource);
    //if (this.forNewCampaign) {
    this.process(this.dataSource);
    //}
    if (typeof this.openedElement === "number") {
      this.expandedElement = 0; // this.openedElement; // parseInt(this.openedElement, 0);
    }
    if(this.componentName==='OTA-SCM'){
      
      if(this.dataSource.length>0){

        if(this.isUnCheck){
          this.isSelectedAll=false
          this.selectedCheckbox=[]
          
        }

        this.selectedCheckbox.forEach(selectedItem => {
          this.dataSource.forEach(softwareItem => {
            if (selectedItem['OTA-TCU'][1] === softwareItem['OTA-TCU'][1]) {
              softwareItem.isSelected = true;
          }
          });
      });
      this.checkSelectedAll()
      }else{

        this.selectedCheckbox=[]
      }

    }
  }

  process(data) {
    console.log("Data Process", data);
    if (!data || !data?.length) {
      console.error("Data is empty or undefined");
      return;
    }
    const labels = Object.keys(data[0]);
    if (labels.indexOf("data") > -1) {
      labels.splice(labels.indexOf("data"), 1);
    }
    if (labels.indexOf("children") > -1) {
      labels.splice(labels.indexOf("children"), 1);
      if (labels.indexOf("data") > -1) {
        labels.splice(labels.indexOf("data"), 1);
      }
      if (labels.indexOf("children2") > -1) {
        labels.splice(labels.indexOf("children2"), 1);
        if (labels.indexOf("data") > -1) {
          labels.splice(labels.indexOf("data"), 1);
        }
        console.log("Labels after children2 manipulation:", labels);
      }
      if (typeof this.openedElement === "number") {
        this.displayedColumns = [...labels];
      } else {
        this.displayedColumns = [...labels, "#"];
      }

      // if (data[0]?.children2?.length > 0) {
      //   this.innerDisplayedColumns2 = Object.keys(data[0]?.children2[0]);
      // }
      if (data[0]?.children2?.length > 0) {
        this.innerDisplayedColumns2 = Object.keys(data[0]?.children2[0])
          .map((column) => (column !== "isExpanded" ? column : null))
          .filter((column) => column !== null);
      }

      console.log("checkkk", data[0]);
      if (data[0]?.children?.length > 0) {
        console.log("testingggg", data[0].children.length > 0);
        this.innerDisplayedColumns = Object.keys(data[0]?.children[0]);
        console.log("testinggggafter", data[0]?.children);

        this.changeDetectorRef.detectChanges();
      }
    } else {
      if(this.componentName === 'CONFIGURATION_CAMPAIGN' || this.componentName === 'OTA_CAMPAIGN'  ||  this.componentName === 'OTA-TCU' || this.componentName === 'OTA-SCM' ) {
        this.displayedColumns = this.cols;
      } else {
        this.displayedColumns = labels;
      }
    }
    return data;
  }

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
        type:TOASTER_TYPES.CONFIRMATION
      },
      disableClose: true,
    });

    dialogRef?.afterClosed()?.subscribe((result: { confirmed: boolean; reason?: string, data }) => {
        if (result && result.confirmed) {
          callback(result);
        }
      });
  }


  onRelaseNotesClick(event,element) {
    this.releaseNoteClicked.emit(element);
  }

  onstatusHistoryClick(event,element){

    this.statusHistoryClicked.emit(element);
  }

  onApproveClicked(event,element) {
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

  onRejectClicked(event,element) {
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
  
  packageSelected(element) {
    console.log("package checked", this.selectedPackage, element);
    if(this.componentName === 'SOFTWARE_CAMPAIGN') {
      this.selectedPackageVersion = element.data.pkgVersionId;
    } else if(this.componentName === 'CONFIGURATION_REPOSITORY') {
      this.selectedPackageVersion = element.data.configDataId;
    } else {
      this.selectedPackageVersion = element.data.packageVersionId;
    }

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

  sort(property) {
    this.sortColumn = property
    this.isDesc = !this.isDesc;
    // this.column = property;
    let direction = this.isDesc ? 1 : -1;
    this.ogData.sort(function (a, b) {
      if (a[property] < b[property]) {
        return -1 * direction;
      } else if (a[property] > b[property]) {
        return 1 * direction;
      } else {
        return 0;
      }
    });
    //          console.log("sort",this.dataSource)
    if(this.componentName ==="OTA-SCM"){
  
    }else{
    
      let paginatedData = PaginationComponent.processPages(this.ogData, this.currentPage, this.pageSize)
      this.onSort.emit(paginatedData);
       this.dataSource = [...paginatedData[this.currentPage - 1]];
    
    }
  }

  showCheckbox: boolean = false;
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

  selectAllToggle() {
    if (this.selectedPackage) {
      this.allPackageSelectedCheck = !this.allPackageSelectedCheck;
      if (!this.allPackageSelectedCheck) {
        this.packageSelectedEvent.emit();
        this.selectedPackage = undefined;
      }
    } else {
      console.log("select all toggle error", this.selectedPackage);
      this.intercom.showToaster(
        "Multiple selection not available",
        `Multiple package selection feature is coming soon..`,
        TOASTER_TYPES.ERROR
      );
    }
    this.isSelected = this.selectedItems.length > 0;
    this.selectionChanged.emit(this.isSelected); // Emit the selection state
  }

  toggleSelection(element: any) {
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

  getPackageId(element) {
    let packageId;
    if(this.componentName === 'SOFTWARE_CAMPAIGN') {
      packageId = element.data.pkgVersionId;
    } else if(this.componentName === 'CONFIGURATION_REPOSITORY') {
      packageId = element.data.configDataId;
    } else {
      packageId = element.data.packageVersionId;
    }
    return packageId;
  }

  showStatusHistory(element){
    this.statusClicked.emit(element);
  }

  onCampaignTypeChange(value) {
    this.selectedCampaignType = value;
    this.campaignTypeChanged.emit(value); 
  }



  onCheckboxClicked(element: any): void {

    if(this.componentName==='OTA-SCM'){
    this.isUnCheck=false

    if(this.selectedCheckbox.length>0){
    const selectedOption = this.dataSource.find(el => el['OTA-TCU'][1] === element['OTA-TCU'][1]);
    selectedOption.isSelected = !selectedOption.isSelected;

    const isexist = this.selectedCheckbox.find(el => el['OTA-TCU'][1] === element['OTA-TCU'][1])
    if (!isexist) {
    this.selectedCheckbox.push(element);
    } else {
    this.selectedCheckbox = this.selectedCheckbox.filter((el) => {
    return  el['OTA-TCU'][1] !== element['OTA-TCU'][1]
    })
    // }
    }

    console.log('this.data',this.dataSource)

    this.onCheckClicked.emit(element);

    }else{
      this.selectedCheckbox.push(element)

      this.selectedCheckbox.forEach(selectedItem => {
        this.dataSource.forEach(softwareItem => {
          if (selectedItem['OTA-TCU'][1] === softwareItem['OTA-TCU'][1]) {
            softwareItem.isSelected = true;
        }
        });
    });

      this.onCheckClicked.emit(element);
    }

    
    

 


    }else{

      this.onCheckClicked.emit(element);
    }
  }


  onToggleClick(element: any): void {

    this.onToggleClicked.emit(element);


  }

  onSelectAllCheckBoxClicked(){
    this.isSelectedAll = !this.isSelectedAll;
    this.selectedCheckbox = []
    this.dataSource.forEach(item => {
      if (this.isSelectedAll ) {
        item.isSelected = true;
        this.selectedCheckbox.push(item);
      } else {
        item.isSelected = false;
      }
    });
    this.selectAllCheckBoxClicked.emit(this.isSelectedAll)
    this.checkSelectedAll()
   
    

  }


  checkSelectedAll(){

   

    let allSelected: boolean = false;

    // let waitingForApproval = this.dataSource.data.filter(softwareGroup => 
    //   softwareGroup['Current Status'] === 'WAITING_FOR_APPROVAL'
    // );

    allSelected = this.dataSource(softwareGroup => 
      softwareGroup.isSelected
    );
    this.isSelectedAll=allSelected

    let isWaitingForApproval: boolean = false;

    isWaitingForApproval = this.dataSource.some(softwareGroup => 
      softwareGroup['Current Status'] === 'WAITING_FOR_APPROVAL'
      );

      this.isShowHeaderCheckBox=isWaitingForApproval
  }

  onComponentFilterChange(option){

    this.selectedFilterType=option.name
    this.approvalTypeFilterChange.emit(option.name)

  }
}

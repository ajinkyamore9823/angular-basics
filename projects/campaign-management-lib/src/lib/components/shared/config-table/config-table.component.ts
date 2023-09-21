
import { animate, state, style, transition, trigger } from '@angular/animations';
import { AfterViewInit, Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChildren } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
import { MultipleSelectionPopupComponent } from '../multiple-selection-popup/multiple-selection-popup.component';
import { Router } from '@angular/router';
import { element } from 'protractor';
@Component({
  selector: 'lib-config-table',
  templateUrl: './config-table.component.html',
  styleUrls: ['./config-table.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({
        height: '0px',
        minHeight: '0',
        visibility: 'hidden'
      })),
      state('expanded', style({
        height: '*',
        visibility: 'visible'
      })),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})

export class ConfigTableComponent implements OnInit, OnChanges, AfterViewInit {

  @ViewChildren('innerTables') innerTables: any;
  @Input() downloadPackage: any;
  @Input() dataSource: any;
  @Input() forSoftware = true;
  @Input() forDetails = true;
  @Input() forNewCampaign = false;
  @Input() openedElement: any = false;
  @Output() rowClicked = new EventEmitter<any>();
 
  @Output() batchRowClicked = new EventEmitter<any>(); 

  @Output() packageSelectedEvent = new EventEmitter<any>();
  @Input() showSelection: boolean = false;
  selectedPackageVersion: number;
  showFirstChildTable: boolean = true;
  showSecondChildTable: boolean = true;
  
  currentExpandedChildIndex: number = -1;
  public displayedColumns = ['Software components file name', 'Version No.', 'Collection Name', 'Device Type', '#'];
  public innerDisplayedColumns = ['Component File Name', 'Version No.', 'Activation Time'];
  public innerDisplayedColumns2 = ['Component File Name', 'Version No.', 'Activation Time'];
  public expandedElement: any;
  public selectedRow: any;
  public selectedPackage: any;
  isDesc: boolean = false;
  row: any; 
  allPackageSelectedCheck: boolean = false;
  fontStyleBold = 'font-weight: normal';
  rowData: {
    // Other properties...
    showSecondChildTable: false, // Initially set to false
  };

  constructor(private router: Router, private dialog: MatDialog, public intercom: IntercomService) { }
   
  ngAfterViewInit(): void {
    if (localStorage.getItem('selectedPackageVersionId') !== undefined) {
      const storedData = localStorage.getItem('selectedPackageVersionId');
      if (storedData) {
        this.selectedPackageVersion = JSON.parse(storedData)['data']['packageVersionId'];
        this.packageSelected(JSON.parse(storedData));
      }
    }
  }

  ngOnInit(): void {
  
    console.log('dataSource:', this.dataSource);
    this.process(this.dataSource);
    console.log("datasource&&&&&&&&&&", this.dataSource);
    if (typeof this.openedElement === 'number') {
      this.expandedElement = 0; // this.openedElement; // parseInt(this.openedElement, 0);
      this.fontStyleBold = 'font-weight: bold';
    }
    console.log('Opened Element: ', typeof this.openedElement);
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
        this.expandedElement = null;
      } else {
        this.expandedElement = index;
      }
    }
    console.log("expanssssas", this.expandedElement);
    console.log("expanssssas", element);
    // element.children && (element.children as any).length ? (this.expandedElement = this.expandedElement === element ? null : element) : null;
  }

  toggleFirstChildTable(element: any) {
    element.showFirstChildTable = !element.showFirstChildTable;
    element.showSecondChildTable = false; // Close the second child table
  }
  
  toggleSecondChildTable(element: any) {
    console.log('toggleSecondChildTable called');
    console.log('Element:', element);
    console.log("+ icon clickable");
    element.showFirstChildTable = false; // Close the first child table
    element.showSecondChildTable = !element.showSecondChildTable;
  //  this.batchRowClicked.emit({ element });
   
    console.log('BatchRowClicked event emitted:', { element });

  }
  
  

  playButtonClick(innerElement: any) {
    // Handle the logic when the "Play" button is clicked for a specific element
    console.log('Play button clicked for:', innerElement);
    // Implement any desired functionality here
  }


  ngOnChanges(changes: SimpleChanges) {
    console.log("datasource changed", this.dataSource)
    //if (this.forNewCampaign) {
    this.process(this.dataSource);
    //}
    if (typeof this.openedElement === 'number') {
      this.expandedElement = 0; // this.openedElement; // parseInt(this.openedElement, 0);
    }
  }

  process(data) {
    if (!data || !data.length) {
      console.error('Data is empty or undefined');
      return;
    }
    const labels = Object.keys(data[0]);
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
      if (data[0].children.length > 0) {
        this.innerDisplayedColumns = Object.keys(data[0].children[0]);
      }
      if (data[0].children2.length > 0) {
        this.innerDisplayedColumns2 = Object.keys(data[0].children2[0]);
      }
    } else {
      this.displayedColumns = labels;
    }
   
    console.log("checkkkkkkkkk", this.displayedColumns);
    console.log("checkkkkkkkkk1", this.innerDisplayedColumns);
    console.log("checkkkkkkkkk2", this.innerDisplayedColumns2);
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
    //         }
    //       }
  }

  sort(property) {
    this.isDesc = !this.isDesc; //change the direction    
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

  selectAllToggle() {
    if (this.selectedPackage) {
      this.allPackageSelectedCheck = !this.allPackageSelectedCheck;
      if (this.allPackageSelectedCheck === false) {
        this.packageSelectedEvent.emit();
        this.selectedPackage = undefined
      }
    } else {
      console.log("select all toggle error", this.selectedPackage)
      this.intercom.showToaster('Multiple selection not available', `Multiple package selection feature is coming soon..`, TOASTER_TYPES.ERROR);
    }
    console.log("select all toggle", this.selectedPackage)
  }
}




import { animate, state, style, transition, trigger } from '@angular/animations';
import { AfterViewInit, Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChildren } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { IntercomService,TOASTER_TYPES } from 'common-lib';
import { MultipleSelectionPopupComponent } from '../multiple-selection-popup/multiple-selection-popup.component';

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
export class ConfigTableComponent implements OnInit, OnChanges,AfterViewInit {
  @ViewChildren('innerTables') innerTables: any;
  @Input() downloadPackage: any;
  @Input() dataSource: any;
  @Input() forSoftware = true;
  @Input() forDetails = true;
  @Input() forNewCampaign = false;
  @Input() openedElement: any = false;
  @Output() rowClicked = new EventEmitter<any>();
  @Output() packageSelectedEvent = new EventEmitter<any>();
  @Input() showSelection: boolean = false; 
  selectedPackageVersion:number;  

  public displayedColumns = ['Software components file name', 'Version No.', 'Collection Name', 'Device Type', '#'];
  public innerDisplayedColumns = ['Component File Name', 'Version No.', 'Activation Time'];
  public expandedElement: any;
  public selectedRow : any;
  public selectedPackage : any;
  isDesc: boolean = false;
allPackageSelectedCheck : boolean=false;
  fontStyleBold = 'font-weight: normal';

  toggleRow(element: any, index: number) {
    if (this.forSoftware) {
      element.submanifest && (element.submanifest as any).length ? (this.expandedElement = this.expandedElement === element ? null : element) : null;
    }
    this.rowClicked.emit({element, index});
    if (element && element?.children?.length > 0) {
      if (this.expandedElement == index) {
        this.expandedElement = null;
      } else {
        this.expandedElement = index;
      }
    }
    console.log("expanssssas",this.expandedElement);
    console.log("expanssssas",element);
    // element.children && (element.children as any).length ? (this.expandedElement = this.expandedElement === element ? null : element) : null;
  }

  constructor(private dialog: MatDialog, public intercom : IntercomService) { }
  ngAfterViewInit(): void {
   if(localStorage.getItem('selectedPackageVersionId') !== undefined){
     this.selectedPackageVersion = JSON.parse(localStorage.getItem('selectedPackageVersionId'))['data']['packageVersionId'];
     this.packageSelected(JSON.parse(localStorage.getItem('selectedPackageVersionId')));
   }
  }

  ngOnInit(): void {
    console.log("datasource&&&&&&&&&&",this.dataSource);
      this.process(this.dataSource);
    if (typeof this.openedElement === 'number') {
      this.expandedElement =  0; // this.openedElement; // parseInt(this.openedElement, 0);
      this.fontStyleBold = 'font-weight: bold';
    }
    console.log('Opened Element: ', typeof this.openedElement);
  }

  ngOnChanges(changes: SimpleChanges) {
    //console.log("datasource changed",this.dataSource)
    //if (this.forNewCampaign) {
      this.process(this.dataSource);
    //}
       if (typeof this.openedElement === 'number') {
      this.expandedElement =  0; // this.openedElement; // parseInt(this.openedElement, 0);
    }
  }
  

  process(data) {
    if (!data || !data.length) { return; }
    const labels = Object.keys(data[0]);
    //console.log("labels>>>>>>>",labels,labels.indexOf('data'))
      if (labels.indexOf('data') > -1) {
        labels.splice(labels.indexOf('data'), 1);
      }
    if (labels.indexOf('children') > -1) {
      labels.splice(labels.indexOf('children'), 1);
      if (labels.indexOf('data') > -1) {
        labels.splice(labels.indexOf('data'), 1);
      }
 if (typeof this.openedElement === 'number') {
        this.displayedColumns = [...labels];
      } else {
        this.displayedColumns = [...labels, '#'];
      }      if (data[0].children.length > 0) {
        this.innerDisplayedColumns = Object.keys(data[0].children[0]);
      }
          //  console.log(this.displayedColumns,this.innerDisplayedColumns);

    } else {
      this.displayedColumns = labels;
    }
    console.log("checkkkkkkkkk",this.displayedColumns);
    console.log("checkkkkkkkkk1",this.innerDisplayedColumns);
    return data;
   
  }

  mouseEnter(row) {
    if(this.forNewCampaign){
    this.selectedRow = row;

    }
  }

  mouseLeave(row) {
  if(this.forNewCampaign){
    this.selectedRow = null;

    }  }

    packageSelected(element){
            console.log("package checked",this.selectedPackage,element)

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

    sort(property){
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

    showCheckbox : boolean = false
    showCheckboxEvent(show){
      if(show === false){
        setTimeout(() => {
          this.showCheckbox = show;

        }, 100);
      }else{
        this.showCheckbox = show;

      }
//console.log("show checkbox",this.showCheckbox)
    }

    selectAllToggle(){
      if(this.selectedPackage){
      this.allPackageSelectedCheck = !this.allPackageSelectedCheck;
      if(this.allPackageSelectedCheck === false){
      this.packageSelectedEvent.emit();
this.selectedPackage = undefined
      }
      }else{
              console.log("select all toggle error",this.selectedPackage)

     this.intercom.showToaster('Multiple selection not available', `Multiple package selection feature is coming soon..`, TOASTER_TYPES.ERROR);

      }

      console.log("select all toggle",this.selectedPackage)
    }
}


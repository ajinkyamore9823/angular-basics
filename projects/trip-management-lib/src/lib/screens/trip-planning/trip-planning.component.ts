import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ColumnMode, SelectionType } from '@swimlane/ngx-datatable';
import { ErrorHandlingService, IntercomService, TOASTER_TYPES } from 'common-lib';

@Component({
  selector: 'lib-trip-planning',
  templateUrl: './trip-planning.component.html',
  styleUrls: ['./trip-planning.component.scss']
})
export class TripPlanningComponent implements OnInit {
  vehicleForm: FormGroup;
  @ViewChild('fromDateTime') fromDateTimeEl: any;
  showCal = false;
  fromDate: any = new Date(new Date().getTime() + 5 * 60000).toLocaleString('en-US', { hour12: true });
  isCompValid: boolean = false;
  filterCarType = false
  isListView: boolean = true;
  mainContentOptions = {
    tabs: ['Trip Planning']
  };


  ColumnMode = ColumnMode;
  SelectionType = SelectionType;
  rows = [{MODEL:'BMW - X1 SZ','REGISTRATION ID':'12121212',VIN:12121212,PICKUP:'12PM', DRIVER:''},
  {MODEL:'BMW - X1 SZ','REGISTRATION ID':'12121212',VIN:12121212,PICKUP:'12PM', DRIVER:''},
  {MODEL:'BMW - X1 SZ','REGISTRATION ID':'12121212',VIN:12121212,PICKUP:'12PM', DRIVER:''},
  {MODEL:'BMW - X1 SZ','REGISTRATION ID':'12121212',VIN:12121212,PICKUP:'12PM', DRIVER:''},
  {MODEL:'BMW - X1 SZ','REGISTRATION ID':'12121212',VIN:12121212,PICKUP:'12PM', DRIVER:''},
  {MODEL:'BMW - X1 SZ','REGISTRATION ID':'12121212',VIN:12121212,PICKUP:'12PM', DRIVER:''},
  {MODEL:'BMW - X1 SZ','REGISTRATION ID':'12121212',VIN:12121212,PICKUP:'12PM', DRIVER:''},
  
];
  selected = [];
  cols = ['MODEL','REGISTRATION ID','VIN','PICKUP','DRIVER','ACTION'];
  selectCols: any = [];
  showCheckbox: boolean = true
  keyCol = {};


  dataSource = [{MODEL:'BMW - X1 SZ','REGISTRATION ID':'12121212',VIN:12121212,PICKUP:'12PM', DRIVER:''},
  {MODEL:'BMW - X1 SZ','REGISTRATION ID':'12121212',VIN:12121212,PICKUP:'12PM', DRIVER:''},
  {MODEL:'BMW - X1 SZ','REGISTRATION ID':'12121212',VIN:12121212,PICKUP:'12PM', DRIVER:''},
  {MODEL:'BMW - X1 SZ','REGISTRATION ID':'12121212',VIN:12121212,PICKUP:'12PM', DRIVER:''},
  {MODEL:'BMW - X1 SZ','REGISTRATION ID':'12121212',VIN:12121212,PICKUP:'12PM', DRIVER:''},
  {MODEL:'BMW - X1 SZ','REGISTRATION ID':'12121212',VIN:12121212,PICKUP:'12PM', DRIVER:''},
  {MODEL:'BMW - X1 SZ','REGISTRATION ID':'12121212',VIN:12121212,PICKUP:'12PM', DRIVER:''},
  
];
public displayedColumns = ['MODEL','REGISTRATION ID','VIN','PICKUP','DRIVER'];
isDesc: boolean = false;

  PAGES = 3;
  PER_PAGE = 10;
  CURR_PAGE = 1;
  pageSizeOptions = [
    {
      value: "5"
    },
    {
      value: "10"
    },
    {
      value: "15"
    },
    {
      value: "20"
    },
    {
      value: "25"
    }
  ];



  constructor(private intercom: IntercomService, private formBuilder: FormBuilder, public errorHandlingService: ErrorHandlingService) { }

  ngOnInit(): void {
    this.intercom.setSelectedModule("trip-mgmt")
    this.createForm();
  }

  createForm() {
    this.vehicleForm = this.formBuilder.group({
      vehicleType: ['car', Validators.required],
      journeyType: ['oneWay', Validators.required],
      tripName: ['', Validators.required],
      pickUpName: ['', Validators.required],
      dropName: ['', Validators.required]
    })
  }

  showFromCalendar() {
    this.showCal = !this.showCal;
  }


  afterTabSelected(e) {
    console.log(e);
  }

  afterDateSelected(date) {
    this.fromDate = date;
    console.log(this.fromDate);
    
    if (this.fromDate < new Date()) {
      this.intercom.showToaster('Invalid Date', 'Past Date/Time Selected!\n Please select a valid start date!', TOASTER_TYPES.ERROR);
      this.fromDate = null;
      this.fromDateTimeEl.clearDateTime();
      return;
    }

  }

  onFindCarBtnClick(){
    console.log(this.vehicleForm.value,'Date: ',+this.fromDate); 
  }

  toggleSelection(element){
    console.log('toggleSelection ----> ',element);
    
  }

  onCheckboxClicked(element){
    console.log('onCheckboxClicked ----> ',element);

  }

  toggleView() {
    this.isListView = !this.isListView;
    if (!this.isListView) {
      setTimeout(() => {
        
      }, 1500);
    }
    else {
      // this.alertsMap.clear();
    }
  }


  afterPageSelected(page: any) {
    this.CURR_PAGE = page;
  }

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

  
}

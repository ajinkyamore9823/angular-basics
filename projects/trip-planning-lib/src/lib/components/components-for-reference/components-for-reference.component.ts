import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatStepper } from '@angular/material/stepper';
import { ErrorHandlingService } from 'common-lib';
import { ColumnMode } from '@swimlane/ngx-datatable';

@Component({
  selector: 'lib-components-for-reference',
  templateUrl: './components-for-reference.component.html',
  styleUrls: ['./components-for-reference.component.scss'],
  providers: [
    {
      provide: STEPPER_GLOBAL_OPTIONS,
      useValue: { displayDefaultIndicatorType: false },
    },
  ],
})
export class ComponentsForReferenceComponent implements OnInit {


  mainContentOptions = {
    tabs: ['sample 1','sample 2','sample 3','sample 4']
  };
  activeSlide: string = 'sample 1';
  tabs = ['tab-1','tab-2','tab-3','tab-4','tab-5','tab-6'];
  CURR_PAGE = 1;
  PAGES=10;
  PER_PAGE=5;
  pageSizeOptions=[5,10,15,20];
  selectedPageSize=5;
  @ViewChild('stepper') private myStepper: MatStepper;
  exampleForm:FormGroup;
  names=['John','Name 2','Name 3','Name 4','Name 5','Name 6','Name 7','Name 8','Name 9','Name 10'];
  selectedName=this.names[0];
  showPassword:boolean=false;
  paginatedRows: any[] = [[
    {"firstName":"John", "lastName":"Doe","dateCreated":"2022-12-01T15:30:00Z"},
    {"firstName":"Anna", "lastName":"Smith","dateCreated" : "2020-11-03T02:59:14Z",},
    {"firstName":"Peter", "lastName":"Jones","dateCreated" : "2022-12-02T15:51:26Z"}
  ]
  
];
  constructor(public errorHandlingService:ErrorHandlingService,private fb:FormBuilder) {}
  ColumnMode = ColumnMode;
  rows = [];
  rows1: any;

  ngOnInit(): void {
    this.exampleForm=this.fb.group({
      firstName:["",[Validators.required,Validators.pattern(/^(?! )[A-Za-z0-9 ]*$/),
        Validators.minLength(3)]],
      password:["",[Validators.required]]
    })
  }

  selectedTab(e) {

  }

  afterPageSelected($event: any) {

  }
  afterSelectingPageSize(event){

  }

  afterNext(){
    this.myStepper.next();
  }

  afterprev(){
    this.myStepper.previous();
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  onNameSelectionChange(selectedVal)
  {
    this.selectedName=selectedVal;
  }

  deleteDataSetRow(row:any) {
  }

  navigateToEdit(row) {
  }
  
  sort(event) {
    let sortArr = [...this.rows1];   
  }
}


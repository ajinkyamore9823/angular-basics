import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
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
  tabs = ['tab-1','tab-1','tab-1','tab-1','tab-1','tab-1'];
  CURR_PAGE = 1;
  PAGES=10;
  PER_PAGE=5;
  pageSizeOptions=[5,10,15,20];
  selectedPageSize=5;
  @ViewChild('stepper') private myStepper: MatStepper;
  ColumnMode = ColumnMode;
  rows = [];
  rows1: any;
  paginatedRows: any[] = [];
  constructor() { }

  ngOnInit(): void {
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
  deleteDataSetRow(row:any) {
  }
  navigateToEdit(row) {
  }
  sort(event) {
    let sortArr = [...this.rows1];   
  }
}


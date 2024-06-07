import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'lib-components-for-reference',
  templateUrl: './components-for-reference.component.html',
  styleUrls: ['./components-for-reference.component.scss']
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
  constructor() { }

  ngOnInit(): void {
  }

  selectedTab(e) {

  }

  afterPageSelected($event: any) {

  }
  afterSelectingPageSize(event)
  {}
}

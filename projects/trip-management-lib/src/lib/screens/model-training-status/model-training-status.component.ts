import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { BatteryRangeControllerService } from 'api-lib';
import { PaginationComponent } from 'common-lib';

@Component({
  selector: 'lib-model-training-status',
  templateUrl: './model-training-status.component.html',
  styleUrls: ['./model-training-status.component.scss']
})
export class ModelTrainingStatusComponent implements OnInit {
 /*
    // jscpd:ignore-start
  */
  @Input() dataSetList: any;
  @Input() dataSetId: any;
  @Input() selectedBatteryTitle: any;
  @Input() selectedAlgorithm: any;
  @Output() datasetChange = new EventEmitter<any>();


  totalRowCount;
  selectedPageSize = 5;
  ColumnMode = ColumnMode;
  paginatedRows: any = []
  rows: any = [];
  CURR_PAGE = 0;
  PAGES

/*
    // jscpd:ignore-end
  */
  constructor(private batteryRangeControllerService: BatteryRangeControllerService) { }

  ngOnInit(): void {
    this.getData()
  }

  getData() {
    if (!this.dataSetId) {
      // Handle the case where dataSetId is null or undefined
      this.rows = [];
      this.paginatedRows = [];
      this.totalRowCount = 0;
      this.PAGES = 0;
      this.CURR_PAGE = 0;
      return;
    }
    this.rows = [];
    this.paginatedRows = [];
    this.totalRowCount = this.rows.length;

    this.batteryRangeControllerService.getJobsByAlgorithmIdAndDatSetIdUsingGET(this.dataSetId, this.selectedAlgorithm).subscribe((res) => {
      if (res && res.content && Array.isArray(res.content)) {
        this.rows = res.content.map(ele => ele.job);
      } else {
        this.rows = [];
      }
      // this.rows = res.content;
      // this.rows = res.content.map(ele => { return ele.job })
      this.rows = [...this.rows];
      this.totalRowCount = this.rows.length;

      this.paginatedRows = PaginationComponent.processPages(this.rows, this.PAGES, this.selectedPageSize)
      this.PAGES = this.paginatedRows.length;
      this.CURR_PAGE = 1;

    })
  }
/*
    // jscpd:ignore-start
  */
  onDatasetChange(event) {
    this.dataSetId = event.dataSetId;
    this.selectedBatteryTitle = event.title;
    localStorage.setItem('selectedDataset_training-eps', this.dataSetId);
    this.getData();
    this.datasetChange.emit({ datasetId: event.dataSetId, selectedBatteryTitle: event.title })

  }

  afterPageSelected(page) {
    this.CURR_PAGE = page;
  }

  sort(event) {
    let sortArr = [...this.rows];
    if(event.sorts[0].dir == 'asc'){
      this.sortAscObj(sortArr, event.sorts[0].prop)
    }else{
        this.sortDescObj(sortArr, event.sorts[0].prop)
    }
    this.paginatedRows = PaginationComponent.processPages(sortArr, this.PAGES, this.selectedPageSize)
    this.PAGES = this.paginatedRows.length;
    this.CURR_PAGE = 1;    
  }

  sortAscObj(list, key) {
    function compare(a, b) {
      a = a[key];
      b = b[key];
      var type = (typeof (a) === 'string' ||
        typeof (b) === 'string') ? 'string' : 'number';
      var result;
      if (type === 'string') result = a.localeCompare(b);
      else result = a - b;
      return result;
    }
    return list.sort(compare);
  }

  sortDescObj(list, key) {
    function compare(a, b) {
      a = a[key];
      b = b[key];
      var type = (typeof (a) === 'string' ||
        typeof (b) === 'string') ? 'string' : 'number';
      var result;
      if (type === 'string') result = b.localeCompare(a);
      else result = b - a;
      return result;
    }
    return list.sort(compare);
  }
  /*
    // jscpd:ignore-end
  */

}